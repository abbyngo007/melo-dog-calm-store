import { useState } from 'react'
import { useCart } from '../../context/CartContext'
import { fmtShort } from '../../utils/currency'

// Per-product lifestyle photos from Unsplash
const PRODUCT_PHOTOS = {
  1:  'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=280&fit=crop&q=80',
  2:  'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&h=280&fit=crop&q=80',
  3:  'https://images.unsplash.com/photo-1560807707-8cc77767d783?w=400&h=280&fit=crop&q=80',
  4:  'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&h=280&fit=crop&q=80',
  5:  'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=280&fit=crop&q=80',
  6:  'https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?w=400&h=280&fit=crop&q=80',
  7:  'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=280&fit=crop&q=80',
  8:  'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&h=280&fit=crop&q=80',
  9:  'https://images.unsplash.com/photo-1574180566232-aaad1b5b8450?w=400&h=280&fit=crop&q=80',
  10: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=280&fit=crop&q=80',
  11: 'https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?w=400&h=280&fit=crop&q=80',
  12: 'https://images.unsplash.com/photo-1505501000-d28a4c376b95?w=400&h=280&fit=crop&q=80',
  13: 'https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?w=400&h=280&fit=crop&q=80',
  14: 'https://images.unsplash.com/photo-1499924271209-2e739c4cbf47?w=400&h=280&fit=crop&q=80',
  15: 'https://images.unsplash.com/photo-1560807707-8cc77767d783?w=400&h=280&fit=crop&q=80',
  16: 'https://images.unsplash.com/photo-1505501000-d28a4c376b95?w=400&h=280&fit=crop&q=80',
  17: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&h=280&fit=crop&q=80',
  18: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=280&fit=crop&q=80',
  19: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&h=280&fit=crop&q=80',
  20: 'https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?w=400&h=280&fit=crop&q=80',
  21: 'https://images.unsplash.com/photo-1505501000-d28a4c376b95?w=400&h=280&fit=crop&q=80',
  22: 'https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?w=400&h=280&fit=crop&q=80',
  23: 'https://images.unsplash.com/photo-1499924271209-2e739c4cbf47?w=400&h=280&fit=crop&q=80',
  24: 'https://images.unsplash.com/photo-1505501000-d28a4c376b95?w=400&h=280&fit=crop&q=80',
  25: 'https://images.unsplash.com/photo-1505501000-d28a4c376b95?w=400&h=280&fit=crop&q=80',
  26: 'https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?w=400&h=280&fit=crop&q=80',
  27: 'https://images.unsplash.com/photo-1505501000-d28a4c376b95?w=400&h=280&fit=crop&q=80',
  28: 'https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?w=400&h=280&fit=crop&q=80',
  29: 'https://images.unsplash.com/photo-1505501000-d28a4c376b95?w=400&h=280&fit=crop&q=80',
  30: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&h=280&fit=crop&q=80',
}

function Stars({ rating, count }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg key={i} className={`w-3 h-3 ${i < Math.round(rating) ? 'text-amber-400' : 'text-sky-100'}`}
            fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <span className="text-[10px] text-slate-400">({count?.toLocaleString()})</span>
    </div>
  )
}

export default function ProductCard({ product, onOpenModal }) {
  const { addItem } = useCart()
  const [adding, setAdding]   = useState(false)
  const [imgError, setImgError] = useState(false)

  const photo = PRODUCT_PHOTOS[product.id]

  const handleAdd = (e) => {
    e.stopPropagation()
    addItem(product, 1)
    setAdding(true)
    setTimeout(() => setAdding(false), 1600)
  }

  return (
    <div
      onClick={() => onOpenModal(product)}
      className="group bg-white rounded-2xl border border-sky-100 shadow-card hover:shadow-card-hover
                 transition-all duration-300 cursor-pointer overflow-hidden hover:-translate-y-0.5"
    >
      {/* Image area */}
      <div className="relative h-48 bg-sky-50 overflow-hidden">
        {photo && !imgError ? (
          <img
            src={photo}
            alt={product.name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-sky-50 to-sky-100">
            <div className="w-8 h-px bg-sky-300 mb-3" />
            <p className="text-xs font-medium text-sky-400 uppercase tracking-widest text-center px-4">
              {product.categoryLabel}
            </p>
          </div>
        )}

        {/* Bottom gradient */}
        <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-black/15 to-transparent" />

        {/* Badge */}
        {product.badge && (
          <span className={`absolute top-3 left-3 text-[10px] font-semibold px-2.5 py-1 rounded-full ${product.badgeClass}`}>
            {product.badge}
          </span>
        )}

        {/* Quick view hint */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <div className="bg-white/90 backdrop-blur-sm text-sky-600 text-xs font-medium px-3 py-1.5 rounded-full shadow-soft border border-sky-100">
            View details
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-[10px] font-medium text-sky-500 uppercase tracking-widest mb-1.5">
          {product.categoryLabel}
        </p>
        <h3 className="text-sm font-medium text-slate-900 leading-snug mb-1.5 line-clamp-2 min-h-[2.5rem]">
          {product.name}
        </h3>
        <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 mb-3 min-h-[2rem]">
          {product.benefit}
        </p>
        <div className="mb-3">
          <Stars rating={product.rating} count={product.reviewCount} />
        </div>
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-base font-semibold text-slate-900">{fmtShort(product.price)}</span>
            <span className="text-xs text-slate-400 ml-1">AUD</span>
          </div>
          <button
            onClick={handleAdd}
            className={`text-xs font-medium px-3.5 py-2 rounded-full transition-all duration-200 flex-shrink-0 ${
              adding
                ? 'bg-sky-50 text-sky-600 border border-sky-200'
                : 'bg-sky-600 hover:bg-sky-700 text-white'
            }`}
          >
            {adding ? 'Added ✓' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}
