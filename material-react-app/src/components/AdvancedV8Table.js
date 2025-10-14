import React, { useState, useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
} from '@tanstack/react-table';

// Sample data and columns for the showcase
const defaultData = [
  { firstName: 'John', lastName: 'Doe', age: 28, visits: 100 },
  { firstName: 'Jane', lastName: 'Doe', age: 32, visits: 200 },
  { firstName: 'Joe', lastName: 'Bloggs', age: 45, visits: 50 },
];

const defaultColumns = [
  { header: 'First Name', accessorKey: 'firstName' },
  { header: 'Last Name', accessorKey: 'lastName' },
  { header: 'Age', accessorKey: 'age' },
  { header: 'Visits', accessorKey: 'visits' },
];

function AdvancedV8Table() {
  const [data] = useState(() => [...defaultData]);
  const [columns] = useState(() => [...defaultColumns]);

  // State to manage sorting
  const [sorting, setSorting] = useState([]);

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
    },
    onSortingChange: setSorting, // Handler to update sorting state
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(), // Enables sorting
  });

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Advanced Table Features</h1>
      <p><b>Sorting:</b> Click on a column header to sort.</p>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th
                  key={header.id}
                  style={{
                    borderBottom: '2px solid black',
                    padding: '8px',
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                  onClick={header.column.getToggleSortingHandler()}
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                  {/* Add a sort indicator */}
                  {{ asc: ' 🔼', desc: ' 🔽' }[header.column.getIsSorted()] ?? null}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map(row => (
            <tr key={row.id}>
              {row.getVisibleCells().map(cell => (
                <td
                  key={cell.id}
                  style={{
                    borderBottom: '1px solid #ddd',
                    padding: '8px',
                  }}
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdvancedV8Table;