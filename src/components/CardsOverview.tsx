import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Typography,
} from '@mui/material';
import { ReactNode } from 'react';

interface TitleItem {
  path: string;
  external?: boolean;
  icon: ReactNode;
  title: ReactNode;
  description: ReactNode;
}

interface CardsOverviewProps {
  titles: TitleItem[];
  navigate: (path: string) => Promise<void> | void;
}

export default function CardsOverview({
  titles,
  navigate,
}: CardsOverviewProps): ReactNode {
  return (
    <Box>
      <Box
        display='grid'
        gridTemplateColumns={{ xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' }}
        gap={3}
      >
        {titles.map((title) => (
          <Card
            key={title.path}
            elevation={4}
            sx={{
              borderRadius: 3,
              cursor: 'pointer',
              transition: 'transform 0.2s ease-in-out',
              display: 'flex',
              '&:hover': {
                transform: 'scale(1.03)',
              },
            }}
            onClick={() => {
              if (title.external) {
                window.open(title.path, '_blank', 'noopener,noreferrer');
              } else {
                void navigate(title.path);
              }
            }}
          >
            <CardActionArea
              sx={{
                p: 2,
                flexGrow: 1,
                display: 'flex',
                alignItems: 'stretch',
              }}
            >
              <CardContent
                sx={{
                  width: '100%',
                  height: '100%',
                }}
              >
                <Box display='flex' alignItems='center' gap={2} mb={1}>
                  {title.icon}
                  <Typography variant='h6'>{title.title}</Typography>
                </Box>
                <Typography variant='body2' color='text.secondary'>
                  {title.description}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
