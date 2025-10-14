import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AdvancedV8Table from './AdvancedV8Table';

test('should sort rows when a header is clicked', async () => {
  render(<AdvancedV8Table />);

  // Get all rows in the table body. `getAllByRole` finds all `<tr>` elements.
  // The first row (index 0) is the header row.
  const dataRows = screen.getAllByRole('row').slice(1);

  // Initial order from sample data: John, Jane, Joe
  expect(dataRows[0].children[0]).toHaveTextContent('John');
  expect(dataRows[1].children[0]).toHaveTextContent('Jane');
  expect(dataRows[2].children[0]).toHaveTextContent('Joe');

  // Find the "First Name" header and click it to sort ascending
  const firstNameHeader = screen.getByText('First Name');
  await userEvent.click(firstNameHeader);

  // Get the rows again after sorting
  const sortedRows = screen.getAllByRole('row').slice(1);

  // New order should be ascending: Jane, Joe, John
  expect(sortedRows[0].children[0]).toHaveTextContent('Jane');
  expect(sortedRows[1].children[0]).toHaveTextContent('Joe');
  expect(sortedRows[2].children[0]).toHaveTextContent('John');
});
