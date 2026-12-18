import { Dispatch, SetStateAction } from 'react';

export type Order = 'asc' | 'desc';

export function descendingComparator<T>(a: T, b: T, orderBy: keyof T): number {
  if (b[orderBy] < a[orderBy]) return -1;
  if (b[orderBy] > a[orderBy]) return 1;
  return 0;
}

export function getComparator<T>(
  order: Order,
  orderBy: keyof T,
): (a: T, b: T) => number {
  return order === 'desc'
    ? (a: T, b: T): number => descendingComparator(a, b, orderBy)
    : (a: T, b: T): number => -descendingComparator(a, b, orderBy);
}

export function createSortHandler<T>(
  order: Order,
  setOrder: Dispatch<SetStateAction<Order>>,
  setOrderBy: Dispatch<SetStateAction<keyof T>>,
  orderBy: keyof T,
): (property: keyof T) => void {
  return (property: keyof T): void => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };
}
