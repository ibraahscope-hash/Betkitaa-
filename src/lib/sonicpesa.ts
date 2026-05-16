// SonicPesa Payment Integration
// Production API client for SonicPesa payment gateway

// API key should be set via environment variable VITE_SONICPESA_API_KEY
const SONICPESA_API_KEY = import.meta.env.VITE_SONICPESA_API_KEY || '';
const SONICPESA_BASE_URL = 'https://api.sonicpesa.com/api/v1';

// CORS proxy fallback — used automatically when browser blocks direct API calls.
// NOTE: For production, replace this with your own backend proxy.
const CORS_PROXY = 'https://corsproxy.io/?url=';

/**
 * Fetch with automatic CORS proxy fallback.
 * Tries direct request first; if blocked by CORS / network, retries through proxy.
 */
async function fetchWithFallback(
url: string,
init: RequestInit)
: Promise<Response> {
  try {
    const res = await fetch(url, init);
    return res;
  } catch (err) {
    // Browser blocked the request (CORS or network) — retry via proxy
    const proxyUrl = CORS_PROXY + encodeURIComponent(url);
    return await fetch(proxyUrl, init);
  }
}

export type PaymentStatus =
'SUCCESS' |
'PENDING' |
'CANCELLED' |
'USERCANCELLED' |
'REJECTED' |
'INPROGRESS' |
'FAILED';

export interface CreateOrderRequest {
  buyer_email: string;
  buyer_name: string;
  buyer_phone: string; // Format: 2557XXXXXXXX (no +)
  amount: number;
  currency?: string;
}

export interface CreateOrderResponse {
  status: 'success' | 'error';
  message: string;
  data?: {
    order_id: string;
    reference: string;
    amount: number;
    currency: string;
    payment_status: PaymentStatus;
    status: PaymentStatus;
    creation_date: string;
    transid: string | null;
    channel: string | null;
    msisdn: string;
  };
}

export interface OrderStatusResponse {
  status: 'success' | 'error';
  message: string;
  data?: {
    order_id: string;
    payment_status: PaymentStatus;
    amount: number;
    currency: string;
    phone: string;
    transid: string | null;
    reference: string | null;
    channel: string | null;
    msisdn: string;
    created_at: string;
  };
  transaction?: {
    order_id: string;
    status: PaymentStatus;
    amount: string;
    buyer_email: string;
    buyer_name: string;
  };
}

/**
 * Normalize phone input to SonicPesa format: 2557XXXXXXXX (12 digits, no +).
 * Accepts: 0712345678, 712345678, +255712345678, 255712345678
 */
export function normalizePhone(input: string): string {
  let p = input.replace(/\D/g, '');
  if (p.startsWith('255')) return p;
  if (p.startsWith('0')) return '255' + p.slice(1);
  if (p.length === 9) return '255' + p;
  return p;
}

/**
 * Create a payment order. Triggers Push USSD to the customer's phone.
 */
export async function createOrder(
payload: CreateOrderRequest)
: Promise<CreateOrderResponse> {
  try {
    const res = await fetchWithFallback(
      `${SONICPESA_BASE_URL}/payment/create_order`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          'X-API-KEY': SONICPESA_API_KEY
        },
        body: JSON.stringify({
          ...payload,
          currency: payload.currency || 'TZS'
        })
      }
    );

    const text = await res.text();
    let json: any;
    try {
      json = JSON.parse(text);
    } catch {
      return {
        status: 'error',
        message: `Invalid response from payment server: ${text.slice(0, 120)}`
      };
    }

    if (!res.ok) {
      return {
        status: 'error',
        message: json?.message || `Payment request failed (${res.status})`
      };
    }
    return json as CreateOrderResponse;
  } catch (err: any) {
    return {
      status: 'error',
      message:
      err?.message ||
      'Network error: unable to reach payment server. Please check your connection.'
    };
  }
}

/**
 * Check the current status of a payment order.
 */
export async function checkOrderStatus(
orderId: string)
: Promise<OrderStatusResponse> {
  try {
    const res = await fetchWithFallback(
      `${SONICPESA_BASE_URL}/payment/order_status`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          'X-API-KEY': SONICPESA_API_KEY
        },
        body: JSON.stringify({ order_id: orderId })
      }
    );

    const text = await res.text();
    let json: any;
    try {
      json = JSON.parse(text);
    } catch {
      return {
        status: 'error',
        message: `Invalid status response: ${text.slice(0, 120)}`
      };
    }

    if (!res.ok) {
      return {
        status: 'error',
        message: json?.message || `Status check failed (${res.status})`
      };
    }
    return json as OrderStatusResponse;
  } catch (err: any) {
    return {
      status: 'error',
      message: err?.message || 'Network error while checking status'
    };
  }
}

/**
 * Poll order status until it reaches a terminal state.
 * Polls every `intervalMs` for up to `maxAttempts` times.
 */
export async function pollOrderStatus(
orderId: string,
options: {
  intervalMs?: number;
  maxAttempts?: number;
  onUpdate?: (status: PaymentStatus, attempt: number) => void;
  signal?: AbortSignal;
} = {})
: Promise<OrderStatusResponse> {
  const { intervalMs = 3000, maxAttempts = 40, onUpdate, signal } = options;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    if (signal?.aborted) {
      return { status: 'error', message: 'Polling cancelled' };
    }

    const result = await checkOrderStatus(orderId);
    const paymentStatus = result.data?.payment_status;

    if (paymentStatus) {
      onUpdate?.(paymentStatus, attempt);

      // Terminal states
      if (
      paymentStatus === 'SUCCESS' ||
      paymentStatus === 'CANCELLED' ||
      paymentStatus === 'USERCANCELLED' ||
      paymentStatus === 'REJECTED' ||
      paymentStatus === 'FAILED')
      {
        return result;
      }
    }

    // Wait before next attempt (unless last attempt)
    if (attempt < maxAttempts) {
      await new Promise((resolve) => setTimeout(resolve, intervalMs));
    }
  }

  // Timed out — return last status (still pending)
  return await checkOrderStatus(orderId);
}
