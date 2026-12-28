import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { App } from './App';

test('shows the site name', () => {
  render(<App />);

  expect(screen.getByRole('heading', { level: 1, name: 'Hylian Tomato' })).toBeInTheDocument();
});
