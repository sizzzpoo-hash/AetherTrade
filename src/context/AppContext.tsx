'use client';
import type { AnalyzeChartAndGenerateTradeSignalOutput } from '@/ai/flows/analyze-chart-and-generate-trade-signal';
import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Coin = 'BTC/USD' | 'ETH/USD' | 'SOL/USD';

export type AnalysisHistoryItem = {
  id: string;
  coin: Coin;
  timestamp: Date;
  analysis: AnalyzeChartAndGenerateTradeSignalOutput;
};

interface AppContextType {
  coin: Coin;
  setCoin: (coin: Coin) => void;
  history: AnalysisHistoryItem[];
  addAnalysisToHistory: (item: Omit<AnalysisHistoryItem, 'id' | 'timestamp'>) => void;
  isGenerating: boolean;
  setIsGenerating: (isGenerating: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [coin, setCoin] = useState<Coin>('BTC/USD');
  const [history, setHistory] = useState<AnalysisHistoryItem[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const addAnalysisToHistory = (item: Omit<AnalysisHistoryItem, 'id' | 'timestamp'>) => {
    const newItem: AnalysisHistoryItem = {
      ...item,
      id: new Date().toISOString(),
      timestamp: new Date(),
    };
    setHistory(prev => [newItem, ...prev]);
  };

  return (
    <AppContext.Provider value={{ coin, setCoin, history, addAnalysisToHistory, isGenerating, setIsGenerating }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
