import {
  Backdrop,
  Box,
  CircularProgress,
  Modal,
  Typography,
} from '@mui/material';
import { ReactNode } from 'react';

interface CompileModalProps {
  open: boolean;
}

export default function CompileModal({ open }: CompileModalProps): ReactNode {
  return (
    <Modal open={open} disableEscapeKeyDown>
      <Backdrop
        open={open}
        sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.modal + 1 }}
      >
        <Box
          sx={{
            padding: 4,
            borderRadius: 2,
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <CircularProgress color='inherit' />
          <Typography variant='h6' mt={2}>
            Code wird kompiliert...
          </Typography>
        </Box>
      </Backdrop>
    </Modal>
  );
}
