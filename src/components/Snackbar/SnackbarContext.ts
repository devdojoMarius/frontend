import { createContext, ReactNode } from 'react';

export type SnackbarContextType = {
  addSnackbar: (content: ReactNode, duration?: number) => void;
};

export const SnackbarContext = createContext<SnackbarContextType | undefined>(
  undefined,
);
