import { useWallet } from '@/contexts/wallet-context';
import { Button } from '@/components/ui/button';
import { Wallet, LogOut, Loader2, AlertCircle, RefreshCw } from 'lucide-react';

export function WalletButton() {
  const { address, isConnected, isConnecting, isWrongNetwork, error, connect, disconnect, switchNetwork } =
    useWallet();

  if (isConnected && address) {
    return (
      <div className="space-y-2">
        {isWrongNetwork && (
          <Button
            variant="outline"
            size="sm"
            className="w-full gap-2 border-yellow-500/40 text-yellow-600 hover:bg-yellow-500/10 text-xs"
            onClick={switchNetwork}
          >
            <RefreshCw className="h-3 w-3" />
            Switch to Monad
          </Button>
        )}
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/10 border border-primary/20">
          <div className={`h-2 w-2 rounded-full ${isWrongNetwork ? 'bg-yellow-500' : 'bg-secondary animate-pulse'}`} />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-primary truncate">
              {address.slice(0, 6)}...{address.slice(-4)}
            </p>
            <p className="text-xs text-muted-foreground">
              {isWrongNetwork ? 'Wrong network' : 'Monad Testnet'}
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 text-muted-foreground hover:text-destructive"
            onClick={disconnect}
            title="Disconnect"
          >
            <LogOut className="h-3 w-3" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      <Button
        className="w-full gap-2 glow-primary"
        size="sm"
        onClick={connect}
        disabled={isConnecting}
        data-testid="button-connect-wallet"
      >
        {isConnecting ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Wallet className="h-4 w-4" />
        )}
        {isConnecting ? 'Connecting...' : 'Connect MetaMask'}
      </Button>
      {error && (
        <div className="flex items-start gap-1.5 px-1">
          <AlertCircle className="h-3 w-3 text-destructive mt-0.5 flex-shrink-0" />
          <p className="text-xs text-destructive">{error}</p>
        </div>
      )}
    </div>
  );
}
