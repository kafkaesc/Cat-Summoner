import { render, screen, waitFor } from '@testing-library/react';
import CatbookCat from './CatbookCat';

beforeEach(() => {
	localStorage.clear();
});

it('Renders the error page for an invalid cat name', () => {
	render(<CatbookCat catName="NotACat" />);
	expect(screen.getByText(/oops/i)).toBeInTheDocument();
});

it('Renders the cat name as a heading', async () => {
	localStorage.setItem('🐱::lalo', JSON.stringify([1]));
	render(<CatbookCat catName="Lalo" />);
	await waitFor(() => {
		expect(screen.getByRole('heading', { name: /lalo/i })).toBeInTheDocument();
	});
});

it('Renders the cat subheadline', async () => {
	localStorage.setItem('🐱::lalo', JSON.stringify([1]));
	render(<CatbookCat catName="Lalo" />);
	await waitFor(() => {
		expect(screen.getByText(/the cow cat/i)).toBeInTheDocument();
	});
});

it('Renders the cat bio when no photos have been collected', async () => {
	render(<CatbookCat catName="Lalo" />);
	const about = await screen.findByText(/found underneath a taco truck/i);
	expect(about).toBeInTheDocument();
});

it('Renders a not spotted message when no photos have been collected', async () => {
	render(<CatbookCat catName="Lalo" />);
	const message = await screen.findByText(/you haven't spotted lalo yet/i);
	expect(message).toHaveTextContent(
		/for a chance to spot them and collect photos/i,
	);
});

it('Links to the main page when no photos have been collected', async () => {
	render(<CatbookCat catName="Lalo" />);
	const link = await screen.findByRole('link', {
		name: /visit the main page/i,
	});
	expect(link).toHaveAttribute('href', '/');
});

it('Does not render the not spotted message when photos have been collected', async () => {
	localStorage.setItem('🐱::lalo', JSON.stringify([1]));
	render(<CatbookCat catName="Lalo" />);
	const image = await screen.findByRole('img', {
		name: /front right paw tucked under their body/i,
	});
	const message = screen.queryByText(/you haven't spotted/i);
	expect(image).toBeInTheDocument();
	expect(message).not.toBeInTheDocument();
});

it('Is case insensitive for the cat name', async () => {
	localStorage.setItem('🐱::fearless', JSON.stringify([1]));
	render(<CatbookCat catName="fEARless" />);
	await waitFor(() => {
		expect(
			screen.getByRole('heading', { name: /fearless/i }),
		).toBeInTheDocument();
	});
});
