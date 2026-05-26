import { useState, useMemo } from 'react'
import { products, CATEGORIES } from '../data/products'
import ProductCard from '../components/shop/ProductCard'
import ProductModal from '../components/product/ProductModal'

const SORT_OPTIONS = [
  { value: 'default',    label: 'Featured' },
  { value: 'popular',    label: 'Most Popular' },
  { value: 'newest',     label: 'Newest' },
  { value: 'price-asc',  label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating',     label: 'Best Sellers' },
]

// Anxiety-type filter — maps to keywords found in product.bestFor / product.benefit
const ANXIETY_TYPES = [
  { id: 'all',        label: 'All' },
  { id: 'separation', label: 'Separation Anxiety',  keywords: ['separation', 'alone', 'left'] },
  { id: 'storms',     label: 'Noise & Storms',      keywords: ['storm', 'fireworks', 'thunder', 'noise', 'loud'] },
  { id: 'travel',     label: 'Travel Anxiety',      keywords: ['travel', 'car', 'journey'] },
  { id: 'puppy',      label: 'New Puppy',            keywords: ['puppy', 'new puppy', 'junior'] },
  { id: 'daily',      label: 'Daily Calm',           keywords: ['daily', 'everyday', 'general', 'day-to-day', 'routine'] },
]

// Product-type filter labels (maps directly to CATEGORIES)
const PRODUCT_TYPES = [
  { id: 'all',               label: 'All Types' },
  { id: 'pressure-therapy',  label: 'Pressure Therapy' },
  { id: 'pheromone-therapy', label: 'Pheromone Therapy' },
  { id: 'comfort-toys',      label: 'Comfort Toys' },
  { id: 'lick-toys',         label: 'Lick Toys' },
  { id: 'natural-treats',    label: 'Calming Treats' },
  { id: 'aromatherapy',      label: 'Sprays & Diffusers' },
  { id: 'wearable',          label: 'Wearable Calming' },
]

function matchesAnxiety(product, anxietyId) {
  if (anxietyId === 'all') return true
  const filter = ANXIETY_TYPES.find(a => a.id === anxietyId)
  if (!filter) return true
  const haystack = [
    ...(product.bestFor ?? []),
    product.benefit ?? '',
    product.shortDescription ?? '',
    product.description ?? '',
  ].join(' ').toLowerCase()
  return filter.keywords.some(kw => haystack.includes(kw))
}

export default function Shop() {
  const [anxiety,  setAnxiety]  = useState('all')
  const [category, setCategory] = useState('all')
  const [search,   setSearch]   = useState('')
  const [sort,     setSort]     = useState('default')
  const [selected, setSelected] = useState(null)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const filtered = useMemo(() => {
    let list = [...products]

    if (anxiety !== 'all') {
      list = list.filter(p => matchesAnxiety(p, anxiety))
    }

    if (category !== 'all') {
      list = list.filter(p => p.category === category)
    }

    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.benefit?.toLowerCase().includes(q) ||
        p.shortDescription?.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q)
      )
    }

    if (sort === 'price-asc')  list.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
    if (sort === 'rating' || sort === 'popular') list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
    if (sort === 'newest') list.sort((a, b) => b.id - a.id)

    return list
  }, [anxiety, category, search, sort])

  const hasFilters = anxiety !== 'all' || category !== 'all' || search

  const clearAll = () => { setSearch(''); setCategory('all'); setAnxiety('all') }

  return (
    <>
      {selected && (
        <ProductModal product={selected} onClose={() => setSelected(null)} />
      )}

      {/* Page hero */}
      <section className="py-16 bg-white border-b border-sky-100">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-px bg-sky-400" />
            <span className="text-xs font-medium text-sky-600 tracking-widest uppercase">Melo® Calming Essentials</span>
          </div>
          <h1 className="font-serif text-4xl md:text-5xl text-slate-900 leading-tight mb-4 max-w-2xl"
              style={{ letterSpacing: '-0.5px' }}>
            Calming essentials for every kind of dog stress.
          </h1>
          <p className="text-sm text-slate-400 max-w-xl leading-relaxed mb-8">
            {products.length} vet-reviewed products across pressure therapy, enrichment, pheromones,
            aromatherapy and natural supplements. Drug-free. Delivered across Australia.
          </p>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-3">
            {[
              'Ships from Australia',
              'Free shipping over $99 AUD',
              'Drug-free, natural products',
              'Vet advice recommended for severe anxiety',
            ].map(text => (
              <div key={text} className="flex items-center gap-2 bg-sky-50 border border-sky-100 rounded-full px-4 py-2">
                <div className="w-1.5 h-1.5 rounded-full bg-sky-400 flex-shrink-0" />
                <span className="text-xs text-slate-500">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filters + grid */}
      <section className="py-10 bg-[#f8faff]">
        <div className="max-w-7xl mx-auto px-6 md:px-8">

          {/* ANXIETY TYPE filter row */}
          <div className="mb-4">
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-medium mb-2.5">Shop by anxiety type</p>
            <div className="flex flex-wrap gap-2">
              {ANXIETY_TYPES.map(at => (
                <button
                  key={at.id}
                  onClick={() => setAnxiety(at.id)}
                  className={`text-xs font-medium px-4 py-2 rounded-full border transition-all duration-200 ${
                    anxiety === at.id
                      ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                      : 'bg-white text-slate-500 border-sky-200 hover:border-sky-400 hover:text-slate-900'
                  }`}
                >
                  {at.label}
                </button>
              ))}
            </div>
          </div>

          {/* PRODUCT TYPE filter row */}
          <div className="mb-6">
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-medium mb-2.5">Shop by product type</p>
            <div className="flex flex-wrap gap-2">
              {PRODUCT_TYPES.map(pt => (
                <button
                  key={pt.id}
                  onClick={() => setCategory(pt.id)}
                  className={`text-xs font-medium px-4 py-2 rounded-full border transition-all duration-200 ${
                    category === pt.id
                      ? 'bg-slate-800 text-white border-slate-800 shadow-sm'
                      : 'bg-white text-slate-500 border-sky-200 hover:border-slate-400 hover:text-slate-900'
                  }`}
                >
                  {pt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Search + Sort row */}
          <div className="flex flex-col sm:flex-row gap-3 mb-5">
            <div className="flex-1 relative">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-sky-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search products…"
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-sky-200 bg-white text-sm text-slate-700 placeholder-slate-300 focus:outline-none focus:border-sky-400 transition-colors"
              />
            </div>
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="px-5 py-2.5 rounded-full border border-sky-200 bg-white text-sm text-slate-600 focus:outline-none focus:border-sky-400 transition-colors appearance-none cursor-pointer"
            >
              {SORT_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          {/* Result count + clear */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-slate-400">
              Showing <strong className="text-slate-700">{filtered.length}</strong> product{filtered.length !== 1 ? 's' : ''}
              {anxiety !== 'all' ? ` · ${ANXIETY_TYPES.find(a => a.id === anxiety)?.label}` : ''}
              {category !== 'all' ? ` · ${PRODUCT_TYPES.find(c => c.id === category)?.label}` : ''}
              {search ? ` matching "${search}"` : ''}
            </p>
            {hasFilters && (
              <button
                onClick={clearAll}
                className="text-xs text-slate-400 hover:text-sky-600 transition-colors flex items-center gap-1"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Clear filters
              </button>
            )}
          </div>

          {/* Product grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpenModal={setSelected}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-12 h-px bg-sky-200 mx-auto mb-6" />
              <h3 className="text-base font-semibold text-slate-700 mb-2">No products found</h3>
              <p className="text-sm text-slate-400 mb-6">Try a different filter or browse all categories</p>
              <button
                onClick={clearAll}
                className="btn-primary text-sm"
              >
                Browse All Products
              </button>
            </div>
          )}

          {/* Vet disclaimer */}
          <div className="mt-16 border border-sky-100 rounded-2xl p-6 max-w-3xl mx-auto text-center bg-white">
            <p className="text-xs text-slate-400 leading-relaxed">
              These products support calm behaviour and comfort and are not a substitute for veterinary advice.
              For persistent or severe anxiety, please consult your vet or a qualified animal behaviourist.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
