import { useState } from 'react'
import { Link } from 'react-router-dom'

const faqSections = [
  {
    section: 'Products & Safety',
    items: [
      {
        q: 'Are these products safe for all dogs?',
        a: "Yes. All products we stock are drug-free, non-sedating, and safe for use alongside normal vet care. We always recommend consulting your vet for dogs with existing health conditions, puppies under 8 weeks, pregnant or nursing dogs, or dogs currently on medication.",
      },
      {
        q: 'Can I use multiple calming products together?',
        a: "Absolutely — our bundles are specifically designed to combine complementary approaches safely. Using pressure therapy (ThunderShirt), pheromones (ADAPTIL), and natural supplements together is not only safe but often more effective than any single method alone.",
      },
      {
        q: 'Are the natural treats and toppers safe for long-term daily use?',
        a: "Yes. Our natural treat range is formulated for daily use. The ingredients — including L-theanine, chamomile, and hemp seed — are well-studied and considered safe for ongoing supplementation.",
      },
      {
        q: 'Are your products suitable for puppies?',
        a: "It depends on the product. The ADAPTIL Calm Diffuser is safe and recommended for puppies. The ThunderShirt is available in puppy sizes. Always check individual product guidelines for age recommendations.",
      },
    ],
  },
  {
    section: 'Results & Effectiveness',
    items: [
      {
        q: 'How quickly will I see results?',
        a: "Pressure wraps (ThunderShirt) and aromatherapy sprays work within minutes. ADAPTIL pheromone products typically take 1–2 weeks for full effect. Natural calming treats and toppers may take 2–4 weeks of daily use.",
      },
      {
        q: "What if the products don't work for my dog?",
        a: "Every dog is different. If you're not seeing results, contact our team — we can often suggest adjustments or complementary products. If you're genuinely not satisfied, our 30-day returns policy covers unused products with no questions asked.",
      },
      {
        q: 'Do these products replace training or behaviour therapy?',
        a: "No — and we'd never claim they do. Calming products work best alongside consistent training and (where needed) professional behaviour support. For persistent issues, we always encourage working with a qualified behaviourist.",
      },
    ],
  },
  {
    section: 'Orders & Delivery',
    items: [
      {
        q: 'How fast is delivery?',
        a: "We dispatch all orders the same day for orders placed before 2pm AEST Monday–Friday. Standard delivery across Australia takes 2–5 business days. Express options are available at checkout.",
      },
      {
        q: 'Is delivery free?',
        a: "Yes — we offer free tracked delivery on all Australian orders over $99 AUD. Orders under $99 AUD have a flat rate of $9.95 AUD.",
      },
      {
        q: 'What is your returns policy?',
        a: "We offer a 30-day returns policy on all unused products in their original packaging. Contact us at hello@melopet.com.au and we'll sort a return. We cannot accept returns on opened treat or supplement products for hygiene reasons.",
      },
    ],
  },
  {
    section: 'Specific Anxiety Situations',
    items: [
      {
        q: 'What is the best product for separation anxiety?',
        a: "Our Separation Anxiety Support Kit (ThunderShirt + ADAPTIL Diffuser + KONG Lick Spinz) is our most popular bundle. The diffuser creates a continuously calming home environment, the ThunderShirt helps when leaving, and the KONG redirects anxious energy.",
      },
      {
        q: 'What do you recommend for fireworks and thunderstorms?',
        a: "Our Storm & Fireworks Calm Kit combines the ThunderShirt (immediate pressure calm), ADAPTIL Transport Spray (fast-acting pheromone support), and ThunderEssence Calm Spray (instant aromatherapy). We recommend setting up ahead of fireworks season.",
      },
      {
        q: 'My puppy cries all night. What can help?',
        a: "We recommend the New Puppy Calm Starter Pack — the KONG Comfort Pup gives puppies a comfort object, the ADAPTIL diffuser replicates the feeling of being with their mother, and the calming treats support calm settling before bedtime.",
      },
    ],
  },
]

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-sky-100 last:border-0">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-start justify-between py-5 text-left"
      >
        <span className="text-sm font-medium text-slate-900 pr-4 leading-snug">{q}</span>
        <svg
          className={`w-4 h-4 text-sky-300 flex-shrink-0 mt-0.5 transition-transform duration-200 ${open ? 'rotate-45' : ''}`}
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

export default function FAQ() {
  return (
    <>
      <section className="py-16 border-b border-sky-100 bg-white">
        <div className="max-w-3xl mx-auto px-8">
          <p className="label-xs mb-3">Questions & Answers</p>
          <h1 className="font-serif text-4xl md:text-5xl text-slate-900 leading-tight mb-2">Frequently asked questions</h1>
          <p className="text-base text-slate-400 leading-relaxed">Everything you need to know about our calming products.</p>
        </div>
      </section>

      <section className="py-12 pb-24 bg-white">
        <div className="max-w-3xl mx-auto px-8">
          {faqSections.map(({ section, items }) => (
            <div key={section} className="mb-12">
              <p className="label-xs mb-4">{section}</p>
              <div className="bg-white border border-sky-100 rounded-2xl px-6">
                {items.map(item => <FAQItem key={item.q} {...item} />)}
              </div>
            </div>
          ))}

          <div className="border border-sky-100 rounded-2xl p-8 text-center bg-sky-50">
            <div className="w-8 h-px bg-sky-300 mx-auto mb-4" />
            <h3 className="text-base font-medium text-slate-900 mb-2">Still have questions?</h3>
            <p className="text-sm text-slate-400 mb-5">Our team are available to help 7 days a week.</p>
            <Link to="/contact" className="btn-primary text-sm px-8">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  )
}
