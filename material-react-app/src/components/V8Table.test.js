import React from 'react';
import { render, screen } from '@testing-library/react';
import V8Table from './V8Table';

test('renders the V8Table component with headers and data', () => {
  render(<V8Table />);

  // Check for the main heading
  expect(screen.getByText('React Table v8')).toBeInTheDocument();

  // Check for column headers
  expect(screen.getByText('Author')).toBeInTheDocument();
  expect(screen.getByText('Function')).toBeInTheDocument();
  expect(screen.getByText('Status')).toBeInTheDocument();
  expect(screen.getByText('Employed')).toBeInTheDocument();

  // Check for some data from our sample rows
  expect(screen.getByText('John Michael')).toBeInTheDocument();
  expect(screen.getByText('alexa@creative-tim.com')).toBeInTheDocument();
});
