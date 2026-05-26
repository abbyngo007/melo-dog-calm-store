import { Link } from 'react-router-dom'

const cats = [
  {
    title: 'Pressure Therapy',
    desc: 'Thundershirt anxiety jackets that calm through gentle, constant pressure.',
    count: 1,
    icon: (
      <svg className="w-4 h-4 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    title: 'Comfort Toys',
    desc: 'KONG plush companions that help anxious dogs feel secure and settled.',
    count: 3,
    icon: (
      <svg className="w-4 h-4 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Lick Toys',
    desc: 'KONG enrichment toys that redirect anxious energy into calm, focused licking.',
    count: 2,
    icon: (
      <svg className="w-4 h-4 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    title: 'Natural Treats',
    desc: 'Vet-reviewed calming chews and balms with natural herbal ingredients.',
    count: 9,
    icon: (
      <svg className="w-4 h-4 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
      </svg>
    ),
  },
  {
    title: 'Pheromone Therapy',
    desc: 'ADAPTIL diffusers and collars releasing clinically proven calming pheromones.',
    count: 6,
    icon: (
      <svg className="w-4 h-4 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
      </svg>
    ),
  },
  {
    title: 'Aromatherapy',
    desc: 'ThunderEssence and Pet Relax botanical calming sprays and diffusers.',
    count: 8,
    icon: (
      <svg className="w-4 h-4 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    ),
  },
]

export default function ProductCategories() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-px bg-sky-400" />
            <span className="text-xs font-medium text-sky-600 tracking-widest uppercase">Explore</span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-slate-900 leading-tight"
              style={{ letterSpacing: '-0.5px' }}>
            Shop by category
          </h2>
          <p className="text-sm text-slate-400 mt-3 max-w-lg leading-relaxed">
            Six distinct calming approaches, each targeting a different aspect of canine anxiety.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {cats.map(({ title, desc, count, icon }) => (
            <Link
              key={title}
              to="/shop"
              className="group border border-sky-100 hover:border-sky-300 rounded-2xl p-5 md:p-6 transition-all duration-200 hover:shadow-card bg-white hover:-translate-y-0.5"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-9 h-9 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center">
                  {icon}
                </div>
                <span className="text-xs text-sky-400 font-medium">{count} product{count !== 1 ? 's' : ''}</span>
              </div>
              <h3 className="text-sm font-semibold text-slate-900 mb-1">{title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
              <div className="mt-3 flex items-center gap-1 text-xs text-sky-400 group-hover:text-sky-600 font-medium transition-colors">
                <span>Browse</span>
                <svg className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
