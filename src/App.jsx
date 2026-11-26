import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { selectTotalQuantity } from './CartSlice.jsx';
import AboutUs from './AboutUs.jsx';
import ProductList from './ProductList.jsx';
import CartItem from './CartItem.jsx';
import { CartIcon, LeafIcon } from './Icons.jsx';
import './App.css';

export default function App() {
  const [page, setPage] = useState('home');
  const totalQuantity = useSelector(selectTotalQuantity);
  const mainRef = useRef(null);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    mainRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [page]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="announcement">A little green. A little everyday joy.</div>
      <header className="site-header">
        <button className="brand" onClick={() => setPage('home')} aria-label="Paradise Nursery home">
          <span className="brand-mark"><LeafIcon /></span>
          <span>Paradise <em>Nursery</em><small>GROW SOMETHING GOOD</small></span>
        </button>
        <nav aria-label="Main navigation">
          <button className={`nav-link ${page === 'products' ? 'is-active' : ''}`} onClick={() => setPage('products')} aria-current={page === 'products' ? 'page' : undefined}>Plants</button>
          <button className={`cart-link ${page === 'cart' ? 'is-active' : ''}`} onClick={() => setPage('cart')} aria-label={`Shopping cart, ${totalQuantity} items`} aria-current={page === 'cart' ? 'page' : undefined}>
            <CartIcon /><span className="cart-count" aria-live="polite">{totalQuantity}</span>
          </button>
        </nav>
      </header>

      <main id="main-content" ref={mainRef} tabIndex={-1}>
        {page === 'home' && <>
          <section className="hero" aria-labelledby="hero-heading">
            <div className="hero-copy">
              <p className="eyebrow">Welcome to Paradise Nursery</p>
              <h1 id="hero-heading">Make room<br />for a little <em>green.</em></h1>
              <p>Plants for your space.<br />A slower moment for your day.</p>
              <button className="button button-light" onClick={() => setPage('products')}>Get Started <span aria-hidden="true">↗</span></button>
              <span className="hero-note">Thoughtfully picked. Ready to grow.</span>
            </div>
            <div className="hero-label"><span className="label-dot" /> Your next favorite corner starts here.</div>
          </section>
          <div className="values-strip"><span>01 / Find your green</span><span>02 / Make it at home</span><span>03 / Watch it grow</span></div>
          <AboutUs />
        </>}
        {page === 'products' && <ProductList />}
        {page === 'cart' && <CartItem onContinueShopping={() => setPage('products')} />}
      </main>
      <footer className="site-footer"><span>Paradise Nursery</span><span>A little closer to nature.</span><small>Course project · Demonstration store</small></footer>
    </>
  );
}
