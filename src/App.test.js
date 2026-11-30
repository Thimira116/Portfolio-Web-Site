import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  window.matchMedia = jest.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  }));
});

test('renders portfolio hero title', () => {
  render(<App />);
  const titleElement = screen.getByText(/Building polished web experiences with React/i);
  expect(titleElement).toBeInTheDocument();
});

test('provides a downloadable CV link in the header', () => {
  render(<App />);
  const cvLink = screen.getByRole('link', { name: 'CV' });

  expect(cvLink.getAttribute('href')).toMatch(/\/CV\.pdf$/);
  expect(cvLink).toHaveAttribute('download', 'Thimira Savinda CV.pdf');
});

test('navigates to the achievements page from the header', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('link', { name: 'Achievements' }));

  expect(screen.getByRole('heading', { name: 'Achievements' })).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: 'Diploma in English Language and Literature' })
  ).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Sample Achievement' })).not.toBeInTheDocument();
  expect(screen.getByLabelText('2 achievements shown')).toBeInTheDocument();
  expect(
    screen.getByRole('img', { name: 'Aquinas College diploma certificate, image 1 of 3' })
  ).toBeInTheDocument();

  fireEvent.click(
    screen.getByRole('button', {
      name: 'Show next image for Diploma in English Language and Literature',
    })
  );
  expect(
    screen.getByRole('img', { name: 'Aquinas College diploma certificate, image 2 of 3' })
  ).toBeInTheDocument();

  fireEvent.click(
    screen.getByRole('button', {
      name: 'Show image 3 of 3 for Diploma in English Language and Literature',
    })
  );
  expect(
    screen.getByRole('img', { name: 'Aquinas College diploma certificate, image 3 of 3' })
  ).toBeInTheDocument();

  fireEvent.click(
    screen.getByRole('button', {
      name: 'Show previous image for Diploma in English Language and Literature',
    })
  );
  expect(
    screen.getByRole('img', { name: 'Aquinas College diploma certificate, image 2 of 3' })
  ).toBeInTheDocument();
});
