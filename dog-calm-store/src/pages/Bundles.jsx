import { Link } from 'react-router-dom'
import { bundles } from '../data/bundles'
import BundleCard from '../components/bundle/BundleCard'

const BUNDLE_GUIDE = [
  { title: 'My dog panics when I leave',             rec: 'Separation Anxiety Support Kit' },
  { title: 'I just got a new puppy',                 rec: 'New Puppy Calm Starter Kit' },
  { title: 'My dog is anxious at home all day',      rec: 'Calm Home Essentials Bundle' },
  { title: 'My dog needs daily calm support',        rec: 'Gentle Everyday Calm Bundle' },
  { title: 'I want the most comprehensive support',  rec: 'Complete Comfort Bundle' },
]

const BUNDLE_FAQ = [
  {
    q: 'Can I mix and match products?',
    a: "Yes — our bundles are curated starting points, but you can browse individual products in the shop and build your own approach. Bundles save you 12–15% compared to buying separately.",
  },
  {
    q: 'How quickly do these products work?',
    a: 'Pressure wraps and aromatherapy sprays work within minutes of application. Pheromone diffusers and collars typically take 1–2 weeks to show full effect. Calming supplements may take 2–4 weeks for optimal benefit.',
  },
  {
    q: 'Are these products safe to use together?',
    a: 'Yes — all products in each bundle are designed to complement each other. Combining multiple calming approaches is supported by current pet behaviour science.',
  },
  {
    q: 'Do I need to consult a vet before using these?',
    a: 'For mild to moderate anxiety, these products are safe to use independently. For severe anxiety, persistent distress or if your dog has health conditions, we always recommend a vet consultation alongside any calming support.',
  },
]

export default function Bundles() {
  return (
    <>
      {/* Page hero */}
      <section className="py-16 border-b border-sky-100 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-px bg-sky-400" />
            <span className="text-xs font-medium text-sky-600 tracking-widest uppercase">Save up to 15%</span>
          </div>
          <h1 className="font-serif text-4xl md:text-5xl text-slate-900 leading-tight mb-4 max-w-2xl"
              style={{ letterSpacing: '-0.5px' }}>
            Curated calming kits for every situation.
          </h1>
          <p className="text-sm text-slate-400 max-w-xl leading-relaxed">
            Each bundle combines the most effective calming approaches for a specific anxiety situation.
            Better results than a single product — and better value than buying separately.
          </p>
        </div>
      </section>

      {/* "Not sure which?" guide */}
      <section className="py-14 bg-[#f8faff] border-b border-sky-100">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-px bg-sky-400" />
            <span className="text-xs font-medium text-sky-600 tracking-widest uppercase">Find Your Bundle</span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl text-slate-900 mb-8 leading-tight"
              style={{ letterSpacing: '-0.5px' }}>
            Not sure which kit to choose?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BUNDLE_GUIDE.map(({ title, rec }) => (
              <div key={title} className="bg-white border border-sky-100 rounded-2xl p-5 hover:shadow-card hover:border-sky-200 transition-all duration-200 hover:-translate-y-0.5">
                <div className="w-5 h-px bg-sky-300 mb-3" />
                <p className="text-sm font-semibold text-slate-900 mb-1 leading-snug">{title}</p>
                <p className="text-xs text-sky-500 font-medium">— {rec}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bundles grid */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-6 h-px bg-sky-400" />
            <span className="text-xs font-medium text-sky-600 tracking-widest uppercase">All Bundles</span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl text-slate-900 mb-10 leading-tight"
              style={{ letterSpacing: '-0.5px' }}>
            5 calming kits, every situation covered.
          </h2>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {bundles.map(bundle => (
              <BundleCard key={bundle.id} bundle={bundle} />
            ))}
          </div>
        </div>
      </section>

      {/* Why combine methods */}
      <section className="py-14 bg-[#f8faff] border-t border-b border-sky-100">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-px bg-sky-400" />
                <span className="text-xs font-medium text-sky-600 tracking-widest uppercase">Our Philosophy</span>
              </div>
              <h2 className="font-serif text-2xl md:text-3xl text-slate-900 mb-4 leading-tight"
                  style={{ letterSpacing: '-0.5px' }}>
                Why combine calming methods?
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                The most effective calming approaches use multiple methods together — just as humans use a
                combination of exercise, mindfulness and nutrition for stress management. Our bundles are
                designed by pet behaviour advisors to give your dog support from every angle.
              </p>
              <p className="text-sm text-slate-400 leading-relaxed">
                Research shows that combining pressure therapy with pheromones, enrichment and calming
                supplements produces significantly better outcomes than any single approach alone.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { stat: 'Up to 15%', label: 'savings vs. buying separately' },
                { stat: '5 kits',    label: 'each matched to a specific trigger' },
                { stat: '2,000+',    label: 'dogs supported across Australia' },
              ].map(({ stat, label }) => (
                <div key={label} className="bg-white border border-sky-100 rounded-2xl p-5">
                  <p className="font-serif text-2xl text-sky-600 mb-1">{stat}</p>
                  <p className="text-xs text-slate-400 leading-relaxed">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The science */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-6 h-px bg-sky-400" />
            <span className="text-xs font-medium text-sky-600 tracking-widest uppercase">How It Works</span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl text-slate-900 mb-10 leading-tight"
              style={{ letterSpacing: '-0.5px' }}>
            The science behind each approach.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Pressure Therapy',
                desc: 'Constant gentle pressure on the torso activates the parasympathetic nervous system, creating a calming effect — similar to swaddling in infants.',
              },
              {
                title: 'Pheromone Therapy',
                desc: "Dog-appeasing pheromones (DAP) mimic the natural pheromone mother dogs produce. These signal safety and security to the dog's brain.",
              },
              {
                title: 'Lick & Enrichment',
                desc: 'Repetitive licking and problem-solving toys release serotonin and redirect anxious energy into calm, focused engagement.',
              },
              {
                title: 'Calming Supplements',
                desc: "Natural ingredients like L-Theanine and chamomile support the brain's natural calming response without sedation.",
              },
            ].map(({ title, desc }) => (
              <div key={title} className="border border-sky-100 rounded-2xl p-6 bg-white hover:shadow-card hover:border-sky-200 transition-all duration-200">
                <div className="w-6 h-px bg-sky-300 mb-4" />
                <h3 className="text-sm font-semibold text-slate-900 mb-2">{title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bundle FAQ */}
      <section className="py-14 bg-[#f8faff] border-t border-sky-100">
        <div className="max-w-3xl mx-auto px-6 md:px-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-6 h-px bg-sky-400" />
            <span className="text-xs font-medium text-sky-600 tracking-widest uppercase">Bundle Questions</span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl text-slate-900 mb-8 leading-tight"
              style={{ letterSpacing: '-0.5px' }}>
            Frequently asked questions.
          </h2>
          <div className="space-y-4">
            {BUNDLE_FAQ.map(({ q, a }) => (
              <div key={q} className="bg-white border border-sky-100 rounded-2xl p-6 hover:border-sky-200 transition-colors">
                <h3 className="text-sm font-semibold text-slate-900 mb-2">{q}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust + CTA */}
      <section className="py-14 bg-white border-t border-sky-100">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              {[
                'Australian owned & operated',
                'Free shipping on orders $99+ AUD',
                '30-day returns policy',
                'Vet-reviewed product range',
              ].map(text => (
                <div key={text} className="flex items-center gap-2 bg-sky-50 border border-sky-100 rounded-full px-4 py-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                  <span className="text-xs text-slate-500">{text}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-3 shrink-0">
              <Link to="/shop" className="btn-secondary text-sm px-6 py-3">Browse Products</Link>
              <Link to="/faq"  className="btn-primary  text-sm px-6 py-3">View FAQ</Link>
            </div>
          </div>

          <div className="mt-10 border border-sky-100 bg-sky-50 rounded-2xl p-5 text-center max-w-3xl mx-auto">
            <p className="text-xs text-slate-400 leading-relaxed">
              These products support calm behaviour and comfort but are not a substitute for veterinary advice.
              For persistent or severe anxiety, please consult your vet or a qualified animal behaviourist.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
