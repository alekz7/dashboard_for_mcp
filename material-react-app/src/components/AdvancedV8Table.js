import React, { useState, useMemo, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getExpandedRowModel, // Correct hook for row selection
  flexRender,
} from '@tanstack/react-table';

// MUI and Project Components
import { Checkbox, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';
import MDBox from 'components/MDBox';
import MDInput from 'components/MDInput';
import MDButton from 'components/MDButton';
import MDTypography from 'components/MDTypography';

// Helper component for the header checkbox from official docs
function IndeterminateCheckbox({ indeterminate, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    if (typeof indeterminate === 'boolean') {
      ref.current.indeterminate = !rest.checked && indeterminate;
    }
  }, [ref, indeterminate]);
  return <Checkbox ref={ref} {...rest} />;
}
IndeterminateCheckbox.propTypes = { indeterminate: PropTypes.bool };

// Default data if none is provided via props
const defaultData = [
  { firstName: 'John', lastName: 'Doe', age: 28, visits: 100 },
  { firstName: 'Jane', lastName: 'Doe', age: 32, visits: 200 },
];

const defaultColumns = [
  { header: 'First Name', accessorKey: 'firstName', size: 250 },
  { header: 'Last Name', accessorKey: 'lastName', size: 250 },
];

function AdvancedV8Table({
  tableData = defaultData,
  tableColumns = defaultColumns,
  enableSorting = true,
  enableGlobalFilter = true,
  enableColumnFilters = true,
  enablePagination = true,
  enableColumnSizing = true,
  enableRowSelection = true, // New prop
}) {
  const [data] = useState(() => [...tableData]);

  // Add row selection column conditionally
  const columns = useMemo(() => {
    const selectionColumn = {
      id: 'select',
      header: ({ table }) => (
        <IndeterminateCheckbox
          {...{
            checked: table.getIsAllRowsSelected(),
            indeterminate: table.getIsSomeRowsSelected(),
            onChange: table.getToggleAllRowsSelectedHandler(),
          }}
        />
      ),
      cell: ({ row }) => (
        <IndeterminateCheckbox
          {...{
            checked: row.getIsSelected(),
            disabled: !row.getCanSelect(),
            indeterminate: row.getIsSomeSelected(),
            onChange: row.getToggleSelectedHandler(),
          }}
        />
      ),
      size: 40,
    };
    return enableRowSelection ? [selectionColumn, ...tableColumns] : tableColumns;
  }, [enableRowSelection, tableColumns]);

  const [sorting, setSorting] = useState([]);
  const [globalFilter, setGlobalFilter] = useState('');
  const [columnFilters, setColumnFilters] = useState([]);
  const [rowSelection, setRowSelection] = useState({}); // State for row selection

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      globalFilter,
      columnFilters,
      rowSelection, // Pass selection state
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onColumnFiltersChange: setColumnFilters,
    onRowSelectionChange: setRowSelection, // Handler for selection state
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getExpandedRowModel: getExpandedRowModel(), // Hook for row selection
    enableColumnSizing,
    columnResizeMode: 'onChange',
  });

  return (
    <MDBox>
      {/* UI remains largely the same, the new column is rendered via the columns array */}
      {enableGlobalFilter && (
        <MDBox mb={2}>
          <MDInput
            value={globalFilter ?? ''}
            onChange={e => setGlobalFilter(e.target.value)}
            placeholder="Search all columns..."
            fullWidth
          />
        </MDBox>
      )}
      <Table sx={{ tableLayout: enableColumnSizing ? 'fixed' : 'auto' }}>
        <TableHead>
          {table.getHeaderGroups().map(headerGroup => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <TableCell key={header.id} sx={{ fontWeight: 'bold', width: header.getSize() }}>
                  <MDBox
                    sx={{ cursor: enableSorting ? 'pointer' : 'default' }}
                    onClick={enableSorting ? header.column.getToggleSortingHandler() : undefined}
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                    {enableSorting && ({ asc: ' 🔼', desc: ' 🔽' }[header.column.getIsSorted()] ?? null)}
                  </MDBox>
                  {enableColumnFilters && header.column.getCanFilter() && (
                    <MDInput
                      value={(header.column.getFilterValue() ?? '')}
                      onChange={e => header.column.setFilterValue(e.target.value)}
                      placeholder={`Filter...`}
                      onClick={e => e.stopPropagation()}
                      variant="standard"
                    />
                  )}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableHead>
        <TableBody>
          {table.getRowModel().rows.map(row => (
            <TableRow key={row.id}>
              {row.getVisibleCells().map(cell => (
                <TableCell key={cell.id} sx={{ width: cell.column.getSize() }}>
                  <MDTypography variant="body2">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </MDTypography>
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {enablePagination && (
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
      )}
    </MDBox>
  );
}

AdvancedV8Table.propTypes = {
  tableData: PropTypes.array,
  tableColumns: PropTypes.array,
  enableSorting: PropTypes.bool,
  enableGlobalFilter: PropTypes.bool,
  enableColumnFilters: PropTypes.bool,
  enablePagination: PropTypes.bool,
  enableColumnSizing: PropTypes.bool,
  enableRowSelection: PropTypes.bool,
};

export default AdvancedV8Table;
