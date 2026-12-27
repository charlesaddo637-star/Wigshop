import { benefits } from '../../data/storeData.js'
import Icon from '../Icon/Icon.jsx'
import './BenefitsBar.css'

function BenefitsBar() {
  return (
    <section className="benefits-bar" id="our-promise" aria-label="The CHÉRI promise">
      <div className="benefits-inner">
        {benefits.map((benefit) => (
          <div className="benefit-item" key={benefit.title}>
            <Icon name={benefit.icon} size={25} />
            <strong>{benefit.title}</strong>
          </div>
        ))}
      </div>
    </section>
  )
}

export default BenefitsBar
