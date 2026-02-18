import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../App';

describe('Dashboard Initialization', () => {
  it('renders the app title', async () => {
    render(<App />);
    expect(await screen.findByText(/JalRakshak EWS/i)).toBeInTheDocument();
  });

  it('shows demo mode button', async () => {
    render(<App />);
    expect(await screen.findByText(/Demo Mode/i)).toBeInTheDocument();
  });
});
