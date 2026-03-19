import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('react-chartjs-2', () => ({
  Bar: () => null,
  Doughnut: () => null,
}));

test('renders main heading', () => {
  render(<App />);
  const heading = screen.getByRole('heading', { name: /tuboc/i, level: 1 });
  expect(heading).toBeInTheDocument();
});
