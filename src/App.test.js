import { render, screen, fireEvent } from '@testing-library/react';
import App from './App.jsx';

test('renders splash screen initially', () => {
  render(<App />);
  expect(screen.getByText(/todo es posible para el que cree/i)).toBeInTheDocument();
  expect(screen.getByText(/excelencia y pasión hacia el futuro/i)).toBeInTheDocument();
});

test('enters app after clicking splash button', () => {
  render(<App />);
  fireEvent.click(screen.getByText(/excelencia y pasión hacia el futuro/i));
  expect(screen.getByText(/bienvenidos a oven's pizza/i)).toBeInTheDocument();
});
