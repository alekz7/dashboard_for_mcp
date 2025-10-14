import React, { useState, useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel, // Import the hook
  flexRender,
} from '@tanstack/react-table';

// Expanded sample data to demonstrate pagination
const defaultData = [
  { firstName: 'John', lastName: 'Doe', age: 28, visits: 100 },
  { firstName: 'Jane', lastName: 'Doe', age: 32, visits: 200 },
  { firstName: 'Joe', lastName: 'Bloggs', age: 45, visits: 50 },
  { firstName: 'Sarah', lastName: 'Smith', age: 22, visits: 75 },
  { firstName: 'Mike', lastName: 'Jones', age: 35, visits: 120 },
  { firstName: 'Lisa', lastName: 'Williams', age: 41, visits: 30 },
  { firstName: 'Tom', lastName: 'Brown', age: 29, visits: 90 },
  { firstName: 'Emily', lastName: 'Davis', age: 38, visits: 150 },
  { firstName: 'David', lastName: 'Miller', age: 50, visits: 20 },
  { firstName: 'Susan', lastName: 'Wilson', age: 25, visits: 55 },
  { firstName: 'Robert', lastName: 'Moore', age: 33, visits: 85 },
  { firstName: 'Linda', lastName: 'Taylor', age: 48, visits: 40 },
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

  const [sorting, setSorting] = useState([]);
  const [globalFilter, setGlobalFilter] = useState('');
  const [columnFilters, setColumnFilters] = useState([]);

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      globalFilter,
      columnFilters,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(), // Enables pagination
  });

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Advanced Table Features</h1>
      <div style={{ marginBottom: '1rem' }}>
        <input
          value={globalFilter ?? ''}
          onChange={e => setGlobalFilter(e.target.value)}
          placeholder="Search all columns..."
          style={{ padding: '8px', fontSize: '1rem' }}
        />
      </div>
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
                  }}
                >
                  <div
                    style={{ cursor: 'pointer' }}
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                    {{ asc: ' 🔼', desc: ' 🔽' }[header.column.getIsSorted()] ?? null}
                  </div>
                  <div>
                    <input
                      value={(header.column.getFilterValue() ?? '')}
                      onChange={e => header.column.setFilterValue(e.target.value)}
                      placeholder={`Filter ${header.column.id}...`}
                      style={{ marginTop: '4px' }}
                      onClick={e => e.stopPropagation()}
                    />
                  </div>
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
      {/* Pagination Controls */}
      <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <button onClick={() => table.setPageIndex(0)} disabled={!table.getCanPreviousPage()}>
          {'<<'}
        </button>
        <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
          {'<'}
        </button>
        <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
          {'>'}
        </button>
        <button onClick={() => table.setPageIndex(table.getPageCount() - 1)} disabled={!table.getCanNextPage()}>
          {'>>'}
        </button>
        <span style={{ marginLeft: '1rem' }}>
          Page{' '}
          <strong>
            {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
          </strong>
        </span>
      </div>
    </div>
  );
}

export default AdvancedV8Table;
