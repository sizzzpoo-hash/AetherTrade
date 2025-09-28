import type { Coin } from '@/context/AppContext';

export const COIN_OPTIONS: { value: Coin; label: string }[] = [
  { value: 'BTC/USD', label: 'Bitcoin (BTC/USD)' },
  { value: 'ETH/USD', label: 'Ethereum (ETH/USD)' },
  { value: 'SOL/USD', label: 'Solana (SOL/USD)' },
];
