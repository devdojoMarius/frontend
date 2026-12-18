import { useEffect, useRef, ReactNode, useState } from 'react';
import { Client, IMessage, StompSubscription } from '@stomp/stompjs';
import { resolveWsUrl } from './websocketUrl';
import WebSocketContext from './WebSocketContext';
import { useAuth } from '../../context/AuthProvider';
import { SnackbarBox, useSnackbar } from '../../components/Snackbar';
import { useTranslation } from 'react-i18next';

interface SubscriptionEntry {
  destination: string;
  callbacks: Set<(msg: IMessage) => void>;
  subscription?: StompSubscription;
}

export function WebSocketProvider({
  children,
}: {
  children: ReactNode;
}): ReactNode {
  const { t } = useTranslation();
  const { accessToken } = useAuth();
  const clientRef = useRef<Client | null>(null);
  const subscriptionsRef = useRef<SubscriptionEntry[]>([]);
  const [connected, setConnected] = useState(false);
  const { addSnackbar } = useSnackbar();

  useEffect(() => {
    if (!accessToken) return;

    const client = new Client({
      brokerURL: resolveWsUrl('/ws'),
      reconnectDelay: 3000,
      // debug: (str) => console.log('[STOMP]', str), // <- for development only
      connectHeaders: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    client.beforeConnect = (): void => {
      client.connectHeaders = {
        Authorization: `Bearer ${accessToken}`,
      };
    };

    client.onConnect = (): void => {
      console.log('[WS] connected');
      setConnected(true);

      addSnackbar(
        <SnackbarBox severity='success'>{t('api.ws.connected')}</SnackbarBox>,
      );

      subscriptionsRef.current.forEach((entry) => {
        entry.subscription = client.subscribe(entry.destination, (msg) => {
          entry.callbacks.forEach((cb) => {
            cb(msg);
          });
        });
      });
    };

    client.onWebSocketClose = (): void => {
      console.warn('[WS] disconnected');
      setConnected(false);

      addSnackbar(
        <SnackbarBox severity='warning'>
          {t('api.ws.disconnected')}
        </SnackbarBox>,
      );
    };

    client.onStompError = (frame): void => {
      console.error('[WS] STOMP error', frame.headers['message'], frame.body);
    };

    client.activate();
    clientRef.current = client;

    return (): void => {
      if (client.connected) {
        /* subscriptionsRef.current.forEach((s) => {
          s.subscription?.unsubscribe()
        });*/
      }
      void client.deactivate();
      clientRef.current = null;
    };
  }, [accessToken]);

  const subscribe = (
    destination: string,
    callback: (msg: IMessage) => void,
  ): void => {
    let entry = subscriptionsRef.current.find(
      (e) => e.destination === destination,
    );

    if (!entry) {
      entry = {
        destination,
        callbacks: new Set(),
      };
      subscriptionsRef.current.push(entry);

      if (clientRef.current?.connected) {
        entry.subscription = clientRef.current.subscribe(destination, (msg) => {
          entry.callbacks.forEach((cb) => {
            cb(msg);
          });
        });
      }
    }

    entry.callbacks.add(callback);
  };

  const unsubscribe = (
    destination: string,
    callback: (msg: IMessage) => void,
  ): void => {
    const entry = subscriptionsRef.current.find(
      (e) => e.destination === destination,
    );

    if (!entry) return;

    entry.callbacks.delete(callback);
  };

  return (
    <WebSocketContext.Provider
      value={{
        subscribe,
        unsubscribe,
        isConnected: () => connected,
      }}
    >
      {children}
    </WebSocketContext.Provider>
  );
}
