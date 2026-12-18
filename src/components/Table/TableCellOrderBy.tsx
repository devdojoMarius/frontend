import { TableCell, TableSortLabel } from '@mui/material';
import { ReactNode } from 'react';

type Order = 'asc' | 'desc';

interface TableCellOrderByProps<T> {
  order: Order;
  orderBy: keyof T;
  orderByRow: keyof T;
  onRequestSort: (orderByRow: keyof T) => void;
  label: string | ReactNode;
}

export function TableCellOrderBy<T>({
  order,
  orderBy,
  orderByRow,
  onRequestSort,
  label,
}: TableCellOrderByProps<T>): ReactNode {
  const isActive = orderBy === orderByRow;

  return (
    <TableCell sortDirection={isActive ? order : false}>
      <TableSortLabel
        active={isActive}
        direction={isActive ? order : 'asc'}
        onClick={() => {
          onRequestSort(orderByRow);
        }}
      >
        {label}
      </TableSortLabel>
    </TableCell>
  );
}
