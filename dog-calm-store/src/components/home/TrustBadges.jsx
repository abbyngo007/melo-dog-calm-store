const badges = [
  {
    title: 'Australian Owned',
    desc: 'Proudly Australian owned and operated, serving dog owners nationwide since 2023.',
    icon: (
      <svg className="w-5 h-5 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 21l1.9-5.7a8.5 8.5 0 113.8 3.8L3 21" />
      </svg>
    ),
  },
  {
    title: 'Vet Recommended',
    desc: 'Every product in our range reviewed by registered Australian veterinary professionals.',
    icon: (
      <svg className="w-5 h-5 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: 'Fast AU Shipping',
    desc: 'Free tracked delivery on orders over $99 AUD. Same-day dispatch on orders before 1pm.',
    icon: (
      <svg className="w-5 h-5 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
      </svg>
    ),
  },
  {
    title: 'Secure Checkout',
    desc: 'SSL-encrypted checkout with Apple Pay, Visa, Mastercard and PayPal accepted.',
    icon: (
      <svg className="w-5 h-5 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
  },
]

export default function TrustBadges() {
  return (
    <section className="py-14 bg-white border-y border-sky-100">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {badges.map(({ title, desc, icon }) => (
            <div key={title} className="flex flex-col items-start gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center flex-shrink-0">
                {icon}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-1">{title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed hidden md:block">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
