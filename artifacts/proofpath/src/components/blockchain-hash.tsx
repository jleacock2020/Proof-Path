import { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface BlockchainHashProps {
  hash: string;
  truncate?: boolean;
  className?: string;
  showExplorer?: boolean;
}

export function BlockchainHash({ hash, truncate = true, className, showExplorer = true }: BlockchainHashProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(hash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const displayHash = truncate && hash.length > 16 
    ? `${hash.slice(0, 8)}...${hash.slice(-8)}`
    : hash;

  const explorerUrl = `https://explorer.monad.xyz/tx/${hash}`;

  return (
    <div className={cn("inline-flex items-center gap-2 group", className)}>
      <code className="blockchain-hash px-2 py-1 bg-muted/30 rounded border border-accent/20">
        {displayHash}
      </code>
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6"
          onClick={handleCopy}
          data-testid="button-copy-hash"
        >
          {copied ? (
            <Check className="h-3 w-3 text-secondary" />
          ) : (
            <Copy className="h-3 w-3" />
          )}
        </Button>
        {showExplorer && (
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6"
            asChild
            data-testid="link-explorer"
          >
            <a href={explorerUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-3 w-3" />
            </a>
          </Button>
        )}
      </div>
    </div>
  );
}
