import { GRID_SIZE, SATOSHI_TO_BTC } from '../constants';

export const snapToGrid = (value) => {
  return Math.round(value / GRID_SIZE) * GRID_SIZE;
};

export const satoshiToBtc = (satoshi) => {
  return satoshi / SATOSHI_TO_BTC;
};

export const formatBtc = (btc) => {
  return btc.toFixed(8);
};

export const formatTime = (timestamp) => {
  return new Date(timestamp * 1000).toLocaleString();
};

export const truncateHash = (hash, length = 16) => {
  return hash.length > length ? `${hash.substring(0, length)}...` : hash;
};

export const calculateTransactionAmount = (outputs) => {
  return outputs.reduce((sum, output) => sum + output.value, 0);
}; 