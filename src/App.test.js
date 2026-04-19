import { render, screen } from '@testing-library/react';
import { render, screen } from '@testing-library/react';
import App from './components/App';

test('renders app title', () => {
  render(<App />);
  const titleElement = screen.getByText(/La maison jungle/i);
  expect(titleElement).toBeInTheDocument();
});
