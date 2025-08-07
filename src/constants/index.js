export const GRID_SIZE = 10;
export const MIN_BLOCK_SIZE = 50;
export const DEFAULT_BLOCK_WIDTH = 300;
export const DEFAULT_BLOCK_HEIGHT = 100;

export const WEBSOCKET_URL = 'wss://ws.blockchain.info/inv';
export const WEBSOCKET_SUBSCRIBE_MESSAGE = {
  "op": "unconfirmed_sub"
};

export const ROUTES = {
  DASHBOARD: '/',
  TRANSACTIONS: '/transactions'
};

export const STORAGE_KEYS = {
  DASHBOARD_BLOCKS: 'dashboard-blocks'
};

export const SATOSHI_TO_BTC = 100000000;
export const MAX_TRANSACTIONS = 100; 