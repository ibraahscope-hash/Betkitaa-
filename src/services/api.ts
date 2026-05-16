// In development, API calls will be mocked if /api is not available
// In production on Vercel, real API routes will be used
const API_BASE = '/api';
const IS_DEV = import.meta.env.DEV;

class ApiService {
  private getToken(type: 'admin' | 'tipster'): string | null {
    return localStorage.getItem(`${type}_token`);
  }

  private setToken(type: 'admin' | 'tipster', token: string): void {
    localStorage.setItem(`${type}_token`, token);
  }

  private removeToken(type: 'admin' | 'tipster'): void {
    localStorage.removeItem(`${type}_token`);
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
    authType?: 'admin' | 'tipster'
  ): Promise<T> {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (authType) {
      const token = this.getToken(authType);
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
    }

    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Request failed');
    }

    return data;
  }

  // Admin Auth
  async adminLogin(email: string, password: string) {
    const data = await this.request<{ token: string; admin: any }>('/admin/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    this.setToken('admin', data.token);
    localStorage.setItem('admin_user', JSON.stringify(data.admin));
    return data;
  }

  adminLogout() {
    this.removeToken('admin');
    localStorage.removeItem('admin_user');
  }

  getAdminUser() {
    const user = localStorage.getItem('admin_user');
    return user ? JSON.parse(user) : null;
  }

  isAdminLoggedIn() {
    return !!this.getToken('admin');
  }

  // Tipster Auth
  async tipsterLogin(email: string, password: string) {
    const data = await this.request<{ token: string; tipster: any }>('/tipster/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    this.setToken('tipster', data.token);
    localStorage.setItem('tipster_user', JSON.stringify(data.tipster));
    return data;
  }

  tipsterLogout() {
    this.removeToken('tipster');
    localStorage.removeItem('tipster_user');
  }

  getTipsterUser() {
    const user = localStorage.getItem('tipster_user');
    return user ? JSON.parse(user) : null;
  }

  isTipsterLoggedIn() {
    return !!this.getToken('tipster');
  }

  // Admin Stats
  async getAdminStats() {
    return this.request<{ stats: any; recentSlips: any[] }>('/admin/stats', {}, 'admin');
  }

  // Admin Tipsters
  async getAdminTipsters() {
    return this.request<{ tipsters: any[] }>('/admin/tipsters', {}, 'admin');
  }

  async createTipster(data: {
    name: string;
    username: string;
    bio?: string;
    avatar?: string;
    email: string;
    password: string;
  }) {
    return this.request<{ tipster: any }>('/admin/tipsters', {
      method: 'POST',
      body: JSON.stringify(data),
    }, 'admin');
  }

  async updateTipster(data: {
    id: string;
    name?: string;
    username?: string;
    bio?: string;
    avatar?: string;
    verified?: boolean;
    status?: string;
  }) {
    return this.request<{ tipster: any }>('/admin/tipsters', {
      method: 'PUT',
      body: JSON.stringify(data),
    }, 'admin');
  }

  async deleteTipster(id: string) {
    return this.request<{ success: boolean }>(`/admin/tipsters?id=${id}`, {
      method: 'DELETE',
    }, 'admin');
  }

  // Admin Betslips
  async getAdminBetslips() {
    return this.request<{ betslips: any[] }>('/admin/betslips', {}, 'admin');
  }

  async updateBetslipStatus(id: string, status: string) {
    return this.request<{ betslip: any }>('/admin/betslips', {
      method: 'PUT',
      body: JSON.stringify({ id, status }),
    }, 'admin');
  }

  async deleteBetslip(id: string) {
    return this.request<{ success: boolean }>(`/admin/betslips?id=${id}`, {
      method: 'DELETE',
    }, 'admin');
  }

  // Tipster Slips
  async getTipsterSlips() {
    return this.request<{ slips: any[] }>('/tipster/slips', {}, 'tipster');
  }

  async createSlip(data: {
    title: string;
    description?: string;
    booking_code?: string;
    bookmaker: string;
    total_odds: number;
    stake_amount?: number;
    potential_win?: number;
    price?: number;
    is_free?: boolean;
    kickoff_time: string;
    selections?: {
      match_name: string;
      league?: string;
      prediction: string;
      odds: number;
      match_time?: string;
    }[];
  }) {
    return this.request<{ slip: any }>('/tipster/slips', {
      method: 'POST',
      body: JSON.stringify(data),
    }, 'tipster');
  }

  async updateSlip(data: any) {
    return this.request<{ slip: any }>('/tipster/slips', {
      method: 'PUT',
      body: JSON.stringify(data),
    }, 'tipster');
  }

  async deleteSlip(id: string) {
    return this.request<{ success: boolean }>(`/tipster/slips?id=${id}`, {
      method: 'DELETE',
    }, 'tipster');
  }

  // Public APIs
  async getTipsters() {
    return this.request<{ tipsters: any[] }>('/tipsters');
  }

  async getTipster(id: string) {
    return this.request<{ tipster: any }>(`/tipsters?id=${id}`);
  }

  async getBetslips() {
    return this.request<{ betslips: any[] }>('/betslips');
  }

  // Seed Admin (first time setup)
  async seedAdmin() {
    return this.request<{ admin: any; credentials: { email: string; password: string } }>('/admin/seed', {
      method: 'POST',
    });
  }
}

export const api = new ApiService();
