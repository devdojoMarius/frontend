import { useLocation } from 'react-router-dom';
import { Fade } from '@mui/material';
import { ReactNode } from 'react';

export default function PageTransition({
  children,
}: {
  children: ReactNode;
}): ReactNode {
  const location = useLocation();

  return (
    <Fade in key={location.pathname} timeout={300}>
      <div>{children}</div>
    </Fade>
  );
}
