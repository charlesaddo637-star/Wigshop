import Image from '../Image/Image.jsx'
import Icon from '../Icon/Icon.jsx'
import formatPrice from '../../utils/formatPrice.js'
import './ProductCard.css'

function ProductCard({ product, isFavourite, onToggleFavourite, onAddToCart }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Image
          id={product.image}
          alt={`${product.name} on a model`}
          className="product-image"
          style={{ objectPosition: product.imagePosition }}
        />
        {product.badge && <span className={`product-badge${product.badge === 'New' ? ' badge-new' : ''}`}>{product.badge}</span>}
        <button
          type="button"
          className={`favourite-button${isFavourite ? ' is-favourite' : ''}`}
          aria-label={`${isFavourite ? 'Remove' : 'Add'} ${product.name} ${isFavourite ? 'from' : 'to'} favourites`}
          aria-pressed={isFavourite}
          onClick={() => onToggleFavourite(product.id)}
        >
          <Icon name="heart" size={17} />
        </button>
      </div>
      <div className="product-details">
        <h3>{product.name}</h3>
        <p className="product-price">{formatPrice(product.price)}</p>
        <div className="product-meta">
          <span className="rating"><span aria-hidden="true">★</span> {product.rating} <span className="review-count">({product.reviews})</span></span>
          <button className="add-to-cart" type="button" onClick={() => onAddToCart(product)}>
            <Icon name="cart" size={14} /> Add to Cart
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
