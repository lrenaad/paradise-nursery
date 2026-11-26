import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import App from '../App.jsx';
import { createAppStore } from '../store.js';

const start = () => {
  const user = userEvent.setup();
  render(<Provider store={createAppStore()}><App /></Provider>);
  return user;
};

describe('shopping journey', () => {
  it('adds products, prevents duplicate add, changes quantities, deletes, and restores add buttons', async () => {
    const user = start();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Make room');
    await user.click(screen.getByRole('button', { name: /get started/i }));
    expect(screen.getAllByRole('article')).toHaveLength(9);
    await user.click(screen.getByRole('button', { name: 'Add Monstera Deliciosa to cart' }));
    expect(screen.getByRole('button', { name: 'Monstera Deliciosa added to cart' })).toBeDisabled();
    await user.click(screen.getByRole('button', { name: 'Add Snake Plant to cart' }));
    await user.click(screen.getByRole('button', { name: 'Shopping cart, 2 items' }));
    expect(screen.getByTestId('total-cost')).toHaveTextContent('$46.00');
    expect(screen.getByRole('button', { name: 'Decrease Monstera Deliciosa quantity' })).toBeDisabled();
    await user.click(screen.getByRole('button', { name: 'Increase Monstera Deliciosa quantity' }));
    expect(screen.getByTestId('total-cost')).toHaveTextContent('$74.00');
    expect(screen.getByTestId('total-quantity')).toHaveTextContent('3');
    expect(within(screen.getByRole('article', { name: 'Monstera Deliciosa' })).getByText('Subtotal: $56.00')).toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Decrease Monstera Deliciosa quantity' }));
    expect(screen.getByTestId('total-cost')).toHaveTextContent('$46.00');
    await user.click(screen.getByRole('button', { name: 'Delete Snake Plant' }));
    expect(screen.getByTestId('total-cost')).toHaveTextContent('$28.00');
    await user.click(screen.getByRole('button', { name: /checkout/i }));
    expect(screen.getByText('Coming soon! Checkout is not available in this demonstration.')).toBeVisible();
    await user.click(screen.getByRole('button', { name: /continue shopping/i }));
    expect(screen.getByRole('button', { name: 'Add Snake Plant to cart' })).toBeEnabled();
    expect(screen.getByRole('button', { name: 'Monstera Deliciosa added to cart' })).toBeDisabled();
  });

  it('shows an empty state after deleting the final item and permits continued shopping', async () => {
    const user = start();
    await user.click(screen.getByRole('button', { name: /get started/i }));
    await user.click(screen.getByRole('button', { name: 'Add Aloe Vera to cart' }));
    await user.click(screen.getByRole('button', { name: 'Shopping cart, 1 items' }));
    await user.click(screen.getByRole('button', { name: 'Delete Aloe Vera' }));
    expect(screen.getByRole('heading', { name: 'Your cart is taking root.' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Shopping cart, 0 items' })).toBeVisible();
    await user.click(screen.getByRole('button', { name: /continue shopping/i }));
    expect(screen.getByRole('button', { name: 'Add Aloe Vera to cart' })).toBeEnabled();
  });
});
