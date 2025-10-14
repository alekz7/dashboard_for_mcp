import React, { useState, useMemo, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getExpandedRowModel,
  flexRender,
} from '@tanstack/react-table';

// DND Kit imports
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { SortableContext, useSortable, arrayMove, horizontalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

// MUI and Project Components
import { Checkbox, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';
import MDBox from 'components/MDBox';
import MDInput from 'components/MDInput';
import MDButton from 'components/MDButton';
import MDTypography from 'components/MDTypography';
import Icon from "@mui/material/Icon";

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
  { header: 'First Name', accessorKey: 'firstName', size: 250 },
  { header: 'Last Name', accessorKey: 'lastName', size: 250 },
  { header: 'Age', accessorKey: 'age', size: 100 },
  { header: 'Visits', accessorKey: 'visits', size: 100 },
];

// SortableHeader component for DND
const SortableHeader = ({ header, enableSorting, enableColumnPinning, enableColumnFilters }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: header.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 2 : 1,
    position: header.column.getIsPinned() ? 'sticky' : 'relative',
    left: header.column.getIsPinned() === 'left' ? 0 : 'auto',
    right: header.column.getIsPinned() === 'right' ? 0 : 'auto',
    backgroundColor: header.column.getIsPinned() ? '#f0f0f0' : 'inherit',
  };

  return (
    <TableCell
      key={header.id}
      colSpan={header.colSpan}
      ref={setNodeRef}
      style={style}
      sx={{
        fontWeight: 'bold',
        width: header.getSize(),
        // Add padding to account for the pin buttons
        paddingRight: enableColumnPinning ? '60px' : '8px',
      }}
    >
      <MDBox display="flex" justifyContent="space-between" alignItems="center">
        <MDBox
          sx={{ cursor: enableSorting ? 'pointer' : 'default' }}
          onClick={enableSorting ? header.column.getToggleSortingHandler() : undefined}
          {...listeners} // Add listeners for drag handle
          {...attributes} // Add attributes for drag handle
        >
          {flexRender(header.column.columnDef.header, header.getContext())}
          {enableSorting && ({ asc: ' 🔼', desc: ' 🔽' }[header.column.getIsSorted()] ?? null)}
        </MDBox>
        {enableColumnPinning && header.column.getCanPin() && header.column.id !== 'select' && (
          <MDBox display="flex" gap={0.5}>
            <MDButton
              size="small"
              onClick={() => header.column.pin('left')}
              disabled={header.column.getIsPinned() === 'left'}
            >
              <Icon fontSize="small">push_pin</Icon>
            </MDButton>
            <MDButton
              size="small"
              onClick={() => header.column.pin('right')}
              disabled={header.column.getIsPinned() === 'right'}
            >
              <Icon fontSize="small">push_pin</Icon>
            </MDButton>
            <MDButton
              size="small"
              onClick={() => header.column.pin(false)}
              disabled={!header.column.getIsPinned()}
            >
              <Icon fontSize="small">close</Icon>
            </MDButton>
          </MDBox>
        )}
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
  );
};

function AdvancedV8Table({
  tableData = defaultData,
  tableColumns = defaultColumns,
  enableSorting = true,
  enableGlobalFilter = true,
  enableColumnFilters = true,
  enablePagination = true,
  enableColumnSizing = true,
  enableRowSelection = true,
  enableColumnVisibility = true,
  enableColumnPinning = true,
  enableColumnOrdering = true, // New prop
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
  const [rowSelection, setRowSelection] = useState({});
  const [columnVisibility, setColumnVisibility] = useState({});
  const [columnPinning, setColumnPinning] = useState({});
  const [columnOrder, setColumnOrder] = useState(columns.map(column => column.id)); // State for column ordering

  // DND Kit sensors
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor)
  );

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      globalFilter,
      columnFilters,
      rowSelection,
      columnVisibility,
      columnPinning,
      columnOrder, // Pass column order state
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onColumnFiltersChange: setColumnFilters,
    onRowSelectionChange: setRowSelection,
    onColumnVisibilityChange: setColumnVisibility,
    onColumnPinningChange: setColumnPinning,
    onColumnOrderChange: setColumnOrder, // Handler for column order state
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    enableColumnSizing,
    enableRowSelection,
    enableColumnVisibility,
    enableColumnPinning,
    enableColumnOrdering, // Enable column ordering feature
    columnResizeMode: 'onChange',
  });

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active && over && active.id !== over.id) {
      setColumnOrder((columnOrder) => {
        const oldIndex = columnOrder.indexOf(active.id);
        const newIndex = columnOrder.indexOf(over.id);
        return arrayMove(columnOrder, oldIndex, newIndex);
      });
    }
  };

  return (
    <MDBox>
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

      {enableColumnVisibility && (
        <MDBox mb={2} display="flex" flexWrap="wrap" gap={1}>
          <MDTypography variant="caption" mr={1}>Toggle Columns:</MDTypography>
          {table.getAllLeafColumns().map(column => {
            if (column.id === 'select') return null;
            return (
              <MDBox key={column.id} display="flex" alignItems="center">
                <Checkbox
                  {...{
                    checked: column.getIsVisible(),
                    onChange: column.getToggleVisibilityHandler(),
                  }}
                />
                <MDTypography variant="caption">{column.id}</MDTypography>
              </MDBox>
            );
          })}
        </MDBox>
      )}

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <Table sx={{ tableLayout: enableColumnSizing ? 'fixed' : 'auto' }}>
          <TableHead>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}>
                <SortableContext items={columnOrder} strategy={horizontalListSortingStrategy}>
                  {headerGroup.headers.map(header => (
                    <SortableHeader
                      key={header.id}
                      header={header}
                      enableSorting={enableSorting}
                      enableColumnPinning={enableColumnPinning}
                      enableColumnFilters={enableColumnFilters}
                    />
                  ))}
                </SortableContext>
              </TableRow>
            ))}
          </TableHead>
          <TableBody>
            {table.getRowModel().rows.map(row => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map(cell => (
                  <TableCell
                    key={cell.id}
                    sx={{
                      width: cell.column.getSize(),
                      position: cell.column.getIsPinned() ? 'sticky' : 'relative',
                      left: cell.column.getIsPinned() === 'left' ? 0 : 'auto',
                      right: cell.column.getIsPinned() === 'right' ? 0 : 'auto',
                      zIndex: cell.column.getIsPinned() ? 1 : 0,
                      backgroundColor: cell.column.getIsPinned() ? '#f0f0f0' : 'inherit',
                    }}
                  >
                    <MDTypography variant="body2">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </MDTypography>
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </DndContext>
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
  enableColumnVisibility: PropTypes.bool,
  enableColumnPinning: PropTypes.bool,
  enableColumnOrdering: PropTypes.bool,
};

export default AdvancedV8Table;