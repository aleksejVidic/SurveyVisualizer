import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

// Mock modules before importing App
jest.mock('react-error-boundary', () => ({
  ErrorBoundary: ({ children }) => children
}));

jest.mock('./components/Visualizer', () => ({
  __esModule: true,
  default: () => <div data-testid="visualizer">Visualizer</div>
}));

beforeEach(() => {
  jest.spyOn(global, 'fetch')
    .mockImplementationOnce(() =>
      Promise.resolve({ json: () => Promise.resolve({ trivia_categories: [{ id: 1, name: 'General' }] }) })
    )
    .mockImplementationOnce(() =>
      Promise.resolve({ json: () => Promise.resolve({ results: [{ category: 'General', difficulty: 'easy', question: 'Q1' }] }) })
    );
});

afterEach(() => {
  if (global.fetch && global.fetch.mockRestore) global.fetch.mockRestore();
});

test('renders Visualizer after data loads', async () => {
  render(<App />);
  const viz = await screen.findByTestId('visualizer');
  expect(viz).toBeInTheDocument();
});