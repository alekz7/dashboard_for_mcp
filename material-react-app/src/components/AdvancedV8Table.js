import React, { useState, useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
} from '@tanstack/react-table';

// MUI and Project Components
import { Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';
import MDBox from 'components/MDBox';
import MDInput from 'components/MDInput';
import MDButton from 'components/MDButton';
import MDTypography from 'components/MDTypography';

// Expanded sample data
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
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <MDBox>
      <MDBox mb={2}>
        <MDInput
          value={globalFilter ?? ''}
          onChange={e => setGlobalFilter(e.target.value)}
          placeholder="Search all columns..."
          fullWidth
        />
      </MDBox>
      <Table>
        <TableHead>
          {table.getHeaderGroups().map(headerGroup => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <TableCell key={header.id} sx={{ fontWeight: 'bold' }}>
                  <MDBox
                    sx={{ cursor: 'pointer' }}
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                    {{ asc: ' 🔼', desc: ' 🔽' }[header.column.getIsSorted()] ?? null}
                  </MDBox>
                  <MDInput
                    value={(header.column.getFilterValue() ?? '')}
                    onChange={e => header.column.setFilterValue(e.target.value)}
                    placeholder={`Filter...`}
                    onClick={e => e.stopPropagation()}
                    variant="standard"
                  />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableHead>
        <TableBody>
          {table.getRowModel().rows.map(row => (
            <TableRow key={row.id}>
              {row.getVisibleCells().map(cell => (
                <TableCell key={cell.id}>
                  <MDTypography variant="body2">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </MDTypography>
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <MDBox mt={2} display="flex" justifyContent="space-between" alignItems="center">
        <MDBox>
          <MDButton onClick={() => table.setPageIndex(0)} disabled={!table.getCanPreviousPage()}>
            {'<<'}
          </MDButton>
          <MDButton onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
            {'<'}
          </MDButton>
          <MDButton onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
            {'>'}
          </MDButton>
          <MDButton onClick={() => table.setPageIndex(table.getPageCount() - 1)} disabled={!table.getCanNextPage()}>
            {'>>'}
          </MDButton>
        </MDBox>
        <MDTypography variant="body2">
          Page{' '}
          <strong>
            {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
          </strong>
        </MDTypography>
      </MDBox>
    </MDBox>
  );
}

export default AdvancedV8Table;