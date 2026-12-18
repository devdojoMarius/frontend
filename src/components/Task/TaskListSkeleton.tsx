import { Box, Divider, List, ListItem, Skeleton } from '@mui/material';
import React, { ReactNode } from 'react';
import '@mdxeditor/editor/style.css';

const TASK_GRID_COLUMNS = '3fr 1fr 1fr 1fr';

export default function TaskListSkeleton({
  rows = 6,
}: {
  rows?: number;
}): ReactNode {
  return (
    <>
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          px: 2,
          py: 1,
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Skeleton variant='text' sx={{ flex: 3 }} />
        <Skeleton variant='text' sx={{ flex: 1 }} />
        <Skeleton variant='text' sx={{ flex: 1 }} />
        <Skeleton variant='text' sx={{ flex: 1 }} />
      </Box>

      <List disablePadding>
        {Array.from({ length: rows }).map((_, index) => (
          <React.Fragment key={index}>
            <ListItem
              dense
              sx={{
                display: 'grid',
                gridTemplateColumns: TASK_GRID_COLUMNS,
                px: 2,
                py: 0.75,
                alignItems: 'center',
              }}
            >
              <Box>
                <Skeleton variant='text' width='70%' height={18} />
                <Skeleton variant='text' width='90%' height={14} />
              </Box>

              <Box textAlign='right'>
                <Skeleton
                  variant='rounded'
                  width={60}
                  height={20}
                  sx={{ ml: 'auto' }}
                />
              </Box>

              <Box textAlign='right'>
                <Skeleton
                  variant='rounded'
                  width={70}
                  height={20}
                  sx={{ ml: 'auto' }}
                />
              </Box>
            </ListItem>

            <Divider />
          </React.Fragment>
        ))}
      </List>
    </>
  );
}
