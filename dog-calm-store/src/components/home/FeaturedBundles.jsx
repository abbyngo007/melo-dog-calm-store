import { Link } from 'react-router-dom'
import { bundles } from '../../data/bundles'
import { fmtShort } from '../../utils/currency'

const BUNDLE_PHOTOS = {
  b1: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=360&fit=crop&q=80',
  b2: 'https://images.unsplash.com/photo-1560807707-8cc77767d783?w=600&h=360&fit=crop&q=80',
  b3: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&h=360&fit=crop&q=80',
  b4: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&h=360&fit=crop&q=80',
  b5: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&h=360&fit=crop&q=80',
}

export default function FeaturedBundles() {
  const featured = bundles.slice(0, 3)

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-px bg-sky-400" />
              <span className="text-xs font-medium text-sky-600 tracking-widest uppercase">Curated Combinations</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-slate-900 leading-tight"
                style={{ letterSpacing: '-0.5px' }}>
              Calming bundles
            </h2>
            <p className="text-sm text-slate-400 mt-3 max-w-md leading-relaxed">
              Expert-curated kits that combine multiple calming methods for better results and better value.
            </p>
          </div>
          <Link to="/bundles" className="hidden md:inline-flex btn-secondary text-sm px-6 py-3 whitespace-nowrap">
            View all bundles
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {featured.map(bundle => {
            const photo = BUNDLE_PHOTOS[bundle.id]
            return (
              <div
                key={bundle.id}
                className="group bg-white rounded-3xl border border-sky-100 overflow-hidden hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300"
              >
                {/* Photo */}
                <div className="h-44 bg-sky-50 overflow-hidden relative">
                  {photo ? (
                    <img
                      src={photo}
                      alt={bundle.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-8 h-px bg-sky-200" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-white/30 to-transparent" />
                  {bundle.badge && (
                    <span className={`absolute top-3 left-3 text-xs font-semibold px-3 py-1.5 rounded-full ${bundle.badgeClass}`}>
                      {bundle.badge}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-sm font-semibold text-slate-900 leading-snug mb-1">{bundle.name}</h3>
                  <p className="text-xs text-slate-400 mb-4">{bundle.tagline}</p>

                  <ul className="space-y-1.5 mb-5">
                    {bundle.includes.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-slate-500">
                        <svg className="w-3 h-3 text-sky-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between pt-4 border-t border-sky-100">
                    <div>
                      <p className="text-base font-semibold text-slate-900">{fmtShort(bundle.price)} <span className="text-xs font-normal text-slate-400">AUD</span></p>
                      <p className="text-xs text-sky-600 font-medium">Save {fmtShort(bundle.savings)}</p>
                    </div>
                    <Link to="/bundles" className="btn-primary text-xs px-4 py-2">
                      View Bundle
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="text-center mt-8 md:hidden">
          <Link to="/bundles" className="btn-secondary text-sm px-6 py-3">View all bundles</Link>
        </div>
      </div>
    </section>
  )
}
