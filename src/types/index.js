export const BlockShape = {
  id: Number,
  x: Number,
  y: Number,
  width: Number,
  height: Number,
  zIndex: Number
};

export const TransactionShape = {
  id: String,
  time: String,
  amount: Number,
  inputs: Number,
  outputs: Number
};

export const WebSocketMessageShape = {
  op: String,
  x: {
    hash: String,
    time: Number,
    inputs: Array,
    out: Array
  }
}; 