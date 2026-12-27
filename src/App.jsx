import { useState } from 'react'
import './App.css'
import PaymentSuccess from './success/PaymentSuccess.jsx'
import BenefitsBar from './components/BenefitsBar/BenefitsBar.jsx'
import CategoryStrip from './components/CategoryStrip/CategoryStrip.jsx'
import CheckoutDialog from './components/CheckoutDialog/CheckoutDialog.jsx'
import FeaturedProducts from './components/FeaturedProducts/FeaturedProducts.jsx'
import Header from './components/Header/Header.jsx'
import Hero from './components/Hero/Hero.jsx'
import OurProducts from './components/OurProducts/OurProducts.jsx'
import SiteFooter from './components/SiteFooter/SiteFooter.jsx'
import ThankYouBanner from './components/ThankYouBanner/ThankYouBanner.jsx'

function App() {
  const [search, setSearch] = useState('')
  const isPaymentSuccess = window.location.pathname === '/payment-success'
  const [selectedCategory, setSelectedCategory] = useState('All Products')
  const [favourites, setFavourites] = useState([])
  const [cart, setCart] = useState([])
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0)
  const cartTotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0)

  function toggleFavourite(productId) {
    setFavourites((current) => current.includes(productId)
      ? current.filter((id) => id !== productId)
      : [...current, productId])
  }

  function addToCart(product) {
    setCart((current) => {
      const existing = current.find((item) => item.product.id === product.id)
      return existing
        ? current.map((item) => item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item)
        : [...current, { product, quantity: 1 }]
    })
  }

  function updateCartQuantity(productId, quantity) {
    setCart((current) => current.flatMap((item) => {
      if (item.product.id !== productId) return [item]
      return quantity > 0 ? [{ ...item, quantity }] : []
    }))
  }
  if (isPaymentSuccess) {
  return <PaymentSuccess />
}
  return (
    <div className="storefront">
      <Header
        cartCount={cartCount}
        search={search}
        onSearch={setSearch}
        onOpenCart={() => setCheckoutOpen(true)}
      />
      <main>
        <Hero />
        <OurProducts onSelectCategory={setSelectedCategory} />
        <CategoryStrip selected={selectedCategory} onSelect={setSelectedCategory} />
        <FeaturedProducts
          selectedCategory={selectedCategory}
          search={search}
          favourites={favourites}
          onToggleFavourite={toggleFavourite}
          onAddToCart={addToCart}
          onViewAll={() => setSelectedCategory('All Products')}
        />
        <BenefitsBar />
        <ThankYouBanner />
      </main>
      <CheckoutDialog
        open={checkoutOpen}
        cartItems={cart}
        itemCount={cartCount}
        total={cartTotal}
        onClose={() => setCheckoutOpen(false)}
        onUpdateQuantity={updateCartQuantity}
      />
      <SiteFooter />
    </div>
  )
}

export default App
