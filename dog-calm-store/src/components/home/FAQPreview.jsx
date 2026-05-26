import { useState } from 'react'
import { Link } from 'react-router-dom'

const faqs = [
  {
    q: 'Are these products safe for all dogs?',
    a: 'Yes. All products we stock are drug-free, non-sedating, and safe alongside normal vet care. Always consult your vet for puppies under 8 weeks, pregnant or nursing dogs, or dogs on medication.',
  },
  {
    q: 'Can I use multiple calming products together?',
    a: 'Absolutely — our bundles are specifically designed for safe combination. Pressure therapy, pheromones and natural supplements used together are often more effective than any single method alone.',
  },
  {
    q: 'How long before I see results?',
    a: 'It varies by product. Thundershirts and aromatherapy sprays work immediately. ADAPTIL pheromones typically take 7–14 days for full effect. Natural supplements 2–4 weeks for consistent results.',
  },
  {
    q: 'Do you ship across Australia?',
    a: 'Yes. We ship to all Australian states and territories. Orders over $99 AUD receive free tracked delivery. Standard flat rate shipping is $9.95 AUD for orders below $99.',
  },
]

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-sky-100 last:border-0">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between py-5 text-left"
      >
        <span className="text-sm font-semibold text-slate-900 pr-4">{q}</span>
        <svg
          className={`w-4 h-4 text-sky-400 flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-45' : ''}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </button>
      {open && (
        <p className="text-sm text-slate-400 leading-relaxed pb-5">{a}</p>
      )}
    </div>
  )
}

export default function FAQPreview() {
  return (
    <section className="py-24 bg-white border-t border-sky-100">
      <div className="max-w-3xl mx-auto px-6 md:px-8">
        <div className="mb-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-6 h-px bg-sky-400" />
            <span className="text-xs font-medium text-sky-600 tracking-widest uppercase">Common Questions</span>
            <div className="w-6 h-px bg-sky-400" />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-slate-900 leading-tight"
              style={{ letterSpacing: '-0.5px' }}>
            Frequently asked
          </h2>
        </div>

        <div className="bg-[#f8faff] rounded-2xl border border-sky-100 px-6">
          {faqs.map(faq => (
            <FAQItem key={faq.q} {...faq} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link to="/faq" className="btn-secondary text-sm px-6 py-3">
            View all FAQs
          </Link>
        </div>
      </div>
    </section>
  )
}
