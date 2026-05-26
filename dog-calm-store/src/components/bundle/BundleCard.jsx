import { useState } from 'react'
import { useCart } from '../../context/CartContext'
import { products } from '../../data/products'
import { fmtShort } from '../../utils/currency'

function CheckIcon() {
  return (
    <svg className="w-3.5 h-3.5 text-sky-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
    </svg>
  )
}

export default function BundleCard({ bundle }) {
  const { addItem } = useCart()
  const [adding, setAdding]   = useState(false)
  const [imgError, setImgError] = useState(false)

  const bundleProducts = bundle.productIds
    .map(id => products.find(p => p.id === id))
    .filter(Boolean)

  const handleAddBundle = () => {
    bundleProducts.forEach(p => addItem(p, 1))
    setAdding(true)
    setTimeout(() => setAdding(false), 2000)
  }

  const savePct = bundle.savingsPct || Math.round((bundle.savings / bundle.originalPrice) * 100)

  return (
    <div className="bg-white rounded-2xl border border-sky-100 shadow-card hover:shadow-card-hover
                    transition-all duration-300 overflow-hidden flex flex-col">

      {/* Photo header */}
      <div className="relative h-44 bg-gradient-to-br from-sky-50 to-sky-100 overflow-hidden">
        {bundle.photo && !imgError ? (
          <img
            src={bundle.photo}
            alt={bundle.name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-10 h-px bg-sky-300" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Save badge */}
        <div className="absolute bottom-3 right-3 bg-sky-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
          Save {savePct}%
        </div>

        {/* Bundle badge */}
        {bundle.badge && (
          <span className={`absolute top-3 left-3 text-[10px] font-semibold px-2.5 py-1 rounded-full ${bundle.badgeClass}`}>
            {bundle.badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <p className="label-xs mb-2">Calming Kit</p>
        <h3 className="font-serif text-xl text-slate-900 leading-snug mb-1.5">{bundle.name}</h3>
        <p className="text-xs text-slate-400 leading-relaxed mb-4">{bundle.tagline}</p>

        {/* Included products */}
        <div className="bg-sky-50 rounded-xl p-3.5 mb-4 space-y-2">
          <p className="text-[10px] font-medium text-sky-500 uppercase tracking-widest mb-2">What's included</p>
          {bundle.includes.map(item => (
            <div key={item} className="flex items-start gap-2">
              <CheckIcon />
              <span className="text-xs text-slate-600 leading-snug">{item}</span>
            </div>
          ))}
        </div>

        {/* Best for */}
        <p className="text-xs text-slate-400 leading-relaxed mb-4 flex-1">
          <span className="font-medium text-slate-500">Best for: </span>
          {bundle.bestFor}
        </p>

        {/* Pricing */}
        <div className="flex items-baseline justify-between mb-4">
          <div>
            <span className="text-xl font-semibold text-slate-900">{fmtShort(bundle.price)}</span>
            <span className="text-xs text-slate-400 ml-1">AUD</span>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-300 line-through">{fmtShort(bundle.originalPrice)}</p>
            <p className="text-xs font-medium text-sky-600">Save {fmtShort(bundle.savings)}</p>
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={handleAddBundle}
          className={`w-full py-3.5 rounded-full text-sm font-medium transition-all duration-200 ${
            adding
              ? 'bg-sky-50 text-sky-600 border border-sky-200'
              : 'bg-sky-600 hover:bg-sky-700 text-white hover:shadow-glow'
          }`}
        >
          {adding ? 'Added to Cart ✓' : 'Add Bundle to Cart'}
        </button>
      </div>
    </div>
  )
}
