import { useCart } from '../../context/CartContext'
import { Link } from 'react-router-dom'
import { fmtShort, FREE_SHIPPING_THRESHOLD, FLAT_SHIPPING } from '../../utils/currency'

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, removeItem, updateQuantity, subtotal, totalItems } = useCart()

  if (!isOpen) return null

  const shipping  = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal
  const progress  = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100)

  return (
    <>
      <div className="fixed inset-0 bg-sky-950/40 backdrop-blur-sm z-50" onClick={() => setIsOpen(false)} />

      <aside className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 flex flex-col shadow-modal animate-slide-in-right">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-sky-100">
          <div>
            <h2 className="text-base font-semibold text-slate-900">Your Cart</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {totalItems} {totalItems === 1 ? 'item' : 'items'}
            </p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="w-8 h-8 rounded-full bg-sky-50 hover:bg-sky-100 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors border border-sky-100"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Shipping progress */}
        {items.length > 0 && (
          <div className="px-6 py-3 bg-sky-50 border-b border-sky-100">
            {subtotal < FREE_SHIPPING_THRESHOLD ? (
              <>
                <p className="text-xs text-slate-500 mb-1.5">
                  Add <strong className="text-sky-600">{fmtShort(remaining)}</strong> more for free shipping
                </p>
                <div className="h-1.5 bg-sky-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-sky-500 rounded-full transition-all duration-700"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <svg className="w-3.5 h-3.5 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                <p className="text-xs font-medium text-sky-600">Free shipping unlocked</p>
              </div>
            )}
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <div className="w-16 h-16 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-sky-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.3 2.3c-.6.6-.2 1.7.7 1.7H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <p className="text-sm font-medium text-slate-700 mb-1.5">Your cart is empty</p>
              <p className="text-xs text-slate-400 mb-6 max-w-[200px] leading-relaxed">
                Browse our calming products to help your dog
              </p>
              <button onClick={() => setIsOpen(false)} className="btn-primary text-sm px-6">
                Browse Products
              </button>
            </div>
          ) : (
            items.map(item => (
              <CartItem key={item.id} item={item} onRemove={removeItem} onUpdateQty={updateQuantity} />
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-sky-100 px-6 pt-4 pb-6">
            <div className="space-y-1.5 mb-4">
              <div className="flex justify-between">
                <span className="text-xs text-slate-400">Subtotal</span>
                <span className="text-sm text-slate-700">{fmtShort(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-slate-400">Shipping</span>
                <span className="text-sm text-slate-700">
                  {shipping === 0 ? <span className="text-sky-600 font-medium">Free</span> : fmtShort(shipping)}
                </span>
              </div>
              <div className="flex justify-between items-center pt-2.5 border-t border-sky-100">
                <span className="text-sm font-semibold text-slate-900">Total</span>
                <span className="text-lg font-semibold text-slate-900">{fmtShort(subtotal + shipping)} AUD</span>
              </div>
            </div>

            <Link
              to="/cart"
              onClick={() => setIsOpen(false)}
              className="btn-primary w-full text-center text-sm py-3.5 mb-2"
            >
              View Cart &amp; Checkout
            </Link>
            <button
              onClick={() => setIsOpen(false)}
              className="w-full text-xs text-slate-400 hover:text-slate-600 py-2 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </>
  )
}

function CartItem({ item, onRemove, onUpdateQty }) {
  return (
    <div className="flex gap-3 bg-sky-50/50 border border-sky-100 rounded-xl p-3">
      <div className="w-14 h-14 rounded-lg bg-sky-100 flex items-center justify-center flex-shrink-0 overflow-hidden border border-sky-200">
        <span className="text-xs font-semibold text-sky-500 text-center leading-tight">
          {item.categoryLabel?.split(' ')[0]?.slice(0, 3).toUpperCase() || 'PRD'}
        </span>
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-slate-800 leading-snug line-clamp-2 mb-1.5">
          {item.name}
        </p>
        <p className="text-xs text-sky-600 font-semibold mb-2">{fmtShort(item.price)} AUD</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center border border-sky-200 rounded-full overflow-hidden bg-white">
            <button
              onClick={() => onUpdateQty(item.id, item.quantity - 1)}
              className="w-7 h-7 flex items-center justify-center text-slate-500 hover:bg-sky-50 text-sm font-medium transition-colors"
            >
              −
            </button>
            <span className="w-6 text-center text-xs font-semibold text-slate-700">{item.quantity}</span>
            <button
              onClick={() => onUpdateQty(item.id, item.quantity + 1)}
              className="w-7 h-7 flex items-center justify-center text-slate-500 hover:bg-sky-50 text-sm font-medium transition-colors"
            >
              +
            </button>
          </div>
          <button
            onClick={() => onRemove(item.id)}
            className="text-[10px] text-slate-300 hover:text-red-400 transition-colors"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  )
}
