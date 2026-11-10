import React, { createContext, useContext, useState, useEffect } from 'react';
import { loadStoredTransactions, saveStoredTransactions } from '../utils/storage';

const TransactionContext = createContext();

export const TransactionProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const data = await loadStoredTransactions();
      setTransactions(data);
      setLoading(false);
    };
    init();
  }, []);

  const addTransaction = async (transactionData) => {
    const newTx = {
      ...transactionData,
      id: transactionData.id || 'TRX-' + Date.now(),
      timestamp: transactionData.timestamp || new Date().toISOString(),
    };
    const updated = [newTx, ...transactions];
    setTransactions(updated);
    await saveStoredTransactions(updated);
    return newTx;
  };

  const getTodayStats = () => {
    const today = new Date().toDateString();
    const todayTxs = transactions.filter(
      (tx) => new Date(tx.timestamp).toDateString() === today
    );

    const totalRevenue = todayTxs.reduce((sum, tx) => sum + (Number(tx.totalAmount) || 0), 0);
    const totalCount = todayTxs.length;

    return {
      revenue: totalRevenue,
      count: totalCount,
      transactions: todayTxs,
    };
  };

  const clearTransactions = async () => {
    setTransactions([]);
    await saveStoredTransactions([]);
  };

  return (
    <TransactionContext.Provider
      value={{
        transactions,
        loading,
        addTransaction,
        getTodayStats,
        clearTransactions,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};

export const useTransactions = () => {
  const context = useContext(TransactionContext);
  if (!context) {
    throw new Error('useTransactions must be used within a TransactionProvider');
  }
  return context;
};

