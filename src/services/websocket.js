import { WEBSOCKET_URL, WEBSOCKET_SUBSCRIBE_MESSAGE } from '../constants';

class WebSocketService {
  constructor() {
    this.ws = null;
    this.onMessageCallback = null;
    this.onErrorCallback = null;
    this.onCloseCallback = null;
  }

  connect(onMessage, onError, onClose) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      return Promise.resolve();
    }

    return new Promise((resolve, reject) => {
      try {
        this.ws = new WebSocket(WEBSOCKET_URL);
        
        this.onMessageCallback = onMessage;
        this.onErrorCallback = onError;
        this.onCloseCallback = onClose;

        this.ws.onopen = () => {
          this.ws.send(JSON.stringify(WEBSOCKET_SUBSCRIBE_MESSAGE));
          resolve();
        };

        this.ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (this.onMessageCallback) {
              this.onMessageCallback(data);
            }
          } catch (error) {
            console.error('Error parsing WebSocket message:', error);
          }
        };

        this.ws.onerror = (error) => {
          console.error('WebSocket error:', error);
          if (this.onErrorCallback) {
            this.onErrorCallback(error);
          }
          reject(error);
        };

        this.ws.onclose = () => {
          if (this.onCloseCallback) {
            this.onCloseCallback();
          }
        };

      } catch (error) {
        console.error('Error connecting to WebSocket:', error);
        reject(error);
      }
    });
  }

  disconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }

  isConnected() {
    return this.ws && this.ws.readyState === WebSocket.OPEN;
  }
}

export const webSocketService = new WebSocketService(); 