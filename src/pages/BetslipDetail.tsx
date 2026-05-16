import React, { useEffect, useState, useRef, Fragment } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  ChevronLeft,
  Check,
  Copy,
  Sparkles,
  Loader2,
  ShieldCheck } from
'lucide-react';
import { betslips, paymentMethods } from '../data/mockData';
import { BetCompanyBadge } from '../components/Betslips/BetCompanyBadge';
import { CountdownTimer } from '../components/Betslips/CountdownTimer';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import {
  createOrder,
  pollOrderStatus,
  normalizePhone,
  PaymentStatus } from
'../lib/sonicpesa';
import { usePayment } from '../context/PaymentContext';
import { useAuth } from '../context/AuthContext';
type Step =
'preview' |
'payment-method' |
'mobile-number' |
'processing' |
'success';
// Fixed price for every slip
const SLIP_PRICE_TZS = 200;
export function BetslipDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isSlipPurchased, recordPurchase } = usePayment();
  const slip = betslips.find((b) => b.id === id);
  const [step, setStep] = useState<Step>('preview');
  const [selectedPayment, setSelectedPayment] = useState<string>('mixx');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [processingStatus, setProcessingStatus] =
  useState<PaymentStatus | null>(null);
  const [processingMessage, setProcessingMessage] = useState<string>('');
  const abortRef = useRef<AbortController | null>(null);
  const purchased = slip ? isSlipPurchased(slip.id) : false;
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);
  if (!slip) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Betslip not found
      </div>);

  }
  const selectedMethod = paymentMethods.find((p) => p.id === selectedPayment);
  const handleViewBetslip = () => {
    if (purchased) {
      toast.success('Booking codes revealed!');
    } else {
      toast.info('Buy this betslip to unlock booking codes');
    }
  };
  const handleBuy = () => {
    if (purchased) {
      toast.info('You already own this betslip');
      return;
    }
    setStep('payment-method');
  };
  const handleProceedToMobile = () => {
    if (!selectedPayment) {
      toast.error('Please select a payment method');
      return;
    }
    setStep('mobile-number');
  };
  const handlePayNow = async () => {
    if (!phoneNumber || phoneNumber.length < 9) {
      toast.error('Please enter a valid mobile number');
      return;
    }
    const normalizedPhone = normalizePhone('255' + phoneNumber);
    setStep('processing');
    setProcessingStatus('PENDING');
    setProcessingMessage('Initiating payment...');
    // 1) Create order
    const orderResp = await createOrder({
      buyer_email: `${user?.username || 'customer'}@betkitaa.app`,
      buyer_name: user?.username || 'BetKitaa Customer',
      buyer_phone: normalizedPhone,
      amount: SLIP_PRICE_TZS,
      currency: 'TZS'
    });
    if (orderResp.status !== 'success' || !orderResp.data) {
      toast.error(orderResp.message || 'Failed to initiate payment');
      setStep('mobile-number');
      setProcessingStatus(null);
      return;
    }
    const orderId = orderResp.data.order_id;
    setProcessingMessage(
      'Push USSD sent. Approve the payment on your phone to unlock the slip.'
    );
    toast.success('USSD sent — approve on your phone');
    // 2) Poll for status
    abortRef.current = new AbortController();
    const finalResp = await pollOrderStatus(orderId, {
      intervalMs: 3000,
      maxAttempts: 40,
      signal: abortRef.current.signal,
      onUpdate: (status) => {
        setProcessingStatus(status);
        if (status === 'INPROGRESS') {
          setProcessingMessage('Processing your payment...');
        }
      }
    });
    const finalStatus = finalResp.data?.payment_status;
    if (finalStatus === 'SUCCESS') {
      recordPurchase({
        slipId: slip.id,
        orderId,
        transactionId: finalResp.data?.transid ?? null,
        reference: finalResp.data?.reference ?? null,
        channel: finalResp.data?.channel ?? null,
        amount: SLIP_PRICE_TZS,
        phone: normalizedPhone,
        purchasedAt: new Date().toISOString()
      });
      setStep('success');
      toast.success('Payment successful! Booking codes unlocked.');
    } else if (
    finalStatus === 'CANCELLED' ||
    finalStatus === 'USERCANCELLED' ||
    finalStatus === 'REJECTED' ||
    finalStatus === 'FAILED')
    {
      toast.error(`Payment ${finalStatus.toLowerCase()}. Please try again.`);
      setStep('mobile-number');
      setProcessingStatus(null);
    } else {
      // Still pending after timeout
      toast.error(
        'Payment is taking longer than expected. If you completed it, please refresh in a moment.'
      );
      setStep('mobile-number');
      setProcessingStatus(null);
    }
  };
  const handleCopyCode = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    toast.success(`Copied ${code}`);
  };
  return (
    <motion.div
      initial={{
        opacity: 0
      }}
      animate={{
        opacity: 1
      }}
      className="min-h-screen bg-brand-primaryDark pb-8">
      
      {/* Header bar */}
      <div className="sticky top-0 z-20 bg-brand-primaryDark/95 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center justify-between p-4">
          <button
            onClick={() => {
              if (step === 'processing') return; // block back during processing
              if (step === 'preview') navigate(-1);else
              if (step === 'payment-method') setStep('preview');else
              if (step === 'mobile-number') setStep('payment-method');else
              setStep('preview');
            }}
            className="flex items-center text-white hover:text-brand-secondary transition-colors disabled:opacity-40"
            disabled={step === 'processing'}>
            
            {step === 'mobile-number' ?
            <>
                <ChevronLeft className="w-5 h-5" />
                <span className="font-bold text-sm">Network</span>
              </> :

            <div className="w-10 h-10 bg-brand-primary border border-brand-secondary/15 rounded-full flex items-center justify-center">
                <ArrowLeft className="w-5 h-5 text-white" />
              </div>
            }
          </button>

          {step === 'mobile-number' &&
          <h1 className="text-base font-extrabold text-white">
              Mobile number
            </h1>
          }
          {step === 'payment-method' &&
          <h1 className="text-base font-extrabold text-white">
              Payment Method
            </h1>
          }
          {step === 'processing' &&
          <h1 className="text-base font-extrabold text-white">Processing</h1>
          }
          {(step === 'preview' || step === 'success') &&
          <h1 className="text-base font-extrabold text-white">Betslip</h1>
          }

          <div className="w-10" />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* STEP 1: PREVIEW */}
        {(step === 'preview' || step === 'success') &&
        <motion.div
          key="preview"
          initial={{
            opacity: 0,
            y: 10
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            y: -10
          }}
          className="px-4 pt-4">
          
            {/* Tipster header */}
            <div className="flex items-center space-x-3 mb-5">
              <div className="p-0.5 rounded-full bg-gradient-to-br from-brand-secondary to-brand-primaryLight">
                <img
                src={slip.tipster.avatar}
                alt={slip.tipster.name}
                className="w-14 h-14 rounded-full bg-brand-primaryDark border-2 border-brand-primaryDark" />
              
              </div>
              <div>
                <div className="flex items-center space-x-1">
                  <p className="text-base font-extrabold text-white lowercase tracking-tight">
                    {slip.tipster.name}
                  </p>
                  {slip.tipster.verified &&
                <CheckCircle2 className="w-4 h-4 text-brand-secondary fill-brand-primary" />
                }
                </div>
                <p className="text-xs font-medium text-brand-muted">
                  Subscribers • {slip.tipster.followers}
                </p>
              </div>
            </div>

            {/* Odds */}
            <div className="mb-4">
              <p className="text-4xl font-extrabold text-white tracking-tight leading-none">
                {slip.odds}
              </p>
              <p className="text-xs font-medium text-brand-muted mt-1">Odds</p>
            </div>

            <div className="h-px bg-white/10 my-4" />

            {/* Validity & Price */}
            <div className="flex items-center justify-between mb-5">
              <p className="text-sm font-semibold text-white/90">
                Validity Time •{' '}
                <CountdownTimer
                hours={slip.validityHours}
                minutes={slip.validityMinutes}
                seconds={slip.validitySeconds}
                className="text-white" />
              
              </p>
              <p className="text-base font-extrabold text-white">
                Tzs {SLIP_PRICE_TZS}/=
              </p>
            </div>

            <div className="h-px bg-white/10 mb-5" />

            {/* Bet Companies */}
            <div className="mb-5">
              <h3 className="text-base font-extrabold text-white mb-3 tracking-tight">
                Bet Companies
              </h3>
              <div className="flex flex-wrap gap-2">
                {slip.companies.map((cid) =>
              <BetCompanyBadge key={cid} companyId={cid} />
              )}
              </div>
            </div>

            {/* Booking code area - blurred if not purchased */}
            {!purchased ?
          <div className="relative rounded-2xl overflow-hidden mb-6 border border-brand-secondary/20 shadow-lg shadow-brand-secondary/5">
                <div className="relative h-44 bg-gradient-to-br from-brand-primary via-brand-primaryLight to-brand-primary">
                  <div className="absolute inset-0 p-4 space-y-2 opacity-30 blur-md">
                    {slip.matches.slice(0, 3).map((m, idx) =>
                <div
                  key={idx}
                  className="bg-white/10 rounded-lg p-2 border border-white/10">
                  
                        <div className="h-2 w-3/4 bg-white/40 rounded" />
                        <div className="h-1.5 w-1/3 bg-white/30 rounded mt-1.5" />
                      </div>
                )}
                  </div>

                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-secondary/20 rounded-full blur-3xl pointer-events-none" />
                  <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                    <div className="flex items-center gap-1.5 text-brand-secondary text-[11px] font-bold uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{slip.matches.length} picks locked</span>
                    </div>
                    <button
                  onClick={handleViewBetslip}
                  className="bg-black/60 backdrop-blur-md border border-white/15 rounded-xl px-4 py-2.5 flex items-center space-x-2 hover:bg-black/80 transition-colors shadow-xl">
                  
                      <span className="text-white font-bold text-sm">
                        View betslip
                      </span>
                      <Eye className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </div>
              </div> :

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.97
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            className="relative rounded-2xl overflow-hidden mb-6 border border-brand-secondary/30 bg-brand-primary p-5 shadow-lg shadow-brand-secondary/10">
            
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-brand-secondary/20 border border-brand-secondary/40 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-brand-secondary" />
                  </div>
                  <div>
                    <p className="text-white font-extrabold text-sm">
                      Booking Codes Unlocked
                    </p>
                    <p className="text-brand-muted text-[11px]">
                      Tap a code to copy
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  {slip.bookingCodes.map((bc: any, idx: number) =>
              <div
                key={idx}
                className="flex items-center justify-between bg-brand-primaryDark rounded-xl p-3 border border-white/5">
                
                      <div className="flex items-center space-x-3">
                        <BetCompanyBadge
                    companyId={bc.company}
                    size="sm"
                    iconColor={bc.iconColor} />
                  
                        <span className="text-sm font-mono text-white tracking-wider">
                          {bc.code}
                        </span>
                      </div>
                      <button
                  onClick={() => handleCopyCode(bc.code)}
                  className="text-white/60 hover:text-white transition-colors">
                  
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
              )}
                </div>
              </motion.div>
          }

            {/* Buy button */}
            <button
            onClick={handleBuy}
            className={`w-full py-4 rounded-2xl font-extrabold text-white text-base transition-all shadow-lg ${purchased ? 'bg-brand-primaryLight border border-brand-secondary/30 cursor-default' : 'bg-gradient-to-r from-teal-500 via-emerald-500 to-green-400 hover:brightness-110 shadow-emerald-500/30'}`}
            style={{
              textShadow: purchased ? 'none' : '0 1px 2px rgba(0,0,0,0.3)'
            }}>
            
              {purchased ?
            <span className="flex items-center justify-center">
                  <Check className="w-5 h-5 mr-2 text-brand-secondary" />{' '}
                  Purchased
                </span> :

            `Buy betslip • Tzs ${SLIP_PRICE_TZS}/=`
            }
            </button>
          </motion.div>
        }

        {/* STEP 2: PAYMENT METHOD SELECTION */}
        {step === 'payment-method' &&
        <motion.div
          key="payment-method"
          initial={{
            opacity: 0,
            y: 10
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            y: -10
          }}
          className="px-4 pt-4">
          
            <div className="bg-brand-primary border border-white/5 rounded-3xl p-4 mb-6">
              <div className="space-y-1">
                {paymentMethods.map((method, idx) => {
                const selected = selectedPayment === method.id;
                return (
                  <Fragment key={method.id}>
                      <button
                      onClick={() => setSelectedPayment(method.id)}
                      className="w-full flex items-center justify-between py-4 transition-all">
                      
                        <div className="flex items-center space-x-4">
                          <div
                          className={`w-7 h-7 rounded-md border-2 flex items-center justify-center transition-all ${selected ? 'bg-black border-white' : 'bg-transparent border-white/40'}`}>
                          
                            {selected &&
                          <Check
                            className="w-4 h-4 text-white"
                            strokeWidth={3} />

                          }
                          </div>
                          <span className="text-white font-bold text-base">
                            {method.name}
                          </span>
                        </div>
                        <div
                        className={`${method.bg} ${method.text} w-24 h-12 rounded-lg flex items-center justify-center font-extrabold text-sm shadow-md`}>
                        
                          {method.id === 'mixx' &&
                        <span className="italic">
                              Mixx
                              <span className="text-[8px] align-bottom ml-0.5">
                                by Yas
                              </span>
                            </span>
                        }
                          {method.id === 'mpesa' &&
                        <div className="flex items-center text-[10px] font-extrabold leading-tight">
                              <span className="px-1">vodacom</span>
                              <span className="border-l border-white/40 pl-1">
                                m-pesa
                              </span>
                            </div>
                        }
                          {method.id === 'airtel' &&
                        <span className="lowercase">
                              airtel
                              <span className="block text-[8px] -mt-1">
                                money
                              </span>
                            </span>
                        }
                          {method.id === 'halopesa' &&
                        <span className="lowercase italic">halopesa</span>
                        }
                        </div>
                      </button>
                      {idx < paymentMethods.length - 1 &&
                    <div className="h-px bg-white/5 mx-2" />
                    }
                    </Fragment>);

              })}
              </div>
            </div>

            <div className="flex items-center justify-between bg-brand-primary/60 border border-white/5 rounded-2xl px-4 py-3 mb-4">
              <span className="text-white/80 text-sm font-semibold">
                Amount to pay
              </span>
              <span className="text-white text-lg font-extrabold">
                Tzs {SLIP_PRICE_TZS}/=
              </span>
            </div>

            <button
            onClick={handleProceedToMobile}
            className="w-full py-4 rounded-2xl font-extrabold text-white text-base bg-gradient-to-r from-teal-500 via-emerald-500 to-green-400 hover:brightness-110 transition-all shadow-lg shadow-emerald-500/30"
            style={{
              textShadow: '0 1px 2px rgba(0,0,0,0.3)'
            }}>
            
              Pay with {selectedMethod?.name}
            </button>
          </motion.div>
        }

        {/* STEP 3: MOBILE NUMBER */}
        {step === 'mobile-number' &&
        <motion.div
          key="mobile-number"
          initial={{
            opacity: 0,
            y: 10
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            y: -10
          }}
          className="px-4 pt-8">
          
            <p className="text-white text-base mb-6">
              Enter mobile number to get{' '}
              <span className="font-extrabold">USSD</span> to complete payment
              of <span className="font-extrabold">Tzs {SLIP_PRICE_TZS}/=</span>.
            </p>

            <div className="bg-brand-primary border border-white/10 rounded-3xl p-5 mb-6 flex items-center">
              <span className="text-white font-bold text-base mr-4">+255</span>
              <input
              type="tel"
              value={phoneNumber}
              onChange={(e) =>
              setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 9))
              }
              placeholder="7** *** ***"
              className="bg-transparent text-white font-bold text-base placeholder:text-white/40 outline-none flex-1"
              autoFocus />
            
            </div>

            <button
            onClick={handlePayNow}
            disabled={!phoneNumber || phoneNumber.length < 9}
            className={`w-full py-4 rounded-2xl font-extrabold text-white text-base transition-all ${phoneNumber.length >= 9 ? 'bg-gradient-to-r from-teal-500 via-emerald-500 to-green-400 hover:brightness-110 shadow-lg shadow-emerald-500/30' : 'bg-brand-primary border border-white/10 cursor-not-allowed opacity-60'}`}
            style={{
              textShadow:
              phoneNumber.length >= 9 ?
              '0 1px 2px rgba(0,0,0,0.3)' :
              'none'
            }}>
            
              Pay Tzs {SLIP_PRICE_TZS}/= now
            </button>

            <div className="flex items-center justify-center gap-1.5 mt-6">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-muted" />
              <p className="text-center text-brand-muted text-xs font-medium">
                Secured by SonicPesa • You'll receive a {selectedMethod?.name}{' '}
                prompt
              </p>
            </div>
          </motion.div>
        }

        {/* STEP 4: PROCESSING */}
        {step === 'processing' &&
        <motion.div
          key="processing"
          initial={{
            opacity: 0,
            y: 10
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            y: -10
          }}
          className="px-4 pt-12 flex flex-col items-center">
          
            <div className="relative w-24 h-24 mb-6">
              <div className="absolute inset-0 rounded-full bg-brand-secondary/10 blur-2xl" />
              <div className="relative w-24 h-24 rounded-full bg-brand-primary border border-brand-secondary/30 flex items-center justify-center">
                <Loader2 className="w-10 h-10 text-brand-secondary animate-spin" />
              </div>
            </div>

            <h2 className="text-white text-xl font-extrabold mb-2 text-center">
              {processingStatus === 'INPROGRESS' ?
            'Confirming payment...' :
            'Approve on your phone'}
            </h2>
            <p className="text-brand-muted text-sm text-center max-w-xs mb-8">
              {processingMessage}
            </p>

            <div className="w-full bg-brand-primary/60 border border-white/5 rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-brand-muted text-xs font-semibold uppercase tracking-wider">
                  Amount
                </span>
                <span className="text-white font-extrabold">
                  Tzs {SLIP_PRICE_TZS}/=
                </span>
              </div>
              <div className="h-px bg-white/5" />
              <div className="flex items-center justify-between">
                <span className="text-brand-muted text-xs font-semibold uppercase tracking-wider">
                  Phone
                </span>
                <span className="text-white font-bold text-sm">
                  +255 {phoneNumber}
                </span>
              </div>
              <div className="h-px bg-white/5" />
              <div className="flex items-center justify-between">
                <span className="text-brand-muted text-xs font-semibold uppercase tracking-wider">
                  Status
                </span>
                <span className="text-brand-secondary font-bold text-sm flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-secondary animate-pulse" />
                  {processingStatus || 'PENDING'}
                </span>
              </div>
            </div>

            <p className="text-brand-muted text-[11px] mt-6 text-center max-w-xs">
              Don't close this page. Slip will unlock automatically once payment
              is confirmed.
            </p>
          </motion.div>
        }
      </AnimatePresence>
    </motion.div>);

}