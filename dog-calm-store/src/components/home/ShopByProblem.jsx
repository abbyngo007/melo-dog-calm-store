import { Link } from 'react-router-dom'

const problems = [
  {
    title: 'Separation Anxiety',
    desc: "For dogs who struggle, bark, or become destructive when left home alone.",
    photo: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=280&fit=crop&q=80',
    tag: 'Most common',
  },
  {
    title: 'Storm & Noise Anxiety',
    desc: 'Fast-acting calm for fireworks, thunderstorms and sudden loud events.',
    photo: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&h=280&fit=crop&q=80',
    tag: null,
  },
  {
    title: 'Travel Stress',
    desc: 'Help your dog settle on car trips, holidays, ferries and new environments.',
    photo: 'https://images.unsplash.com/photo-1560807707-8cc77767d783?w=400&h=280&fit=crop&q=80',
    tag: null,
  },
  {
    title: 'Everyday Calm',
    desc: 'Daily rituals that lower baseline anxiety and help your dog feel settled.',
    photo: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=280&fit=crop&q=80',
    tag: null,
  },
]

export default function ShopByProblem() {
  return (
    <section className="py-24 bg-[#f8faff]">
      <div className="max-w-7xl mx-auto px-6 md:px-8">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-px bg-sky-400" />
              <span className="text-xs font-medium text-sky-600 tracking-widest uppercase">Find What Your Dog Needs</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-slate-900 leading-tight max-w-lg"
                style={{ letterSpacing: '-0.5px' }}>
              Shop by anxiety type
            </h2>
            <p className="text-sm text-slate-400 mt-3 max-w-md leading-relaxed">
              Every anxious dog is different. Start with your dog's biggest stress trigger.
            </p>
          </div>
          <Link to="/shop" className="hidden md:inline-flex btn-secondary text-sm px-6 py-3 whitespace-nowrap">
            Browse all products
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {problems.map(({ title, desc, photo, tag }) => (
            <Link
              key={title}
              to="/shop"
              className="group relative bg-white border border-sky-100 rounded-2xl overflow-hidden hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300"
            >
              {/* Photo */}
              <div className="h-40 bg-sky-50 overflow-hidden relative">
                <img
                  src={photo}
                  alt={title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent" />
                {tag && (
                  <span className="absolute top-3 left-3 bg-sky-600 text-white text-[10px] font-semibold px-2.5 py-1 rounded-full">
                    {tag}
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-sm font-semibold text-slate-900 mb-1.5">{title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
                <div className="mt-4 flex items-center gap-1.5 text-xs text-sky-500 font-medium group-hover:text-sky-700 transition-colors">
                  <span>Shop now</span>
                  <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-8 md:hidden">
          <Link to="/shop" className="btn-secondary text-sm px-6 py-3">Browse all products</Link>
        </div>
      </div>
    </section>
  )
}
