import BrandMark from '../BrandMark/BrandMark.jsx'
import Icon from '../Icon/Icon.jsx'
import './SiteFooter.css'

function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-inner">
        <BrandMark />
        <a className="footer-phone" href="tel:+233532977918"><Icon name="phone" size={16} /> +233 53 297 7918</a>
        <a className="footer-social" href="https://www.snapchat.com/add/g_annor2026" target="_blank" rel="noreferrer">
          <Icon name="snapchat" size={18} />
          <span>g_annor2026</span>
        </a>
        <p>STAY BEAUTIFUL. STAY CHÈRI.</p>
      </div>
    </footer>
  )
}

export default SiteFooter
