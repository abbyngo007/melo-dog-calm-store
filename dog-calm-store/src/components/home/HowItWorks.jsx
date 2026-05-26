const steps = [
  {
    number: '01',
    title: 'Choose your approach',
    desc: "Browse by your dog's anxiety trigger, or explore our curated bundles for targeted multi-method calm.",
  },
  {
    number: '02',
    title: 'Combine methods for best results',
    desc: 'The most effective calming uses multiple approaches together — like pressure, pheromones and supplements.',
  },
  {
    number: '03',
    title: 'Build a lasting calm routine',
    desc: "Daily supplementation alongside situational products creates lasting change in your dog's baseline anxiety.",
  },
]

export default function HowItWorks() {
  return (
    <section className="py-24 bg-[#f8faff]">
      <div className="max-w-7xl mx-auto px-6 md:px-8">

        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-px bg-sky-400" />
            <span className="text-xs font-medium text-sky-600 tracking-widest uppercase">The Method</span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-slate-900 leading-tight max-w-lg"
              style={{ letterSpacing: '-0.5px' }}>
            How to calm an anxious dog
          </h2>
          <p className="text-sm text-slate-400 mt-3 max-w-lg leading-relaxed">
            A science-backed approach to lasting calm — not quick fixes.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 mb-16">
          {steps.map(({ number, title, desc }) => (
            <div key={number} className="relative">
              <p className="font-serif text-6xl text-sky-100 mb-5 leading-none select-none">{number}</p>
              <h3 className="text-base font-semibold text-slate-900 mb-2">{title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl border border-sky-100 p-8 md:p-12 shadow-card">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-px bg-sky-400" />
                <span className="text-xs font-medium text-sky-600 tracking-widest uppercase">Our Philosophy</span>
              </div>
              <h3 className="font-serif text-2xl md:text-3xl text-slate-900 mb-4 leading-tight"
                  style={{ letterSpacing: '-0.5px' }}>
                Calm is built, not given.
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                We only stock products that combine real science with practical, everyday usability.
                Every product in our range has been reviewed by registered Australian veterinary professionals.
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                These products support calm behaviour and comfort but are not a substitute for veterinary advice.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { stat: '80%+',    label: 'of dogs respond to Thundershirt' },
                { stat: '30 days', label: 'ADAPTIL diffuser continuous coverage' },
                { stat: '30',      label: 'vet-reviewed products in our range' },
                { stat: '$99+',    label: 'free tracked shipping across Australia' },
              ].map(({ stat, label }) => (
                <div key={label} className="bg-sky-50 border border-sky-100 rounded-2xl p-5">
                  <p className="font-serif text-2xl text-sky-600 mb-1">{stat}</p>
                  <p className="text-xs text-slate-400 leading-snug">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
