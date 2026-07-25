import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface WalletAddressProps {
  address: string;
  truncate?: boolean;
  className?: string;
}

export function WalletAddress({ address, truncate = true, className }: WalletAddressProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const displayAddress = truncate && address.length > 16
    ? `${address.slice(0, 6)}...${address.slice(-4)}`
    : address;

  return (
    <div className={cn("inline-flex items-center gap-2 group", className)}>
      <code className="font-mono text-sm text-muted-foreground px-2 py-1 bg-muted/30 rounded border border-border">
        {displayAddress}
      </code>
      <Button
        variant="ghost"
        size="icon"
        className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={handleCopy}
        data-testid="button-copy-address"
      >
        {copied ? (
          <Check className="h-3 w-3 text-secondary" />
        ) : (
          <Copy className="h-3 w-3" />
        )}
      </Button>
    </div>
  );
}
