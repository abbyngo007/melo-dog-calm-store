import { useState } from 'react'
import { useCart } from '../../context/CartContext'
import { fmtShort } from '../../utils/currency'

// Same photo map as ProductCard
const PRODUCT_PHOTOS = {
  1:  'https://images.unsplash.com/photo-1587300003388-59208cc862cb?w=600&h=400&fit=crop&q=80',
  2:  'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&h=400&fit=crop&q=80',
  3:  'https://images.unsplash.com/photo-1560807707-8cc77767d783?w=600&h=400&fit=crop&q=80',
  4:  'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&h=400&fit=crop&q=80',
  5:  'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&h=400&fit=crop&q=80',
  6:  'https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?w=600&h=400&fit=crop&q=80',
  7:  'https://images.unsplash.com/photo-1552053831-71594a27632d?w=600&h=400&fit=crop&q=80',
  8:  'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&h=400&fit=crop&q=80',
  9:  'https://images.unsplash.com/photo-1574180566232-aaad1b5b8450?w=600&h=400&fit=crop&q=80',
  10: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=400&fit=crop&q=80',
  11: 'https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?w=600&h=400&fit=crop&q=80',
  12: 'https://images.unsplash.com/photo-1505501000-d28a4c376b95?w=600&h=400&fit=crop&q=80',
  13: 'https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?w=600&h=400&fit=crop&q=80',
  14: 'https://images.unsplash.com/photo-1499924271209-2e739c4cbf47?w=600&h=400&fit=crop&q=80',
  15: 'https://images.unsplash.com/photo-1560807707-8cc77767d783?w=600&h=400&fit=crop&q=80',
  16: 'https://images.unsplash.com/photo-1505501000-d28a4c376b95?w=600&h=400&fit=crop&q=80',
  17: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&h=400&fit=crop&q=80',
  18: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=400&fit=crop&q=80',
  19: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&h=400&fit=crop&q=80',
  20: 'https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?w=600&h=400&fit=crop&q=80',
  21: 'https://images.unsplash.com/photo-1505501000-d28a4c376b95?w=600&h=400&fit=crop&q=80',
  22: 'https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?w=600&h=400&fit=crop&q=80',
  23: 'https://images.unsplash.com/photo-1499924271209-2e739c4cbf47?w=600&h=400&fit=crop&q=80',
  24: 'https://images.unsplash.com/photo-1505501000-d28a4c376b95?w=600&h=400&fit=crop&q=80',
  25: 'https://images.unsplash.com/photo-1505501000-d28a4c376b95?w=600&h=400&fit=crop&q=80',
  26: 'https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?w=600&h=400&fit=crop&q=80',
  27: 'https://images.unsplash.com/photo-1505501000-d28a4c376b95?w=600&h=400&fit=crop&q=80',
  28: 'https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?w=600&h=400&fit=crop&q=80',
  29: 'https://images.unsplash.com/photo-1505501000-d28a4c376b95?w=600&h=400&fit=crop&q=80',
  30: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&h=400&fit=crop&q=80',
}

function Stars({ rating, count }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg key={i} className={`w-4 h-4 ${i < Math.round(rating) ? 'text-amber-400' : 'text-sky-100'}`}
            fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <span className="text-sm text-slate-500 font-medium">{rating}</span>
      <span className="text-sm text-slate-300">·</span>
      <span className="text-sm text-slate-400">{count?.toLocaleString()} reviews</span>
    </div>
  )
}

const TRUST_BADGES = [
  { icon: '🚚', label: 'Free shipping $99+ AUD' },
  { icon: '↩', label: '30-day returns' },
  { icon: '🔒', label: 'Secure checkout' },
  { icon: '🐾', label: 'Australian support' },
]

export default function ProductModal({ product, onClose }) {
  const { addItem }           = useCart()
  const [qty, setQty]         = useState(1)
  const [added, setAdded]     = useState(false)
  const [activeTab, setActiveTab] = useState('benefits')
  const [imgError, setImgError]   = useState(false)

  const photo = PRODUCT_PHOTOS[product.id]

  const handleAdd = () => {
    addItem(product, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 2200)
  }

  const tabs = [
    { id: 'benefits',    label: 'Benefits' },
    { id: 'bestFor',     label: 'Best For' },
    { id: 'ingredients', label: 'Specifications' },
  ]

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-sky-950/40 backdrop-blur-sm z-50" onClick={onClose} />

      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
        <div className="bg-white w-full sm:rounded-3xl shadow-modal sm:max-w-2xl max-h-[95vh] sm:max-h-[90vh] overflow-y-auto animate-fade-up">

          {/* Photo header */}
          <div className="relative h-52 md:h-64 bg-gradient-to-br from-sky-50 to-sky-100 overflow-hidden rounded-t-3xl">
            {photo && !imgError ? (
              <img
                src={photo}
                alt={product.name}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center">
                <div className="w-8 h-px bg-sky-300 mb-3" />
                <p className="label-xs">{product.categoryLabel}</p>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

            {product.badge && (
              <span className={`absolute top-4 left-4 text-xs font-semibold px-3 py-1.5 rounded-full ${product.badgeClass}`}>
                {product.badge}
              </span>
            )}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-slate-500 hover:text-slate-800 border border-white/60 shadow-soft transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8">

            {/* Category + Name */}
            <p className="label-xs mb-2">{product.categoryLabel}</p>
            <h2 className="font-serif text-2xl md:text-3xl text-slate-900 leading-snug mb-3">
              {product.name}
            </h2>

            {/* Stars */}
            <Stars rating={product.rating} count={product.reviewCount} />

            {/* Price */}
            <div className="flex items-baseline gap-3 mt-5 mb-5">
              <span className="text-2xl font-semibold text-slate-900">{fmtShort(product.price)}</span>
              <span className="text-sm text-slate-400">AUD</span>
              {product.originalPrice && (
                <>
                  <span className="text-base text-slate-300 line-through">{fmtShort(product.originalPrice)}</span>
                  <span className="text-xs font-medium text-sky-600 bg-sky-50 px-2.5 py-1 rounded-full border border-sky-200">
                    Save {fmtShort(product.originalPrice - product.price)}
                  </span>
                </>
              )}
            </div>

            {/* Short description */}
            <p className="text-sm text-slate-500 leading-relaxed mb-6">{product.shortDescription}</p>

            {/* Tabs */}
            <div className="flex gap-1 bg-sky-50 p-1 rounded-full mb-5">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 text-xs font-medium py-2 rounded-full transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-white text-sky-700 shadow-xs border border-sky-100'
                      : 'text-slate-400 hover:text-slate-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="min-h-[110px] mb-6">
              {activeTab === 'benefits' && (
                <ul className="space-y-2.5">
                  {product.benefits?.map(b => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <svg className="w-4 h-4 text-sky-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {b}
                    </li>
                  ))}
                </ul>
              )}
              {activeTab === 'bestFor' && (
                <div className="flex flex-wrap gap-2">
                  {product.bestFor?.map(b => (
                    <span key={b} className="bg-sky-50 border border-sky-200 text-sky-700 text-xs font-medium px-3 py-1.5 rounded-full">
                      {b}
                    </span>
                  ))}
                </div>
              )}
              {activeTab === 'ingredients' && (
                <p className="text-sm text-slate-500 leading-relaxed">{product.materials}</p>
              )}
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
              {[
                { label: 'Free shipping $99+' },
                { label: '30-day returns' },
                { label: 'Secure checkout' },
                { label: 'AU support' },
              ].map(({ label }) => (
                <div key={label} className="flex items-center gap-1.5 bg-sky-50 border border-sky-100 rounded-xl p-2.5">
                  <div className="w-4 h-px bg-sky-300 flex-shrink-0" />
                  <span className="text-[10px] text-slate-500 leading-tight">{label}</span>
                </div>
              ))}
            </div>

            {/* Qty + Add */}
            <div className="flex gap-3 items-center">
              <div className="flex items-center border border-sky-200 rounded-full overflow-hidden bg-sky-50/50">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="w-10 h-11 flex items-center justify-center text-slate-600 hover:bg-sky-100 font-medium transition-colors">
                  −
                </button>
                <span className="w-10 text-center text-sm font-medium text-slate-900">{qty}</span>
                <button onClick={() => setQty(q => q + 1)}
                  className="w-10 h-11 flex items-center justify-center text-slate-600 hover:bg-sky-100 font-medium transition-colors">
                  +
                </button>
              </div>

              <button
                onClick={handleAdd}
                className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-full font-medium text-sm transition-all duration-200 ${
                  added
                    ? 'bg-sky-50 text-sky-600 border border-sky-200'
                    : 'bg-sky-600 hover:bg-sky-700 text-white hover:shadow-glow'
                }`}
              >
                {added
                  ? <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      Added to Cart
                    </>
                  : `Add to Cart — ${fmtShort(product.price * qty)} AUD`
                }
              </button>
            </div>

            <div className="mt-5 p-4 bg-sky-50 rounded-xl border border-sky-100">
              <p className="text-xs text-slate-400 leading-relaxed">
                These products support calm behaviour and comfort but are not a substitute for veterinary advice.
                For severe or persistent anxiety, please consult your vet.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
