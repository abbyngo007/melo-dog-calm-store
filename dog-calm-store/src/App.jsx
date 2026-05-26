import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { CartProvider } from './context/CartContext'
import Header    from './components/layout/Header'
import Footer    from './components/layout/Footer'
import CartDrawer from './components/layout/CartDrawer'
import Home      from './pages/Home'
import Shop      from './pages/Shop'
import Bundles   from './pages/Bundles'
import About     from './pages/About'
import FAQ       from './pages/FAQ'
import Contact   from './pages/Contact'
import Cart      from './pages/Cart'
import Checkout  from './pages/Checkout'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function AppLayout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header hidden on home — Hero embeds its own nav */}
      {!isHome && <Header />}
      <CartDrawer />
      <main className="flex-1">
        <Routes>
          <Route path="/"         element={<Home />} />
          <Route path="/shop"     element={<Shop />} />
          <Route path="/bundles"  element={<Bundles />} />
          <Route path="/about"    element={<About />} />
          <Route path="/faq"      element={<FAQ />} />
          <Route path="/contact"  element={<Contact />} />
          <Route path="/cart"     element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <CartProvider>
      <ScrollToTop />
      <AppLayout />
    </CartProvider>
  )
}
