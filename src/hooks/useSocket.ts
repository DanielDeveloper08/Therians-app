import { useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import type { Message } from '@/types';

export function useSocket(onNewMessage: (msg: Message) => void) {
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    socketRef.current = io();

    socketRef.current.on('new-message', (msg: Message) => {
      onNewMessage(msg);
    });

    return () => {
      socketRef.current?.disconnect();
    };
  }, []);

  const emit = (event: string, data: unknown) => {
    socketRef.current?.emit(event, data);
  };

  return { emit };
}
