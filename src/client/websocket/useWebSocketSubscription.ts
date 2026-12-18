import { useContext, useEffect, useRef } from 'react';
import type { IMessage } from '@stomp/stompjs';
import WebSocketContext from './WebSocketContext';

export function useWebSocketSubscription(
  destination: string,
  onMessage: (payload: string, raw: IMessage) => void,
): void {
  const ctx = useContext(WebSocketContext);
  const callbackRef = useRef(onMessage);

  // Callback aktuell halten – OHNE Resubscribe
  useEffect(() => {
    callbackRef.current = onMessage;
  }, [onMessage]);

  useEffect(() => {
    if (!ctx) {
      throw new Error(
        'useWebSocketSubscription must be used inside WebSocketProvider',
      );
    }

    const handler = (msg: IMessage): void => {
      callbackRef.current(msg.body, msg);
    };

    ctx.subscribe(destination, handler);

    return (): void => {
      ctx.unsubscribe(destination, handler);
    };
  }, [ctx, destination]);
}
