const reviews = [
  {
    name: 'Sarah M.',
    location: 'Sydney, NSW',
    dog: 'Border Collie, 3 years',
    rating: 5,
    text: "The Thundershirt changed everything for our fireworks nights. Within the first use, Finn went from trembling to settling down in his bed. Can't believe it took us this long to try it.",
    product: 'Separation Anxiety Support Kit',
    initial: 'SM',
  },
  {
    name: 'James T.',
    location: 'Melbourne, VIC',
    dog: 'Rescue Staffy, 5 years',
    rating: 5,
    text: "Koda has been on the Thunder Wunder chews for six weeks now. His reactivity on walks has noticeably reduced. Combined with the ADAPTIL diffuser at home — genuinely impressed.",
    product: 'Calm Home Essentials Bundle',
    initial: 'JT',
  },
  {
    name: 'Emma R.',
    location: 'Brisbane, QLD',
    dog: 'Labrador puppy, 4 months',
    rating: 5,
    text: "Got the puppy starter pack when we brought Biscuit home. The ADAPTIL diffuser and the KONG comfort toy made the first weeks so much calmer than I expected. Highly recommend.",
    product: 'New Puppy Calm Starter Kit',
    initial: 'ER',
  },
  {
    name: 'Lauren K.',
    location: 'Perth, WA',
    dog: 'Kelpie, 7 years',
    rating: 5,
    text: "Rosie has always been terrified of storms. We've tried everything over the years. The Thundershirt combined with the ADAPTIL diffuser is genuinely the first thing that has made a real difference.",
    product: 'Complete Comfort Bundle',
    initial: 'LK',
  },
  {
    name: 'Tom H.',
    location: 'Adelaide, SA',
    dog: 'Golden Retriever, 2 years',
    rating: 5,
    text: "Scout would destroy the house every time we left. After 3 weeks with the ADAPTIL collar and calming treats, we came home to a calm dog sleeping on his bed. Life-changing honestly.",
    product: 'Separation Anxiety Support Kit',
    initial: 'TH',
  },
  {
    name: 'Priya N.',
    location: 'Canberra, ACT',
    dog: 'Miniature Schnauzer, 4 years',
    rating: 5,
    text: "The lick toy has been incredible. Mochi would pace and whine whenever we had guests. Now she goes straight to her lick mat — totally focused and calm. Such a simple fix.",
    product: 'Gentle Everyday Calm Bundle',
    initial: 'PN',
  },
]

function Stars({ n }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={`w-3.5 h-3.5 ${i < n ? 'text-amber-400' : 'text-sky-100'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-px bg-sky-400" />
              <span className="text-xs font-medium text-sky-600 tracking-widest uppercase">Customer Stories</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-slate-900 leading-tight"
                style={{ letterSpacing: '-0.5px' }}>
              Dogs who found their calm
            </h2>
          </div>
          <div className="inline-flex items-center gap-3 border border-sky-100 bg-sky-50 rounded-full px-5 py-2.5 shrink-0">
            <Stars n={5} />
            <span className="text-xs text-slate-500 font-medium">4.8 avg · 2,000+ happy dogs</span>
          </div>
        </div>

        {/* Reviews grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map(({ name, location, dog, rating, text, product, initial }) => (
            <div key={name} className="bg-[#f8faff] border border-sky-100 rounded-2xl p-6 flex flex-col hover:shadow-card hover:border-sky-200 transition-all duration-200">
              <Stars n={rating} />
              <p className="text-sm text-slate-600 leading-relaxed mt-4 mb-5 flex-1">
                &ldquo;{text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-sky-100">
                <div className="w-9 h-9 rounded-full bg-sky-100 border border-sky-200 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-semibold text-sky-600">{initial}</span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-900">{name}</p>
                  <p className="text-[11px] text-slate-400">{location} · {dog}</p>
                </div>
                <div className="ml-auto">
                  <span className="text-[10px] bg-sky-50 border border-sky-100 text-sky-600 px-2 py-1 rounded-full font-medium whitespace-nowrap">
                    {product}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
