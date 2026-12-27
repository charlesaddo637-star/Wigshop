import { categories } from '../../data/storeData.js'
import './CategoryStrip.css'

function CategoryStrip({ selected, onSelect }) {
  return (
    <section className="category-section" id="categories" aria-label="Shop by category">
      <div className="category-list">
        {categories.map((category) => (
          <button
            type="button"
            className={`category-card${selected === category.name ? ' is-selected' : ''}`}
            key={category.name}
            onClick={() => onSelect(category.name)}
            aria-pressed={selected === category.name}
          >
            <span>{category.name}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

export default CategoryStrip
