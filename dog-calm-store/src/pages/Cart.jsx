import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useState } from 'react'
import { fmtShort, FREE_SHIPPING_THRESHOLD, FLAT_SHIPPING } from '../utils/currency'

export default function Cart() {
  const { items, removeItem, updateQuantity, subtotal, clearCart } = useCart()
  const [coupon, setCoupon]           = useState('')
  const [couponApplied, setCouponApplied] = useState(false)
  const [couponError, setCouponError] = useState(false)

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING
  const discount = couponApplied ? subtotal * 0.1 : 0
  const total    = subtotal - discount + shipping

  const handleCoupon = e => {
    e.preventDefault()
    if (coupon.toUpperCase() === 'CALM10') {
      setCouponApplied(true)
      setCouponError(false)
    } else {
      setCouponError(true)
    }
  }

  if (items.length === 0) {
    return (
      <section className="py-24 min-h-[70vh] flex items-center bg-[#f8faff]">
        <div className="max-w-lg mx-auto px-8 text-center">
          <div className="w-20 h-20 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center mx-auto mb-6">
            <svg className="w-9 h-9 text-sky-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.3 2.3c-.6.6-.2 1.7.7 1.7H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h1 className="font-serif text-2xl md:text-3xl text-slate-900 mb-3">Your cart is empty</h1>
          <p className="text-sm text-slate-400 mb-8 leading-relaxed max-w-sm mx-auto">
            Browse our calming products to get started. Free shipping on orders over $99 AUD.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/shop" className="btn-primary px-8">Browse Products</Link>
            <Link to="/bundles" className="btn-secondary px-8">View Bundles</Link>
          </div>
          <p className="text-xs text-sky-500 mt-6">Use code <strong>CALM10</strong> for 10% off your first order</p>
        </div>
      </section>
    )
  }

  return (
    <section className="py-12 md:py-16 min-h-[70vh] bg-[#f8faff]">
      <div className="max-w-5xl mx-auto px-6 md:px-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-serif text-2xl md:text-3xl text-slate-900">
            Your Cart
            <span className="font-sans text-base font-normal text-slate-400 ml-2">({items.length} item{items.length !== 1 ? 's' : ''})</span>
          </h1>
          <button onClick={clearCart} className="text-xs text-slate-300 hover:text-red-400 transition-colors">
            Clear cart
          </button>
        </div>

        {/* Shipping progress */}
        <div className="bg-white border border-sky-100 rounded-2xl px-5 py-4 mb-8 shadow-xs">
          {subtotal < FREE_SHIPPING_THRESHOLD ? (
            <div>
              <div className="flex justify-between items-center mb-2">
                <p className="text-sm text-slate-600">
                  Add <strong className="text-sky-600">{fmtShort(FREE_SHIPPING_THRESHOLD - subtotal)}</strong> more for free shipping
                </p>
                <span className="text-xs text-slate-400">{Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%</span>
              </div>
              <div className="h-1.5 bg-sky-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-sky-500 rounded-full transition-all duration-700"
                  style={{ width: `${Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100)}%` }}
                />
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2.5">
              <div className="w-5 h-5 rounded-full bg-sky-600 flex items-center justify-center flex-shrink-0">
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-sm font-medium text-sky-600">Free tracked shipping unlocked</p>
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Items list */}
          <div className="lg:col-span-2 space-y-3">
            {items.map(item => (
              <CartRow key={item.id} item={item} onRemove={removeItem} onUpdate={updateQuantity} />
            ))}
          </div>

          {/* Order summary */}
          <div>
            <div className="bg-white border border-sky-100 rounded-2xl p-6 shadow-card sticky top-24">
              <h2 className="text-sm font-semibold text-slate-900 mb-5">Order Summary</h2>

              <div className="space-y-2.5 mb-5 text-sm">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal</span>
                  <span className="text-slate-700">{fmtShort(subtotal)}</span>
                </div>
                {couponApplied && (
                  <div className="flex justify-between text-sky-600 font-medium">
                    <span>Discount (CALM10)</span>
                    <span>−{fmtShort(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-500">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-sky-600 font-medium' : 'text-slate-700'}>
                    {shipping === 0 ? 'Free' : fmtShort(shipping)}
                  </span>
                </div>
                <div className="border-t border-sky-100 pt-3 flex justify-between items-center">
                  <span className="text-sm font-semibold text-slate-900">Total AUD</span>
                  <span className="text-xl font-semibold text-slate-900">{fmtShort(total)}</span>
                </div>
              </div>

              {/* Coupon */}
              {!couponApplied ? (
                <form onSubmit={handleCoupon} className="flex gap-2 mb-5">
                  <input
                    type="text"
                    value={coupon}
                    onChange={e => { setCoupon(e.target.value); setCouponError(false) }}
                    placeholder="Coupon code"
                    className={`flex-1 px-3 py-2.5 text-xs border rounded-full focus:outline-none transition-colors bg-sky-50 ${
                      couponError ? 'border-red-300' : 'border-sky-200 focus:border-sky-400'
                    }`}
                  />
                  <button type="submit" className="px-4 py-2.5 bg-sky-100 hover:bg-sky-200 text-sky-700 text-xs font-semibold rounded-full transition-colors">
                    Apply
                  </button>
                </form>
              ) : (
                <div className="flex items-center gap-2 bg-sky-50 border border-sky-200 rounded-xl px-4 py-3 mb-5">
                  <svg className="w-4 h-4 text-sky-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-xs font-medium text-sky-700">CALM10 — 10% off applied</span>
                </div>
              )}
              {couponError && (
                <p className="text-xs text-red-400 mb-3 -mt-3">Invalid coupon code. Try <strong>CALM10</strong></p>
              )}

              <Link to="/checkout" className="btn-primary w-full text-center py-3.5 text-sm mb-3">
                Proceed to Checkout
              </Link>

              <div className="flex items-center justify-center gap-3 text-[10px] text-slate-300">
                <span>Free shipping $99+</span>
                <span>·</span>
                <span>30-day returns</span>
                <span>·</span>
                <span>Secure checkout</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function CartRow({ item, onRemove, onUpdate }) {
  return (
    <div className="bg-white border border-sky-100 rounded-2xl p-5 flex gap-4 items-start shadow-xs">
      <div className="w-16 h-16 rounded-xl bg-sky-50 flex items-center justify-center flex-shrink-0 border border-sky-100 overflow-hidden">
        <span className="text-xs font-bold text-sky-400 text-center leading-tight">
          {item.categoryLabel?.split(' ')[0]?.slice(0, 3).toUpperCase()}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-slate-900 leading-snug mb-0.5">{item.name}</p>
            <p className="text-xs text-slate-400">{item.categoryLabel}</p>
          </div>
          <button onClick={() => onRemove(item.id)}
            className="text-xs text-slate-300 hover:text-red-400 transition-colors flex-shrink-0">
            Remove
          </button>
        </div>
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center border border-sky-200 rounded-full overflow-hidden bg-sky-50/50">
            <button onClick={() => onUpdate(item.id, item.quantity - 1)}
              className="w-8 h-8 flex items-center justify-center text-slate-500 hover:bg-sky-100 text-sm font-medium transition-colors">
              −
            </button>
            <span className="w-8 text-center text-xs font-semibold text-slate-700">{item.quantity}</span>
            <button onClick={() => onUpdate(item.id, item.quantity + 1)}
              className="w-8 h-8 flex items-center justify-center text-slate-500 hover:bg-sky-100 text-sm font-medium transition-colors">
              +
            </button>
          </div>
          <p className="text-sm font-semibold text-slate-900">{fmtShort(item.price * item.quantity)} AUD</p>
        </div>
      </div>
    </div>
  )
}
