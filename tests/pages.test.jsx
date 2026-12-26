// @vitest-environment jsdom
import { afterEach, expect, test } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import ContactInquiryForm from '../src/components/contact/ContactInquiryForm';
import ProjectDetailsPage from '../src/pages/ProjectDetailsPage';

afterEach(cleanup);

test('contact form shows an error when empty', () => {
  const { container } = render(<ContactInquiryForm />);
  fireEvent.submit(container.querySelector('form'));
  expect(screen.getByText(/valid email address/i)).toBeTruthy();
});

test('unknown project shows the not found page', () => {
  const { container } = render(
    <MemoryRouter initialEntries={['/projects/nope']}>
      <Routes>
        <Route path="/projects/:slug" element={<ProjectDetailsPage />} />
      </Routes>
    </MemoryRouter>,
  );
  expect(container.textContent).toMatch(/404|not found/i);
});
