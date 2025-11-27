import { render, screen } from '@testing-library/react';
import Hero from '../components/Hero';
import '@testing-library/jest-dom';

// Mock ScrollReveal since IntersectionObserver is not available in JSDOM by default
jest.mock('../components/ScrollReveal', () => {
    return ({ children }) => <div>{children}</div>;
});

describe('Hero Component', () => {
    it('renders the primary CTA button with correct text', () => {
        render(<Hero />);

        const ctaButton = screen.getByRole('link', { name: /book an nri consultation/i });
        expect(ctaButton).toBeInTheDocument();
        expect(ctaButton).toHaveAttribute('href');
    });

    it('renders the headline from PDF', () => {
        render(<Hero />);

        const headline = screen.getByText(/Legal Support for NRIs from India/i);
        expect(headline).toBeInTheDocument();
    });
});
