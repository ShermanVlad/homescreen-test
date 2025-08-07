import { useState, useEffect, useCallback } from 'react';
import { webSocketService } from '../services/websocket';

export const useWebSocket = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const connect = useCallback(async (onMessage) => {
    setIsLoading(true);
    setError(null);

    try {
      await webSocketService.connect(
        onMessage,
        (error) => {
          setError(error);
          setIsConnected(false);
          setIsLoading(false);
        },
        () => {
          setIsConnected(false);
          setIsLoading(false);
        }
      );
      setIsConnected(true);
      setIsLoading(false);
    } catch (error) {
      setError(error);
      setIsLoading(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    webSocketService.disconnect();
    setIsConnected(false);
    setError(null);
  }, []);

  useEffect(() => {
    return () => {
      webSocketService.disconnect();
    };
  }, []);

  return {
    isConnected,
    isLoading,
    error,
    connect,
    disconnect
  };
}; 