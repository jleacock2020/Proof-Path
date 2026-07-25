import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { requestAccounts, switchToMonad, getChainId, MONAD_TESTNET } from '@/lib/wallet';

interface WalletState {
  address: string | null;
  chainId: string | null;
  isConnected: boolean;
  isConnecting: boolean;
  isWrongNetwork: boolean;
  error: string | null;
  connect: () => Promise<void>;
  disconnect: () => void;
  switchNetwork: () => Promise<void>;
}

const WalletContext = createContext<WalletState | null>(null);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [address, setAddress] = useState<string | null>(null);
  const [chainId, setChainId] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isConnected = !!address;
  const isWrongNetwork = !!chainId && chainId.toLowerCase() !== MONAD_TESTNET.chainId.toLowerCase();

  // Reconnect on page load if MetaMask already approved
  useEffect(() => {
    if (!window.ethereum) return;
    window.ethereum
      .request({ method: 'eth_accounts' })
      .then((accounts: string[]) => {
        if (accounts[0]) {
          setAddress(accounts[0]);
          getChainId().then(setChainId);
        }
      })
      .catch(() => {});

    // Listen for account changes
    const handleAccountsChanged = (accounts: string[]) => {
      setAddress(accounts[0] ?? null);
      if (!accounts[0]) setChainId(null);
    };
    const handleChainChanged = (id: string) => setChainId(id);

    window.ethereum.on('accountsChanged', handleAccountsChanged);
    window.ethereum.on('chainChanged', handleChainChanged);
    return () => {
      window.ethereum?.removeListener('accountsChanged', handleAccountsChanged);
      window.ethereum?.removeListener('chainChanged', handleChainChanged);
    };
  }, []);

  const connect = async () => {
    setError(null);
    setIsConnecting(true);
    try {
      if (!window.ethereum) {
        throw new Error('MetaMask is not installed. Please install it from metamask.io');
      }
      await switchToMonad();
      const acc = await requestAccounts();
      const cid = await getChainId();
      setAddress(acc);
      setChainId(cid);
    } catch (err: any) {
      setError(err?.message ?? 'Connection failed');
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnect = () => {
    setAddress(null);
    setChainId(null);
    setError(null);
  };

  const switchNetwork = async () => {
    setError(null);
    try {
      await switchToMonad();
      const cid = await getChainId();
      setChainId(cid);
    } catch (err: any) {
      setError(err?.message ?? 'Network switch failed');
    }
  };

  return (
    <WalletContext.Provider
      value={{
        address,
        chainId,
        isConnected,
        isConnecting,
        isWrongNetwork,
        error,
        connect,
        disconnect,
        switchNetwork,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error('useWallet must be used inside WalletProvider');
  return ctx;
}
