import { useState } from 'react'

export default function EmailSignup() {
  const [email,     setEmail]     = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = e => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <section className="py-24 bg-sky-600 relative overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.07) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.05) 0%, transparent 40%)'
      }} />

      <div className="relative max-w-2xl mx-auto px-6 md:px-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-5">
          <div className="w-6 h-px bg-sky-300" />
          <span className="text-xs font-medium text-sky-200 tracking-widest uppercase">Stay in the loop</span>
          <div className="w-6 h-px bg-sky-300" />
        </div>
        <h2 className="font-serif text-3xl md:text-4xl text-white mb-4 leading-tight"
            style={{ letterSpacing: '-0.5px' }}>
          Calm dogs, happy owners.
        </h2>
        <p className="text-sm text-sky-200 mb-8 leading-relaxed">
          Get calming tips, new arrivals and exclusive discounts delivered to your inbox.
          Join 3,000+ Australian dog owners.
        </p>

        {submitted ? (
          <div className="bg-white/10 border border-white/20 rounded-2xl px-8 py-8 inline-block backdrop-blur-sm">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-3">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-base font-semibold text-white mb-1">You're in.</p>
            <p className="text-sm text-sky-200">We'll be in touch with calming tips and offers.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="flex-1 px-5 py-3.5 rounded-full border border-white/20 bg-white/10 text-white placeholder-sky-300 text-sm focus:outline-none focus:bg-white/20 transition-colors backdrop-blur-sm"
            />
            <button type="submit" className="px-8 py-3.5 bg-white hover:bg-sky-50 text-sky-700 text-sm font-semibold rounded-full transition-colors whitespace-nowrap shadow-sm">
              Subscribe
            </button>
          </form>
        )}

        <p className="text-xs text-sky-300/70 mt-4">No spam. Unsubscribe anytime.</p>
      </div>
    </section>
  )
}
