import Hero from '../components/home/Hero'
import ShopByProblem from '../components/home/ShopByProblem'
import FeaturedBundles from '../components/home/FeaturedBundles'
import ProductCategories from '../components/home/ProductCategories'
import HowItWorks from '../components/home/HowItWorks'
import Reviews from '../components/home/Reviews'
import TrustBadges from '../components/home/TrustBadges'
import FAQPreview from '../components/home/FAQPreview'
import EmailSignup from '../components/home/EmailSignup'

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBadges />
      <ShopByProblem />
      <FeaturedBundles />
      <ProductCategories />
      <HowItWorks />
      <Reviews />
      <FAQPreview />
      <EmailSignup />
    </>
  )
}
