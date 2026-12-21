import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
} from 'react';
import {
  loadStoredTransactions,
  saveStoredTransactions,
} from '../utils/storage';
import { generateInvoiceNumber } from '../utils/formatters';

const TransactionContext = createContext();

export const TransactionProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const transactionsRef = useRef([]);

  useEffect(() => {
    transactionsRef.current = transactions;
  }, [transactions]);

  useEffect(() => {
    let active = true;
    const init = async () => {
      const data = await loadStoredTransactions();
      if (active) {
        transactionsRef.current = data;
        setTransactions(data);
        setLoading(false);
      }
    };
    init();
    return () => {
      active = false;
    };
  }, []);

  const addTransaction = useCallback(async (transactionData) => {
    const existingIds = transactionsRef.current.map((tx) => tx.id);
    const id =
      transactionData.id && !existingIds.includes(transactionData.id)
        ? transactionData.id
        : generateInvoiceNumber(existingIds);

    const newTx = {
      ...transactionData,
      id,
      timestamp: transactionData.timestamp || new Date().toISOString(),
    };

    const updated = [newTx, ...transactionsRef.current];
    transactionsRef.current = updated;
    setTransactions(updated);
    const result = await saveStoredTransactions(updated);
    return { ...result, transaction: newTx };
  }, []);

  const getTodayStats = useCallback(() => {
    const today = new Date().toDateString();
    const todayTxs = transactions.filter(
      (tx) => new Date(tx.timestamp).toDateString() === today
    );

    const totalRevenue = todayTxs.reduce(
      (sum, tx) => sum + (Number(tx.totalAmount) || 0),
      0
    );
    return {
      revenue: totalRevenue,
      count: todayTxs.length,
      transactions: todayTxs,
    };
  }, [transactions]);

  const clearTransactions = useCallback(async () => {
    transactionsRef.current = [];
    setTransactions([]);
    return saveStoredTransactions([]);
  }, []);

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
