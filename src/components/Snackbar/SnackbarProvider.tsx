import { useCallback, useState, ReactNode } from 'react';
import { Box, Slide } from '@mui/material';
import { v4 as uuidv4 } from 'uuid';
import { SnackbarContext } from './SnackbarContext';

type SnackbarItem = {
  id: string;
  content: ReactNode;
};

export const SnackbarProvider = ({
  children,
}: {
  children: ReactNode;
}): ReactNode => {
  const [snackbars, setSnackbars] = useState<SnackbarItem[]>([]);

  const addSnackbar = useCallback(
    (content: ReactNode, duration: number = 3000) => {
      const id = uuidv4();
      setSnackbars((prev) => [...prev, { id, content }]);

      setTimeout(() => {
        setSnackbars((prev) => prev.filter((s) => s.id !== id));
      }, duration);
    },
    [],
  );

  return (
    <SnackbarContext.Provider value={{ addSnackbar }}>
      {children}
      <Box
        sx={{
          position: 'fixed',
          top: 8,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 1400,
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
          width: 'auto',
          maxWidth: '80vw',
        }}
      >
        {snackbars.map(({ id, content }) => (
          <Slide
            key={id}
            direction='down'
            in
            mountOnEnter
            unmountOnExit
            timeout={300}
          >
            <Box>{content}</Box>
          </Slide>
        ))}
      </Box>
    </SnackbarContext.Provider>
  );
};
