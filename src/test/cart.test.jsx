import { describe, expect, it } from 'vitest';
import reducer, { addItem, removeItem, updateQuantity, selectTotalCost, selectTotalQuantity } from '../CartSlice.jsx';

const plant = { id: 'sample', name: 'Sample plant', price: 12.35, image: 'plant.svg' };
describe('cart state and money calculations', () => {
  it('combines duplicate products and keeps the source product unchanged', () => {
    let cart = reducer(undefined, addItem(plant));
    cart = reducer(cart, addItem(plant));
    expect(cart.items).toHaveLength(1);
    expect(cart.items[0].quantity).toBe(2);
    expect(plant).not.toHaveProperty('quantity');
  });
  it('updates quantity and derives the count and exact cent total across items', () => {
    let cart = reducer(undefined, addItem(plant));
    cart = reducer(cart, addItem({ ...plant, id: 'other', price: 0.1 }));
    cart = reducer(cart, updateQuantity({ id: plant.id, quantity: 3 }));
    expect(selectTotalQuantity({ cart })).toBe(4);
    expect(selectTotalCost({ cart })).toBe(37.15);
  });
  it.each([0, -1, 1.5, NaN, Infinity])('ignores invalid quantity %s', (quantity) => {
    const cart = reducer(undefined, addItem(plant));
    expect(reducer(cart, updateQuantity({ id: plant.id, quantity }))).toEqual(cart);
  });
  it('removes a line and returns totals to zero', () => {
    const cart = reducer(reducer(undefined, addItem(plant)), removeItem(plant.id));
    expect(cart.items).toEqual([]);
    expect(selectTotalCost({ cart })).toBe(0);
    expect(selectTotalQuantity({ cart })).toBe(0);
  });
});
