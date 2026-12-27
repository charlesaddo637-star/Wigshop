import Icon from '../Icon/Icon.jsx'
import './AnnouncementBar.css'

function AnnouncementBar() {
  return (
    <div className="announcement-bar">
      <div className="announcement-inner">
        <span>LOOK GOOD <span aria-hidden="true">·</span> FEEL AMAZING</span>
        <span className="announcement-divider" />
        <div className="announcement-contact">
          <a href="tel:+233532977918"><Icon name="phone" size={14} /> +233 53 297 7918</a>
          <span className="announcement-divider" />
          <a href="https://wa.me/233532977918">Chat on WhatsApp</a>
        </div>
      </div>
    </div>
  )
}

export default AnnouncementBar
