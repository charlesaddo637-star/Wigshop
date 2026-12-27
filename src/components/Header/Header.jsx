import { useState } from 'react'
import AnnouncementBar from '../AnnouncementBar/AnnouncementBar.jsx'
import BrandMark from '../BrandMark/BrandMark.jsx'
import Icon from '../Icon/Icon.jsx'
import './Header.css'

function Header({ cartCount, search, onSearch, onOpenCart }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <AnnouncementBar />
      <header className="site-header">
        <div className="header-inner">
          <BrandMark />
          <button
            className="mobile-menu-toggle icon-button"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={23} />
          </button>
          <nav className={`primary-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
            <a className="active" href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#products" onClick={() => setMenuOpen(false)}>Our Products</a>
            <a href="#our-promise" onClick={() => setMenuOpen(false)}>Our Promise</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>
          <label className="search-box">
            <Icon name="search" size={20} />
            <input
              type="search"
              placeholder="Search wigs and extensions..."
              value={search}
              onChange={(event) => onSearch(event.target.value)}
              aria-label="Search wigs and extensions"
            />
          </label>
          <button className="icon-button account-button" type="button" aria-label="Your account">
            <Icon name="user" size={23} />
          </button>
          <button
            className="icon-button cart-button"
            type="button"
            aria-label={`Open checkout, ${cartCount} ${cartCount === 1 ? 'item' : 'items'} in cart`}
            aria-haspopup="dialog"
            onClick={onOpenCart}
          >
            <Icon name="cart" size={24} />
            <span className="cart-count">{cartCount}</span>
          </button>
        </div>
      </header>
    </>
  )
}

export default Header
