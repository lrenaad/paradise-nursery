import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity, selectCartItems, selectTotalCost, selectTotalQuantity } from './CartSlice.jsx';
import { formatPrice } from './data/plants.js';
import { LeafIcon } from './Icons.jsx';

export default function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const totalQuantity = useSelector(selectTotalQuantity);
  const totalCost = useSelector(selectTotalCost);
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  return (
    <div className="cart-page page-container">
      <header className="page-intro"><p className="eyebrow">A good place to grow</p><h1>Your little <em>garden.</em></h1><p>{items.length ? 'A few new leaves, a little more joy.' : 'Your next leafy companion is waiting in the collection.'}</p></header>
      {items.length === 0 ? (
        <section className="empty-cart"><span className="empty-leaf"><LeafIcon /></span><h2>Your cart is taking root.</h2><p>Add a plant to start your garden.</p><button className="button" onClick={onContinueShopping}>Continue Shopping <span aria-hidden="true">↗</span></button></section>
      ) : (
        <div className="cart-layout">
          <section className="cart-lines" aria-label="Cart items">
            <div className="cart-table-heading"><span>Plant / {items.length} {items.length === 1 ? 'variety' : 'varieties'}</span><span>Your selection</span></div>
            {items.map((item) => (
              <article className="cart-row" key={item.id} aria-label={item.name}>
                <img src={item.image} alt={`${item.name} in a decorative pot`} width="140" height="140" />
                <div className="cart-item-details"><h2>{item.name}</h2><p>Unit price: {formatPrice(item.price)}</p><button className="delete-button" onClick={() => dispatch(removeItem(item.id))} aria-label={`Delete ${item.name}`}>Delete</button></div>
                <div className="cart-item-controls"><div className="quantity-control"><button aria-label={`Decrease ${item.name} quantity`} disabled={item.quantity === 1} onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}>−</button><output aria-label={`${item.name} quantity`} aria-live="polite">{item.quantity}</output><button aria-label={`Increase ${item.name} quantity`} onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}>+</button></div><p className="line-total">Subtotal: {formatPrice(Math.round(item.price * 100) * item.quantity / 100)}</p></div>
              </article>
            ))}
            <button className="continue-button" onClick={onContinueShopping}><span aria-hidden="true">←</span> Continue Shopping</button>
          </section>
          <aside className="order-summary" aria-labelledby="summary-heading"><p className="eyebrow">All together now</p><h2 id="summary-heading">Order summary</h2><dl><div><dt>Total plants</dt><dd data-testid="total-quantity">{totalQuantity}</dd></div><div><dt>Plant subtotal</dt><dd>{formatPrice(totalCost)}</dd></div><div className="grand-total"><dt>Total cost</dt><dd data-testid="total-cost" aria-live="polite">{formatPrice(totalCost)}</dd></div></dl><p className="summary-note">This is a demonstration store. No payment or order will be processed.</p><button className="button checkout-button" onClick={() => setCheckoutNotice(true)}>Checkout <span aria-hidden="true">↗</span></button>{checkoutNotice && <p className="checkout-notice" role="status">Coming soon! Checkout is not available in this demonstration.</p>}<span className="summary-bottom">A greener corner is on its way.</span></aside>
        </div>
      )}
    </div>
  );
}
