import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  const [email, setEmail]       = useState('')
  const [subDone, setSubDone]   = useState(false)

  return (
    <footer className="bg-sky-900 text-sky-300">
      <div className="max-w-7xl mx-auto px-8 pt-16 pb-10">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-14">

          {/* Brand */}
          <div className="md:col-span-1">
            <p className="font-serif text-2xl text-white mb-3 leading-none">
              Melo<sup className="text-xs align-super ml-0.5 font-sans">®</sup>
            </p>
            <p className="text-sm leading-relaxed mb-5 text-sky-400/80 max-w-[200px]">
              Premium calming essentials for dogs. Australian owned and operated since 2023.
            </p>
            <div className="flex gap-2.5">
              {[
                { label: 'F', name: 'Facebook' },
                { label: 'I', name: 'Instagram' },
                { label: 'T', name: 'TikTok' },
              ].map(s => (
                <a key={s.label} href="#" aria-label={s.name}
                   className="w-8 h-8 rounded-full bg-sky-800 hover:bg-sky-700 flex items-center justify-center transition-colors border border-sky-700">
                  <span className="text-xs font-semibold text-sky-400">{s.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-widest mb-5">Shop</h4>
            <ul className="space-y-3 text-sm">
              {[
                ['All Products',       '/shop'],
                ['Calming Bundles',    '/bundles'],
                ['Pressure Therapy',   '/shop'],
                ['Pheromone Therapy',  '/shop'],
                ['Natural Treats',     '/shop'],
                ['Aromatherapy',       '/shop'],
              ].map(([label, to]) => (
                <li key={label}>
                  <Link to={to} className="text-sky-400/80 hover:text-white transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-widest mb-5">Help</h4>
            <ul className="space-y-3 text-sm">
              {[
                ['FAQ',             '/faq'],
                ['Contact Us',      '/contact'],
                ['About Melo®',     '/about'],
                ['Shipping Info',   '/faq'],
                ['Returns Policy',  '/faq'],
              ].map(([label, to]) => (
                <li key={label}>
                  <Link to={to} className="text-sky-400/80 hover:text-white transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-widest mb-5">Stay in the loop</h4>
            <p className="text-sm mb-4 text-sky-400/80 leading-relaxed">
              Calming tips, new arrivals and exclusive discounts.
            </p>
            {subDone ? (
              <div className="bg-sky-800/60 border border-sky-700 rounded-xl px-4 py-3">
                <p className="text-sm text-sky-300 font-medium">You're subscribed.</p>
                <p className="text-xs text-sky-500 mt-0.5">We'll be in touch soon.</p>
              </div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); if (email) setSubDone(true) }} className="flex flex-col gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-full bg-sky-800 border border-sky-700 text-white placeholder-sky-500/70 text-sm focus:outline-none focus:border-sky-500 transition-colors"
                />
                <button type="submit"
                        className="w-full py-3 bg-white hover:bg-sky-50 text-sky-800 text-sm font-semibold rounded-full transition-colors">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="border-t border-sky-800 pt-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-sky-500/70">
            <p>© 2026 Melo®. All rights reserved. Australian owned &amp; operated.</p>
            <p className="max-w-sm text-center md:text-right leading-relaxed">
              Products support calm behaviour and are not a substitute for veterinary advice.
            </p>
            <div className="flex gap-5">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
