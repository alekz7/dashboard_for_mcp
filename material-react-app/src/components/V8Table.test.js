import React from 'react';
import { render, screen } from '@testing-library/react';
import V8Table from './V8Table';

// Mock data that matches the expected prop structure for the component
const mockTableData = {
  columns: [
    { Header: 'Author', accessor: 'author' },
    { Header: 'Function', accessor: 'function' },
  ],
  rows: [
    {
      author: <strong>John Michael</strong>,
      function: 'Manager',
    },
  ],
};

test('renders the V8Table component with data from props', () => {
  // Pass the required 'table' prop to the component
  render(<V8Table table={mockTableData} />);

  // Check for the content rendered from the mock props
  expect(screen.getByText('Author')).toBeInTheDocument();
  expect(screen.getByText('Function')).toBeInTheDocument();
  expect(screen.getByText('John Michael')).toBeInTheDocument();
});