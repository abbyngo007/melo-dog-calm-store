import { useState, useId } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { fmtShort, FREE_SHIPPING_THRESHOLD, FLAT_SHIPPING } from '../utils/currency'

const AU_STATES = ['ACT','NSW','NT','QLD','SA','TAS','VIC','WA']

const STEPS = [
  { id: 1, label: 'Shipping' },
  { id: 2, label: 'Delivery' },
  { id: 3, label: 'Payment' },
  { id: 4, label: 'Confirm' },
]

function StepIndicator({ current }) {
  return (
    <div className="flex items-center justify-center gap-0 mb-10">
      {STEPS.map((step, i) => (
        <div key={step.id} className="flex items-center">
          <div className={`flex items-center gap-2 ${i > 0 ? 'ml-0' : ''}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300 ${
              step.id < current  ? 'bg-sky-100 text-sky-600' :
              step.id === current ? 'bg-sky-600 text-white shadow-glow' :
              'bg-slate-100 text-slate-400'
            }`}>
              {step.id < current
                ? <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                : step.id
              }
            </div>
            <span className={`text-xs font-medium hidden sm:block ${
              step.id === current ? 'text-sky-600' : step.id < current ? 'text-slate-400' : 'text-slate-300'
            }`}>{step.label}</span>
          </div>
          {i < STEPS.length - 1 && (
            <div className={`w-8 md:w-12 h-px mx-2 transition-colors ${step.id < current ? 'bg-sky-200' : 'bg-slate-100'}`} />
          )}
        </div>
      ))}
    </div>
  )
}

function Field({ label, error, children }) {
  return (
    <div>
      <label className="form-label">{label}</label>
      {children}
      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
    </div>
  )
}

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart()
  const [step, setStep] = useState(1)
  const [orderNumber] = useState(() => 'ML' + Math.floor(Math.random() * 90000 + 10000))

  const [contact, setContact] = useState({ firstName: '', lastName: '', email: '', phone: '' })
  const [address, setAddress] = useState({ line1: '', line2: '', city: '', state: 'NSW', postcode: '' })
  const [delivery, setDelivery] = useState('standard')
  const [payment, setPayment] = useState({ method: 'card', cardName: '', cardNumber: '', expiry: '', cvc: '' })
  const [errors, setErrors] = useState({})

  const shippingCost = delivery === 'express' ? 19.95 : (subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING)
  const total = subtotal + shippingCost

  const updateContact = f => e => setContact(p => ({ ...p, [f]: e.target.value }))
  const updateAddress = f => e => setAddress(p => ({ ...p, [f]: e.target.value }))
  const updatePayment = f => e => setPayment(p => ({ ...p, [f]: e.target.value }))

  const formatCard = (v) => v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
  const formatExpiry = (v) => {
    const d = v.replace(/\D/g, '').slice(0, 4)
    return d.length > 2 ? d.slice(0,2) + '/' + d.slice(2) : d
  }

  const validateStep1 = () => {
    const e = {}
    if (!contact.firstName.trim()) e.firstName = 'Required'
    if (!contact.lastName.trim())  e.lastName  = 'Required'
    if (!contact.email.trim())     e.email     = 'Required'
    if (!address.line1.trim())     e.line1     = 'Required'
    if (!address.city.trim())      e.city      = 'Required'
    if (!address.postcode.trim())  e.postcode  = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const validateStep3 = () => {
    if (payment.method !== 'card') return true
    const e = {}
    if (!payment.cardName.trim())   e.cardName   = 'Required'
    if (payment.cardNumber.replace(/\s/g,'').length < 16) e.cardNumber = 'Enter a valid card number'
    if (!payment.expiry.includes('/')) e.expiry   = 'Enter MM/YY'
    if (payment.cvc.length < 3)        e.cvc      = 'Enter 3-digit CVC'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const next = () => {
    if (step === 1 && !validateStep1()) return
    if (step === 3) {
      if (!validateStep3()) return
      clearCart()
    }
    setStep(s => s + 1)
    window.scrollTo(0, 0)
  }

  if (items.length === 0 && step < 4) {
    return (
      <section className="py-24 min-h-[60vh] flex items-center bg-[#f8faff]">
        <div className="max-w-lg mx-auto px-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-sky-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.3 2.3c-.6.6-.2 1.7.7 1.7H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h1 className="font-serif text-2xl text-slate-900 mb-3">Nothing to checkout</h1>
          <Link to="/shop" className="btn-primary">Browse Products</Link>
        </div>
      </section>
    )
  }

  // ── Order summary sidebar ──────────────────────────────────────────────────
  const OrderSummary = () => (
    <div className="bg-white border border-sky-100 rounded-2xl p-6 shadow-xs sticky top-24">
      <h3 className="text-sm font-semibold text-slate-900 mb-4">Order Summary</h3>
      <div className="space-y-3 mb-4">
        {items.map(item => (
          <div key={item.id} className="flex gap-3 items-center">
            <div className="w-10 h-10 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center flex-shrink-0">
              <span className="text-[9px] font-bold text-sky-400">
                {item.categoryLabel?.split(' ')[0]?.slice(0,3).toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-slate-800 truncate">{item.name}</p>
              <p className="text-[10px] text-slate-400">Qty: {item.quantity}</p>
            </div>
            <p className="text-xs font-semibold text-slate-700">{fmtShort(item.price * item.quantity)}</p>
          </div>
        ))}
      </div>
      <div className="border-t border-sky-100 pt-3 space-y-1.5 text-sm">
        <div className="flex justify-between text-slate-500">
          <span>Subtotal</span><span>{fmtShort(subtotal)}</span>
        </div>
        <div className="flex justify-between text-slate-500">
          <span>Shipping</span>
          <span className={shippingCost === 0 ? 'text-sky-600' : ''}>
            {shippingCost === 0 ? 'Free' : fmtShort(shippingCost)}
          </span>
        </div>
        <div className="flex justify-between font-semibold text-slate-900 pt-2 border-t border-sky-100">
          <span>Total AUD</span><span className="text-base">{fmtShort(total)}</span>
        </div>
      </div>
    </div>
  )

  return (
    <section className="py-10 md:py-16 min-h-[70vh] bg-[#f8faff]">
      <div className="max-w-4xl mx-auto px-6 md:px-8">

        {/* Logo */}
        <div className="text-center mb-8">
          <p className="font-serif text-2xl text-slate-900">
            Melo<sup className="text-xs align-super ml-0.5 font-sans">®</sup>
          </p>
          <p className="text-xs text-slate-400 mt-1">Secure Checkout</p>
        </div>

        <StepIndicator current={step} />

        {/* ── STEP 4: Confirmation ─────────────────────────────────────────── */}
        {step === 4 && (
          <div className="max-w-lg mx-auto text-center">
            <div className="w-20 h-20 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="font-serif text-3xl text-slate-900 mb-2">Order confirmed</h1>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              Thank you, {contact.firstName}. Your order <strong className="text-slate-600">{orderNumber}</strong> has been received.
              A confirmation has been sent to <strong className="text-slate-600">{contact.email}</strong>.
            </p>

            <div className="bg-white border border-sky-100 rounded-2xl p-6 text-left mb-8 shadow-xs">
              <h3 className="text-sm font-semibold text-slate-900 mb-4">Shipping to</h3>
              <p className="text-sm text-slate-600">{contact.firstName} {contact.lastName}</p>
              <p className="text-sm text-slate-500">{address.line1}{address.line2 ? `, ${address.line2}` : ''}</p>
              <p className="text-sm text-slate-500">{address.city} {address.state} {address.postcode}</p>
              <div className="mt-4 pt-4 border-t border-sky-100">
                <p className="text-xs text-slate-400">
                  {delivery === 'express'
                    ? 'Express delivery — estimated 1–2 business days'
                    : 'Standard delivery — estimated 2–5 business days'}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/shop" className="btn-primary px-8">Continue Shopping</Link>
              <Link to="/" className="btn-secondary px-8">Back to Home</Link>
            </div>
          </div>
        )}

        {step < 4 && (
          <div className="grid md:grid-cols-5 gap-8 items-start">
            <div className="md:col-span-3">

              {/* ── STEP 1: Contact + Shipping ─────────────────────────────── */}
              {step === 1 && (
                <div className="bg-white border border-sky-100 rounded-2xl p-6 md:p-8 shadow-xs">
                  <h2 className="font-serif text-xl text-slate-900 mb-6">Contact & Shipping</h2>

                  <div className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <Field label="First Name" error={errors.firstName}>
                        <input type="text" value={contact.firstName} onChange={updateContact('firstName')}
                          placeholder="Sarah" className={`form-input ${errors.firstName ? 'form-input-error' : ''}`} />
                      </Field>
                      <Field label="Last Name" error={errors.lastName}>
                        <input type="text" value={contact.lastName} onChange={updateContact('lastName')}
                          placeholder="Miller" className={`form-input ${errors.lastName ? 'form-input-error' : ''}`} />
                      </Field>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <Field label="Email" error={errors.email}>
                        <input type="email" value={contact.email} onChange={updateContact('email')}
                          placeholder="sarah@email.com" className={`form-input ${errors.email ? 'form-input-error' : ''}`} />
                      </Field>
                      <Field label="Phone (optional)">
                        <input type="tel" value={contact.phone} onChange={updateContact('phone')}
                          placeholder="+61 400 000 000" className="form-input" />
                      </Field>
                    </div>

                    <div className="pt-2 border-t border-sky-50">
                      <p className="text-xs font-semibold text-slate-600 uppercase tracking-widest mb-4">Shipping address</p>
                      <div className="space-y-4">
                        <Field label="Address Line 1" error={errors.line1}>
                          <input type="text" value={address.line1} onChange={updateAddress('line1')}
                            placeholder="123 Calm Street" className={`form-input ${errors.line1 ? 'form-input-error' : ''}`} />
                        </Field>
                        <Field label="Address Line 2 (optional)">
                          <input type="text" value={address.line2} onChange={updateAddress('line2')}
                            placeholder="Unit 4" className="form-input" />
                        </Field>
                        <div className="grid grid-cols-3 gap-3">
                          <div className="col-span-1">
                            <Field label="City" error={errors.city}>
                              <input type="text" value={address.city} onChange={updateAddress('city')}
                                placeholder="Sydney" className={`form-input ${errors.city ? 'form-input-error' : ''}`} />
                            </Field>
                          </div>
                          <div>
                            <label className="form-label">State</label>
                            <select value={address.state} onChange={updateAddress('state')}
                              className="form-input">
                              {AU_STATES.map(s => <option key={s}>{s}</option>)}
                            </select>
                          </div>
                          <div>
                            <Field label="Postcode" error={errors.postcode}>
                              <input type="text" value={address.postcode} onChange={updateAddress('postcode')}
                                placeholder="2000" maxLength={4} className={`form-input ${errors.postcode ? 'form-input-error' : ''}`} />
                            </Field>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button onClick={next} className="btn-primary w-full py-3.5 mt-6">
                    Continue to Delivery
                  </button>
                  <Link to="/cart" className="block text-center text-xs text-slate-400 hover:text-sky-600 mt-4 transition-colors">
                    ← Back to cart
                  </Link>
                </div>
              )}

              {/* ── STEP 2: Delivery Method ─────────────────────────────────── */}
              {step === 2 && (
                <div className="bg-white border border-sky-100 rounded-2xl p-6 md:p-8 shadow-xs">
                  <h2 className="font-serif text-xl text-slate-900 mb-6">Delivery Method</h2>

                  <div className="space-y-3">
                    {[
                      {
                        id: 'standard',
                        label: 'Standard Delivery',
                        sub: '2–5 business days · Tracked',
                        price: subtotal >= FREE_SHIPPING_THRESHOLD ? 'Free' : `${fmtShort(FLAT_SHIPPING)} AUD`,
                      },
                      {
                        id: 'express',
                        label: 'Express Delivery',
                        sub: '1–2 business days · Priority tracked',
                        price: '$19.95 AUD',
                      },
                    ].map(opt => (
                      <label key={opt.id}
                        className={`flex items-center gap-4 p-4 rounded-2xl border cursor-pointer transition-all duration-200 ${
                          delivery === opt.id
                            ? 'border-sky-500 bg-sky-50 shadow-glow'
                            : 'border-sky-100 hover:border-sky-300 bg-white'
                        }`}
                      >
                        <input type="radio" name="delivery" value={opt.id} checked={delivery === opt.id}
                          onChange={() => setDelivery(opt.id)} className="accent-sky-600 w-4 h-4 flex-shrink-0" />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-slate-900">{opt.label}</p>
                          <p className="text-xs text-slate-400">{opt.sub}</p>
                        </div>
                        <p className="text-sm font-semibold text-slate-900">{opt.price}</p>
                      </label>
                    ))}
                  </div>

                  <button onClick={next} className="btn-primary w-full py-3.5 mt-6">
                    Continue to Payment
                  </button>
                  <button onClick={() => setStep(1)} className="w-full text-center text-xs text-slate-400 hover:text-sky-600 mt-4 transition-colors">
                    ← Back to shipping
                  </button>
                </div>
              )}

              {/* ── STEP 3: Payment ──────────────────────────────────────────── */}
              {step === 3 && (
                <div className="bg-white border border-sky-100 rounded-2xl p-6 md:p-8 shadow-xs">
                  <h2 className="font-serif text-xl text-slate-900 mb-6">Payment</h2>

                  {/* Method toggle */}
                  <div className="flex gap-2 mb-6">
                    {[
                      { id: 'card', label: 'Credit / Debit Card' },
                      { id: 'paypal', label: 'PayPal' },
                    ].map(m => (
                      <button key={m.id}
                        onClick={() => setPayment(p => ({ ...p, method: m.id }))}
                        className={`flex-1 py-2.5 rounded-xl border text-xs font-semibold transition-all ${
                          payment.method === m.id
                            ? 'bg-sky-600 text-white border-sky-600'
                            : 'bg-white text-slate-500 border-sky-200 hover:border-sky-400'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  {payment.method === 'card' && (
                    <div className="space-y-4">
                      <Field label="Name on Card" error={errors.cardName}>
                        <input type="text" value={payment.cardName}
                          onChange={updatePayment('cardName')}
                          placeholder="Sarah Miller"
                          className={`form-input ${errors.cardName ? 'form-input-error' : ''}`} />
                      </Field>
                      <Field label="Card Number" error={errors.cardNumber}>
                        <input type="text" value={payment.cardNumber}
                          onChange={e => setPayment(p => ({ ...p, cardNumber: formatCard(e.target.value) }))}
                          placeholder="1234 5678 9012 3456" maxLength={19}
                          className={`form-input font-mono tracking-wider ${errors.cardNumber ? 'form-input-error' : ''}`} />
                      </Field>
                      <div className="grid grid-cols-2 gap-4">
                        <Field label="Expiry" error={errors.expiry}>
                          <input type="text" value={payment.expiry}
                            onChange={e => setPayment(p => ({ ...p, expiry: formatExpiry(e.target.value) }))}
                            placeholder="MM/YY" maxLength={5}
                            className={`form-input font-mono ${errors.expiry ? 'form-input-error' : ''}`} />
                        </Field>
                        <Field label="CVC" error={errors.cvc}>
                          <input type="text" value={payment.cvc}
                            onChange={e => setPayment(p => ({ ...p, cvc: e.target.value.replace(/\D/g,'').slice(0,3) }))}
                            placeholder="123" maxLength={3}
                            className={`form-input font-mono ${errors.cvc ? 'form-input-error' : ''}`} />
                        </Field>
                      </div>
                      <div className="flex items-center gap-2 bg-sky-50 rounded-xl p-3 border border-sky-100">
                        <svg className="w-4 h-4 text-sky-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                        <p className="text-xs text-slate-500">256-bit SSL encrypted. Your card details are never stored.</p>
                      </div>
                    </div>
                  )}

                  {payment.method === 'paypal' && (
                    <div className="text-center py-8 bg-sky-50 rounded-2xl border border-sky-100">
                      <p className="text-sm text-slate-500 mb-4">
                        You'll be redirected to PayPal to complete your purchase securely.
                      </p>
                      <div className="inline-flex items-center gap-2 bg-[#0070BA] text-white px-8 py-3 rounded-full text-sm font-semibold">
                        <span className="font-bold text-white tracking-tight">Pay</span>
                        <span className="font-bold text-[#00C4FF] tracking-tight">Pal</span>
                      </div>
                    </div>
                  )}

                  <button onClick={next} className="btn-primary w-full py-4 mt-6 text-base">
                    {payment.method === 'paypal'
                      ? 'Continue to PayPal'
                      : `Pay ${fmtShort(total)} AUD`
                    }
                  </button>
                  <button onClick={() => setStep(2)} className="w-full text-center text-xs text-slate-400 hover:text-sky-600 mt-4 transition-colors">
                    ← Back to delivery
                  </button>
                </div>
              )}
            </div>

            {/* Order summary */}
            <div className="md:col-span-2">
              <OrderSummary />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
