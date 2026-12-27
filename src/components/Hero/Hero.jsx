import Icon from '../Icon/Icon.jsx'
import './Hero.css'

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-copy">
        <span className="hero-crest" aria-hidden="true"><Icon name="crown" size={28} /></span>
        <p className="hero-brand">CHÈRI <span>WIGS &amp; EXTENSIONS</span></p>
        <p className="eyebrow">LOOK GOOD <span>•</span> FEEL AMAZING</p>
        <span className="hero-rule" />
        <p className="hero-intro">WE’RE</p>
        <h1>COMING BACK</h1>
        <p className="hero-script">Better Than Ever <span aria-hidden="true">♡</span></p>
        <p className="hero-description">
          Our brand is back with more style, better quality and an even greater commitment to give you the best!
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#products">Explore Our Products <Icon name="arrow" size={17} /></a>
        </div>
      </div>
    </section>
  )
}

export default Hero
