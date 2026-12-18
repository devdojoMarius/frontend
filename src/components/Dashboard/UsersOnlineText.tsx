import React, { useCallback, useEffect, useState } from 'react';
import { Skeleton, Typography } from '@mui/material';
import { useQuery } from '@apollo/client';
import {
  USERS_ACTIVE_COUNT,
  UsersActiveCountQuery,
} from './UsersOnline.graphql';
import { useWebSocket } from '../../client/websocket/useWebSocket';
import { useWebSocketSubscription } from '../../client/websocket/useWebSocketSubscription';
import { useTranslation } from 'react-i18next';

export function UsersOnlineText(): React.ReactNode {
  const { t } = useTranslation();
  const { isConnected } = useWebSocket();
  const { data, loading } = useQuery<UsersActiveCountQuery>(USERS_ACTIVE_COUNT);
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    if (!loading && data?.usersActiveCount !== undefined) {
      setCount(data.usersActiveCount);
    }
  }, [loading, data]);

  const onWs = useCallback((payload: string) => {
    try {
      const parsed = JSON.parse(payload) as number;
      setCount(parsed);
    } catch (e) {
      console.error('[WS] invalid usersActiveCount payload', payload, e);
    }
  }, []);

  useWebSocketSubscription('/topic/usersactivecount', onWs);

  if (!isConnected() || count === null) {
    return <Skeleton width={200} height={24} />;
  }

  return (
    <Typography variant='h5' color='text.secondary'>
      {t(
        count === 1
          ? 'dashboard.usersOnline.one'
          : 'dashboard.usersOnline.other',
        { count },
      )}
    </Typography>
  );
}
