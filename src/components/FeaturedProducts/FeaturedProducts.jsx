import { useMemo } from 'react'
import { products } from '../../data/storeData.js'
import Icon from '../Icon/Icon.jsx'
import ProductCard from '../ProductCard/ProductCard.jsx'
import './FeaturedProducts.css'

function FeaturedProducts({ selectedCategory, search, favourites, onToggleFavourite, onAddToCart, onViewAll }) {
  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory = selectedCategory === 'All Products' || product.categories.includes(selectedCategory)
      const matchesSearch = !query || `${product.name} ${product.categories.join(' ')}`.toLowerCase().includes(query)
      return matchesCategory && matchesSearch
    })
  }, [selectedCategory, search])

  return (
    <section className="featured-section" id="featured">
      <div className="section-heading">
        <div>
          <h2>{selectedCategory === 'All Products' ? 'Featured Products' : selectedCategory}</h2>
          <p>Explore our most loved wigs and extensions.</p>
        </div>
        <button className="view-all" type="button" onClick={onViewAll}>
          View All <Icon name="arrow" size={16} />
        </button>
      </div>
      {visibleProducts.length > 0
        ? <div className="product-grid">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavourite={favourites.includes(product.id)}
              onToggleFavourite={onToggleFavourite}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
        : <p className="empty-products">No products match “{search}”. Try another style or category.</p>}
    </section>
  )
}

export default FeaturedProducts
