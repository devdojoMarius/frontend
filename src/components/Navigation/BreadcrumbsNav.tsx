import { Box, Breadcrumbs, Typography } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsNavProps {
  items: BreadcrumbItem[];
}

export default function BreadcrumbsNav({
  items,
}: BreadcrumbsNavProps): ReactNode {
  return (
    <Breadcrumbs
      separator={<NavigateNextIcon fontSize='small' />}
      sx={{ padding: '15px 0 0 0 ' }}
      aria-label='breadcrumb'
    >
      {items.map((item, index) =>
        index < items.length - 1 && item.href ? (
          <Link key={item.label} to={item.href}>
            <Box
              sx={(theme) => ({
                color: theme.palette.primary.main,
                textDecoration: 'underline',
                '&:hover': {
                  color: theme.palette.primary.dark,
                  textDecoration: 'underline',
                },
              })}
            >
              {item.label}
            </Box>
          </Link>
        ) : (
          <Typography key={item.label} fontWeight={600} color='text.primary'>
            {item.label}
          </Typography>
        ),
      )}
    </Breadcrumbs>
  );
}
