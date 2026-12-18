import { IMessage } from '@stomp/stompjs';
import { createContext } from 'react';

export interface WebSocketContextValue {
  subscribe: (destination: string, cb: (msg: IMessage) => void) => void;
  unsubscribe: (destination: string, cb: (msg: IMessage) => void) => void;
  isConnected: () => boolean;
}

const WebSocketContext = createContext<WebSocketContextValue | null>(null);

export default WebSocketContext;
