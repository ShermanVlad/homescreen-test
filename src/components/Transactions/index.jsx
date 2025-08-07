import { useState, useCallback } from 'react';
import { useWebSocket } from '../../hooks/useWebSocket';
import { MAX_TRANSACTIONS } from '../../constants';
import { satoshiToBtc, formatBtc, formatTime, truncateHash, calculateTransactionAmount } from '../../utils/helpers';
import './Transactions.css';

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const { isConnected, isLoading, connect, disconnect } = useWebSocket();

  const handleMessage = useCallback((data) => {
    if (data.op === 'utx') {
      const transaction = {
        id: data.x.hash,
        time: formatTime(data.x.time),
        amount: satoshiToBtc(calculateTransactionAmount(data.x.out)),
        inputs: data.x.inputs.length,
        outputs: data.x.out.length
      };
      
      setTransactions(prev => [transaction, ...prev.slice(0, MAX_TRANSACTIONS - 1)]);
      setTotalAmount(prev => prev + transaction.amount);
    }
  }, []);

  const connectWebSocket = () => {
    connect(handleMessage);
  };

  const disconnectWebSocket = () => {
    disconnect();
  };

  const resetTransactions = () => {
    setTransactions([]);
    setTotalAmount(0);
  };

  return (
    <div className="transactions">
      <div className="transactions-header">
        <h1>Bitcoin Transactions</h1>
        <div className="transactions-controls">
          <button 
            onClick={connectWebSocket}
            disabled={isConnected || isLoading}
            className="btn btn-start"
          >
            {isLoading ? 'Connecting...' : 'Start'}
          </button>
          <button 
            onClick={disconnectWebSocket}
            disabled={!isConnected}
            className="btn btn-stop"
          >
            Stop
          </button>
          <button 
            onClick={resetTransactions}
            className="btn btn-reset"
          >
            Reset
          </button>
        </div>
      </div>
      
      <div className="transactions-summary">
        <div className="summary-item">
          <span className="summary-label">Total Transactions:</span>
          <span className="summary-value">{transactions.length}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Total Amount:</span>
          <span className="summary-value">{formatBtc(totalAmount)} BTC</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Status:</span>
          <span className={`summary-value status ${isConnected ? 'connected' : 'disconnected'}`}>
            {isConnected ? 'Connected' : 'Disconnected'}
          </span>
        </div>
      </div>
      
      <div className="transactions-list">
        <div className="list-header">
          <span>Transaction ID</span>
          <span>Time</span>
          <span>Amount (BTC)</span>
          <span>Inputs</span>
          <span>Outputs</span>
        </div>
        
        {transactions.length === 0 ? (
          <div className="no-transactions">
            No transactions yet. Click "Start" to begin monitoring.
          </div>
        ) : (
          <div className="transactions-container">
                         {transactions.map((tx, index) => (
               <div key={`${tx.id}-${index}`} className="transaction-item">
                 <span className="tx-id">{truncateHash(tx.id)}</span>
                 <span className="tx-time">{tx.time}</span>
                 <span className="tx-amount">{formatBtc(tx.amount)}</span>
                 <span className="tx-inputs">{tx.inputs}</span>
                 <span className="tx-outputs">{tx.outputs}</span>
               </div>
             ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Transactions; 