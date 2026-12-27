import { productHighlights } from '../../data/storeData.js'
import Icon from '../Icon/Icon.jsx'
import './OurProducts.css'

function OurProducts({ onSelectCategory }) {
  return (
    <section className="our-products-section" id="products">
      <div className="ornament-heading">
        <span />
        <h2>OUR PRODUCTS</h2>
        <span />
      </div>
      <div className="product-highlights">
        {productHighlights.map((product) => (
          <a
            className="product-highlight"
            href="#featured"
            key={product.title}
            onClick={() => onSelectCategory(product.category)}
          >
            <span className="product-highlight-icon"><Icon name={product.icon} size={34} /></span>
            <span className="product-highlight-copy">
              <strong>{product.title}</strong>
              <span>{product.description}</span>
              {product.note && <em>{product.note}</em>}
            </span>
            <Icon name="arrow" size={19} className="product-highlight-arrow" />
          </a>
        ))}
      </div>
    </section>
  )
}

export default OurProducts
