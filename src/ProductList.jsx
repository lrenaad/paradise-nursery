import { useDispatch, useSelector } from 'react-redux';
import { addItem, selectCartItems } from './CartSlice.jsx';
import { categories, formatPrice } from './data/plants.js';

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const addedIds = new Set(cartItems.map((item) => item.id));

  return (
    <div className="catalog page-container">
      <header className="page-intro"><p className="eyebrow">The plant collection</p><h1>Find your kind of <em>green.</em></h1><p>For the sunny sill, the quiet corner, and everywhere in between.</p></header>
      <nav className="category-nav" aria-label="Plant categories">{categories.map((category) => <a key={category.id} href={`#${category.id}`}>{category.name} <span aria-hidden="true">↗</span></a>)}</nav>
      {categories.map((category, index) => (
        <section className="plant-category" key={category.id} id={category.id} aria-labelledby={`${category.id}-heading`}>
          <div className="section-heading"><div><p className="eyebrow">Collection / 0{index + 1}</p><h2 id={`${category.id}-heading`}>{category.name}</h2></div><p>{category.description}</p></div>
          <div className="product-grid">
            {category.plants.map((plant) => {
              const isAdded = addedIds.has(plant.id);
              return (
                <article className="product-card" key={plant.id} aria-labelledby={`${plant.id}-name`}>
                  <div className="product-image"><img src={plant.image} alt={`${plant.name} in a decorative pot`} width="360" height="360" loading="lazy" /><span className="care-label">{plant.care}</span></div>
                  <div className="product-details"><div className="product-title"><h3 id={`${plant.id}-name`}>{plant.name}</h3><span className="price">{formatPrice(plant.price)}</span></div><p>{plant.description}</p>
                    <button className={`add-button ${isAdded ? 'is-added' : ''}`} disabled={isAdded} onClick={() => dispatch(addItem(plant))} aria-label={isAdded ? `${plant.name} added to cart` : `Add ${plant.name} to cart`}>
                      {isAdded ? 'Added to Cart' : 'Add to Cart'}<span aria-hidden="true">{isAdded ? '✓' : '+'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
