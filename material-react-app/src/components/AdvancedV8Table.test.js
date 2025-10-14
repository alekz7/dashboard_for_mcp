import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AdvancedV8Table from './AdvancedV8Table';

test('should sort rows when a header is clicked', async () => {
  render(<AdvancedV8Table />);

  // Initial order is based on the defaultData array
  const dataRows = screen.getAllByRole('row').slice(1);
  expect(dataRows[0].children[0]).toHaveTextContent('John');
  expect(dataRows[1].children[0]).toHaveTextContent('Jane');
  expect(dataRows[2].children[0]).toHaveTextContent('Joe');

  // Find the "First Name" header and click it to sort ascending
  const firstNameHeader = screen.getByText('First Name');
  await userEvent.click(firstNameHeader);

  const sortedRows = screen.getAllByRole('row').slice(1);

  // With the larger dataset, the new ascending order is David, Emily, Jane...
  expect(sortedRows[0].children[0]).toHaveTextContent('David');
  expect(sortedRows[1].children[0]).toHaveTextContent('Emily');
  expect(sortedRows[2].children[0]).toHaveTextContent('Jane');
});

test('should filter rows based on global search input', async () => {
  render(<AdvancedV8Table />);

  // Initially, all rows should be present
  expect(screen.getByText('John')).toBeInTheDocument();
  expect(screen.getByText('Jane')).toBeInTheDocument();
  expect(screen.getByText('Joe')).toBeInTheDocument();

  // Find the search box and type in it
  const searchInput = screen.getByPlaceholderText('Search all columns...');
  await userEvent.type(searchInput, 'Bloggs');

  // After filtering, only the row containing "Bloggs" should be visible
  expect(screen.queryByText('John')).not.toBeInTheDocument();
  expect(screen.queryByText('Jane')).not.toBeInTheDocument();
  expect(screen.getByText('Joe')).toBeInTheDocument();
  expect(screen.getByText('Bloggs')).toBeInTheDocument();
});

test('should filter rows based on per-column search input', async () => {
  render(<AdvancedV8Table />);

  // Initially, all rows should be present
  expect(screen.getByText('Bloggs')).toBeInTheDocument();
  expect(screen.getByText('John')).toBeInTheDocument();
  expect(screen.getByText('Jane')).toBeInTheDocument();

  // Find the "Last Name" column filter and type "Doe" in it
  const lastNameFilter = screen.getByPlaceholderText('Filter lastName...');
  await userEvent.type(lastNameFilter, 'Doe');

  // After filtering, the "Bloggs" row should be gone
  expect(screen.queryByText('Bloggs')).not.toBeInTheDocument();
  // The "Doe" rows should still be present
  expect(screen.getByText('John')).toBeInTheDocument();
  expect(screen.getByText('Jane')).toBeInTheDocument();
});

test('should paginate to the next page', async () => {
  render(<AdvancedV8Table />);

  // By default, 10 rows are shown. The 11th item is "Robert".
  // Initially, "Robert" should not be in the document.
  expect(screen.getByText('John')).toBeInTheDocument();
  expect(screen.queryByText('Robert')).not.toBeInTheDocument();

  // Find the "Next Page" button and click it
  const nextPageButton = screen.getByText('>');
  await userEvent.click(nextPageButton);

  // After paginating, "John" should be gone, and "Robert" should be visible.
  expect(screen.queryByText('John')).not.toBeInTheDocument();
  expect(screen.getByText('Robert')).toBeInTheDocument();
});
