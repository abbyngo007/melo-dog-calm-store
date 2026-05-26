import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../../context/CartContext'

const VIDEO_SRC = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4'
const HERO_PHOTO = 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=1600&h=900&fit=crop&q=85'
const FADE_DUR = 0.5

const NAV = [
  { to: '/',        label: 'Home',    end: true },
  { to: '/shop',    label: 'Shop' },
  { to: '/bundles', label: 'Bundles' },
  { to: '/about',   label: 'About' },
  { to: '/faq',     label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

export default function Hero() {
  const videoRef   = useRef(null)
  const rafRef     = useRef(null)
  const { totalItems, setIsOpen } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [imgLoaded,  setImgLoaded]  = useState(false)

  useEffect(() => {
    const vid = videoRef.current
    if (!vid) return

    function tick() {
      if (!vid.duration) { rafRef.current = requestAnimationFrame(tick); return }
      const t = vid.currentTime
      const d = vid.duration
      if (t < FADE_DUR) {
        vid.style.opacity = t / FADE_DUR
      } else if (t > d - FADE_DUR) {
        vid.style.opacity = (d - t) / FADE_DUR
      } else {
        vid.style.opacity = 1
      }
      rafRef.current = requestAnimationFrame(tick)
    }

    function handleEnded() {
      vid.style.opacity = 0
      setTimeout(() => {
        vid.currentTime = 0
        vid.play().catch(() => {})
      }, 100)
    }

    vid.play().catch(() => {})
    rafRef.current = requestAnimationFrame(tick)
    vid.addEventListener('ended', handleEnded)

    return () => {
      cancelAnimationFrame(rafRef.current)
      vid.removeEventListener('ended', handleEnded)
    }
  }, [])

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#f8faff]">

      {/* Fallback photo */}
      <img
        src={HERO_PHOTO}
        alt="Calm dog resting peacefully"
        onLoad={() => setImgLoaded(true)}
        className={`absolute left-0 right-0 bottom-0 w-full object-cover z-0 pointer-events-none select-none transition-opacity duration-1000 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
        style={{ top: '280px' }}
      />

      {/* Video overlay (plays on top of photo once loaded) */}
      <video
        ref={videoRef}
        src={VIDEO_SRC}
        muted
        playsInline
        preload="auto"
        className="absolute left-0 right-0 bottom-0 w-full object-cover z-[1] pointer-events-none select-none"
        style={{ top: '280px', opacity: 0 }}
      />

      {/* Gradient: solid top + soft bottom fade */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, #f8faff 0%, rgba(248,250,255,0.85) 28%, rgba(248,250,255,0.2) 55%, rgba(248,250,255,0.7) 80%, #f8faff 100%)' }}
      />

      {/* Embedded nav */}
      <nav className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 py-6">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="font-serif text-2xl text-slate-900 leading-none select-none">
            Melo<sup className="text-xs align-super ml-0.5 font-sans">®</sup>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7">
            {NAV.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `text-sm transition-colors duration-200 ${
                    isActive ? 'text-sky-600 font-medium' : 'text-slate-400 hover:text-slate-900'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>

          {/* Cart + mobile toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsOpen(true)}
              className="relative btn-primary text-sm px-5 py-2.5"
            >
              <span>Cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-white text-sky-600 rounded-full text-[10px] font-bold flex items-center justify-center border border-sky-200 shadow-sm">
                  {totalItems}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileOpen(o => !o)}
              className="md:hidden p-2 rounded-xl bg-white/80 border border-sky-100 text-slate-600 hover:bg-sky-50 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen
                ? <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                : <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
              }
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden mt-4 border border-sky-100 bg-white/95 backdrop-blur-md rounded-2xl p-4 space-y-1 shadow-glass">
            {NAV.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2.5 text-sm rounded-xl transition-colors ${
                    isActive ? 'text-sky-600 font-medium bg-sky-50' : 'text-slate-500 hover:text-slate-900 hover:bg-sky-50'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
        )}
      </nav>

      {/* Hero content */}
      <div
        className="relative z-10 max-w-7xl mx-auto px-6 md:px-8"
        style={{ paddingTop: 'calc(8rem - 75px)', paddingBottom: '12rem' }}
      >
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-7 animate-fade-rise">
          <div className="w-6 h-px bg-sky-400" />
          <span className="text-xs font-medium text-sky-600 tracking-widest uppercase">Melo® Calming Essentials</span>
        </div>

        <h1
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-slate-900 animate-fade-rise max-w-4xl"
          style={{ letterSpacing: '-2px', lineHeight: 0.95 }}
        >
          Calm moments{' '}
          <span className="text-sky-500">begin</span>{' '}
          <br className="hidden sm:block" />
          at home.
        </h1>

        <p
          className="mt-8 text-base md:text-lg max-w-xl leading-relaxed text-slate-500 animate-fade-rise-delay"
        >
          Thoughtfully selected calming solutions for anxious dogs — from pressure therapy
          and pheromone support to soothing treats and comforting routines.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 animate-fade-rise-delay-2">
          <Link to="/shop" className="btn-primary px-10 py-4 text-sm">
            Shop Calming Solutions
          </Link>
          <Link to="/bundles" className="btn-secondary px-10 py-4 text-sm">
            Explore Bundles
          </Link>
        </div>

        {/* Trust micro-strip */}
        <div className="mt-10 flex flex-wrap items-center gap-5 animate-fade-rise-delay-3">
          {[
            'Australian Owned',
            'Vet Reviewed',
            'Free Shipping $99+',
            '30-Day Returns',
          ].map(t => (
            <div key={t} className="flex items-center gap-2">
              <svg className="w-3.5 h-3.5 text-sky-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-xs text-slate-500">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
