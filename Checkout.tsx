import { useEffect, useState } from 'react';
import { X, ArrowLeft, ArrowRight, Check, Lock, CreditCard, Truck, FileText, Loader2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/format';
import { supabase } from '@/lib/supabase';

type Step = 1 | 2 | 3 | 4;

type FormData = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postal: string;
  paymentMethod: 'cod' | 'card';
  cardName: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
  notes: string;
};

const EMPTY_FORM: FormData = {
  name: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postal: '',
  paymentMethod: 'cod',
  cardName: '',
  cardNumber: '',
  cardExpiry: '',
  cardCvc: '',
  notes: '',
};

type OrderResult = {
  orderNumber: string;
};

export function Checkout() {
  const { isCheckoutOpen, closeCheckout, items, subtotal, shipping, total, clear } = useCart();
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState<FormData>(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderResult, setOrderResult] = useState<OrderResult | null>(null);

  useEffect(() => {
    if (isCheckoutOpen) {
      document.body.style.overflow = 'hidden';
      setStep(1);
      setError(null);
      setOrderResult(null);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCheckoutOpen]);

  if (!isCheckoutOpen) return null;

  const update = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError(null);
  };

  const validateStep1 = (): boolean => {
    if (!form.name.trim()) return setError('Name is required') ?? false;
    if (!form.email.trim()) return setError('Email is required') ?? false;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setError('Valid email is required') ?? false;
    if (!form.phone.trim()) return setError('Phone number is required') ?? false;
    return true;
  };

  const validateStep2 = (): boolean => {
    if (!form.address.trim()) return setError('Shipping address is required') ?? false;
    if (!form.city.trim()) return setError('City is required') ?? false;
    return true;
  };

  const validateStep3 = (): boolean => {
    if (form.paymentMethod === 'card') {
      if (!form.cardName.trim()) return setError('Name on card is required') ?? false;
      if (form.cardNumber.replace(/\s/g, '').length < 15) return setError('Valid card number is required') ?? false;
      if (!form.cardExpiry.trim()) return setError('Expiry date is required') ?? false;
      if (form.cardCvc.length < 3) return setError('Valid CVC is required') ?? false;
    }
    return true;
  };

  const next = () => {
    setError(null);
    if (step === 1 && !validateStep1()) return;
    if (step === 2 && !validateStep2()) return;
    if (step === 3 && !validateStep3()) return;
    setStep((s) => Math.min(4, s + 1) as Step);
  };

  const back = () => {
    setError(null);
    setStep((s) => Math.max(1, s - 1) as Step);
  };

  const submitOrder = async () => {
    setSubmitting(true);
    setError(null);
    try {
      if (!supabase) {
        throw new Error('Checkout is not connected yet. Add the Supabase values in Vercel project settings.');
      }

      const orderNumber = `CASE-2026-${String(Math.floor(Math.random() * 9000) + 1000)}`;
      const { data: orderData, error: orderError } = await supabase
        .from('orders')
        .insert({
          order_number: orderNumber,
          customer_name: form.name,
          customer_email: form.email,
          customer_phone: form.phone,
          shipping_address: form.address,
          shipping_city: form.city,
          shipping_postal: form.postal,
          payment_method: form.paymentMethod,
          subtotal,
          shipping_cost: shipping,
          total,
          notes: form.notes || null,
        })
        .select('id')
        .single();

      if (orderError || !orderData) throw new Error(orderError?.message || 'Failed to create order');

      const orderItems = items.map((item) => ({
        order_id: orderData.id,
        product_id: item.product.id,
        product_title: item.product.title,
        case_number: item.product.caseNumber,
        unit_price: item.product.price,
        quantity: item.quantity,
        image_url: item.product.image,
      }));

      const { error: itemsError } = await supabase.from('order_items').insert(orderItems);
      if (itemsError) throw new Error(itemsError.message);

      setOrderResult({ orderNumber });
      setStep(4);
      clear();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full bg-noir-900 border border-noir-600 px-4 py-3 text-sm font-mono text-parchment-200 placeholder:text-noir-300 focus:outline-none focus:border-brass-500 rounded-sm transition-colors';
  const labelClass = 'block evidence-label mb-2 text-noir-200';

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 animate-fadeIn">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-noir-950/85 backdrop-blur-md" onClick={step < 4 ? closeCheckout : undefined} />

      {/* Modal */}
      <div className="relative bg-noir-800 w-full max-w-2xl max-h-[92vh] overflow-y-auto scrollbar-thin border border-leather-700 shadow-2xl shadow-black/60 animate-scaleIn">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-leather-800 text-parchment-100 px-5 py-4 flex items-center justify-between border-b border-leather-700">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-brass-400" />
            <span className="font-display text-base">Checkout \u2014 Case Submission</span>
          </div>
          {step < 4 && (
            <button
              onClick={closeCheckout}
              className="text-parchment-300/70 hover:text-parchment-100 transition-colors"
              aria-label="Close checkout"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Stepper */}
        {step < 4 && (
          <div className="px-5 py-4 border-b border-noir-700">
            <div className="flex items-center justify-between">
              {[
                { num: 1, label: 'Contact', icon: FileText },
                { num: 2, label: 'Shipping', icon: Truck },
                { num: 3, label: 'Payment', icon: CreditCard },
              ].map((s, i) => (
                <div key={s.num} className="flex items-center flex-1">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-mono border transition-colors ${
                        step > s.num
                          ? 'bg-brass-500 text-noir-900 border-brass-500'
                          : step === s.num
                            ? 'bg-leather-600 text-parchment-100 border-leather-500'
                            : 'bg-noir-900 text-noir-300 border-noir-600'
                      }`}
                    >
                      {step > s.num ? <Check className="w-3.5 h-3.5" /> : s.num}
                    </div>
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.1em] hidden sm:inline ${
                        step >= s.num ? 'text-parchment-200' : 'text-noir-300'
                      }`}
                    >
                      {s.label}
                    </span>
                  </div>
                  {i < 2 && (
                    <div className={`flex-1 h-px mx-3 ${step > s.num ? 'bg-brass-500' : 'bg-noir-600'}`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="p-5 md:p-6">
          {/* Error */}
          {error && (
            <div className="mb-4 bg-evidence-800/30 border border-evidence-600/50 text-evidence-400 px-4 py-3 font-mono text-xs animate-fadeIn">
              {error}
            </div>
          )}

          {/* Step 1: Contact */}
          {step === 1 && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="font-display text-lg text-parchment-100 mb-1">Contact Details</h3>
              <p className="text-parchment-300/50 text-xs mb-4">How we reach you regarding your case file.</p>
              <div>
                <label className={labelClass}>Full Name</label>
                <input className={inputClass} type="text" value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Detective John Smith" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Email</label>
                  <input className={inputClass} type="email" value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="john@example.com" />
                </div>
                <div>
                  <label className={labelClass}>Phone</label>
                  <input className={inputClass} type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="+92 300 0000000" />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Shipping */}
          {step === 2 && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="font-display text-lg text-parchment-100 mb-1">Shipping Address</h3>
              <p className="text-parchment-300/50 text-xs mb-4">Where should we deliver the evidence?</p>
              <div>
                <label className={labelClass}>Street Address</label>
                <input className={inputClass} type="text" value={form.address} onChange={(e) => update('address', e.target.value)} placeholder="House 12, Street 5, Block C" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>City</label>
                  <input className={inputClass} type="text" value={form.city} onChange={(e) => update('city', e.target.value)} placeholder="Karachi" />
                </div>
                <div>
                  <label className={labelClass}>Postal Code</label>
                  <input className={inputClass} type="text" value={form.postal} onChange={(e) => update('postal', e.target.value)} placeholder="74000" />
                </div>
              </div>
              <div>
                <label className={labelClass}>Order Notes (optional)</label>
                <textarea className={inputClass} rows={3} value={form.notes} onChange={(e) => update('notes', e.target.value)} placeholder="Special delivery instructions\u2026" />
              </div>
            </div>
          )}

          {/* Step 3: Payment */}
          {step === 3 && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="font-display text-lg text-parchment-100 mb-1">Payment Method</h3>
              <p className="text-parchment-300/50 text-xs mb-4">Choose how to settle the case.</p>

              {/* Payment options */}
              <div className="space-y-3">
                <button
                  onClick={() => update('paymentMethod', 'cod')}
                  className={`w-full flex items-center gap-3 p-4 border transition-colors text-left ${
                    form.paymentMethod === 'cod'
                      ? 'bg-leather-800/50 border-brass-500'
                      : 'bg-noir-900 border-noir-600 hover:border-noir-500'
                  }`}
                >
                  <Truck className={`w-5 h-5 ${form.paymentMethod === 'cod' ? 'text-brass-400' : 'text-noir-300'}`} />
                  <div className="flex-1">
                    <div className="font-display text-sm text-parchment-100">Cash on Delivery</div>
                    <div className="text-xs text-parchment-300/50">Pay when your case file arrives</div>
                  </div>
                  <div className={`w-4 h-4 rounded-full border-2 ${form.paymentMethod === 'cod' ? 'border-brass-400 bg-brass-400' : 'border-noir-500'}`} />
                </button>

                <button
                  onClick={() => update('paymentMethod', 'card')}
                  className={`w-full flex items-center gap-3 p-4 border transition-colors text-left ${
                    form.paymentMethod === 'card'
                      ? 'bg-leather-800/50 border-brass-500'
                      : 'bg-noir-900 border-noir-600 hover:border-noir-500'
                  }`}
                >
                  <CreditCard className={`w-5 h-5 ${form.paymentMethod === 'card' ? 'text-brass-400' : 'text-noir-300'}`} />
                  <div className="flex-1">
                    <div className="font-display text-sm text-parchment-100">Credit / Debit Card</div>
                    <div className="text-xs text-parchment-300/50">Pay securely online</div>
                  </div>
                  <div className={`w-4 h-4 rounded-full border-2 ${form.paymentMethod === 'card' ? 'border-brass-400 bg-brass-400' : 'border-noir-500'}`} />
                </button>
              </div>

              {/* Card fields */}
              {form.paymentMethod === 'card' && (
                <div className="space-y-4 pt-2 animate-fadeIn">
                  <div>
                    <label className={labelClass}>Name on Card</label>
                    <input className={inputClass} type="text" value={form.cardName} onChange={(e) => update('cardName', e.target.value)} placeholder="John Smith" />
                  </div>
                  <div>
                    <label className={labelClass}>Card Number</label>
                    <input
                      className={inputClass}
                      type="text"
                      value={form.cardNumber}
                      onChange={(e) => update('cardNumber', e.target.value.replace(/[^0-9 ]/g, ''))}
                      placeholder="0000 0000 0000 0000"
                      maxLength={19}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Expiry (MM/YY)</label>
                      <input className={inputClass} type="text" value={form.cardExpiry} onChange={(e) => update('cardExpiry', e.target.value)} placeholder="12/28" maxLength={5} />
                    </div>
                    <div>
                      <label className={labelClass}>CVC</label>
                      <input className={inputClass} type="text" value={form.cardCvc} onChange={(e) => update('cardCvc', e.target.value.replace(/[^0-9]/g, ''))} placeholder="123" maxLength={4} />
                    </div>
                  </div>
                  <p className="text-[10px] text-noir-300 font-mono flex items-center gap-1.5">
                    <Lock className="w-3 h-3" />
                    Your payment information is encrypted and secure
                  </p>
                </div>
              )}

              {/* Order summary */}
              <div className="mt-4 noir-card border border-noir-600 p-4 space-y-2 font-mono text-sm">
                <div className="evidence-label mb-2 text-noir-200">Order Summary</div>
                <div className="flex justify-between text-parchment-300/70">
                  <span>Items ({items.length})</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-parchment-300/70">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between text-parchment-100 font-display text-base pt-2 border-t border-noir-600">
                  <span>Total</span>
                  <span className="text-brass-400">{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {step === 4 && orderResult && (
            <div className="text-center py-8 animate-scaleIn">
              <div className="w-16 h-16 rounded-full bg-brass-500/20 border-2 border-brass-500 flex items-center justify-center mx-auto mb-6">
                <Check className="w-8 h-8 text-brass-400" />
              </div>
              <h3 className="font-display text-2xl text-parchment-100 mb-2">Case File Submitted</h3>
              <p className="text-parchment-300/60 text-sm mb-6 max-w-sm mx-auto">
                Your order has been logged and sealed. A confirmation has been sent to your email.
                Your prints will be dispatched within 3\u20135 business days.
              </p>
              <div className="inline-block noir-card border border-leather-600 px-6 py-3 mb-6">
                <div className="evidence-label text-noir-200 mb-1">Order Reference</div>
                <div className="font-display text-xl text-brass-400">{orderResult.orderNumber}</div>
              </div>
              <div>
                <button
                  onClick={closeCheckout}
                  className="inline-flex items-center gap-2 bg-leather-700 text-parchment-100 px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] hover:bg-leather-600 transition-colors border border-brass-500/30"
                >
                  Return to Case Files
                </button>
              </div>
            </div>
          )}

          {/* Navigation buttons */}
          {step < 4 && (
            <div className="flex items-center justify-between gap-3 mt-6 pt-4 border-t border-noir-700">
              {step > 1 ? (
                <button
                  onClick={back}
                  className="inline-flex items-center gap-2 text-parchment-300/70 hover:text-parchment-100 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.1em] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
              ) : (
                <div />
              )}

              {step < 3 ? (
                <button
                  onClick={next}
                  className="inline-flex items-center gap-2 bg-leather-700 text-parchment-100 px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] hover:bg-leather-600 transition-colors border border-brass-500/30 group"
                >
                  Continue
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              ) : (
                <button
                  onClick={submitOrder}
                  disabled={submitting}
                  className="inline-flex items-center gap-2 bg-evidence-600 text-parchment-50 px-6 py-3 font-mono text-xs uppercase tracking-[0.12em] hover:bg-evidence-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting\u2026
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      Submit Order \u2014 {formatPrice(total)}
                    </>
                  )}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
