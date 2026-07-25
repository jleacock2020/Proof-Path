import { useState } from 'react';
import { motion } from 'framer-motion';
import { DashboardLayout } from '@/layouts/dashboard-layout';
import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { BlockchainHash } from '@/components/blockchain-hash';
import { WalletAddress } from '@/components/wallet-address';
import { useVerifyCredential } from '@workspace/api-client-react';
import { Search, ShieldCheck, CheckCircle2, XCircle, AlertCircle, ExternalLink, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { EXPLORER_TX_URL } from '@/lib/wagmi';

function VerifiedBanner({ status }: { status: string }) {
  if (status === 'active') {
    return (
      <div className="flex flex-col items-center justify-center py-8 rounded-xl bg-secondary/10 border-2 border-secondary/40 mb-6">
        <CheckCircle2 className="h-12 w-12 text-secondary mb-3" />
        <div className="text-3xl font-black tracking-wide text-secondary">VERIFIED</div>
        <p className="text-sm text-secondary/80 mt-1 font-medium">This credential is valid on the Monad blockchain</p>
      </div>
    );
  }
  if (status === 'revoked') {
    return (
      <div className="flex flex-col items-center justify-center py-8 rounded-xl bg-destructive/10 border-2 border-destructive/40 mb-6">
        <XCircle className="h-12 w-12 text-destructive mb-3" />
        <div className="text-3xl font-black tracking-wide text-destructive">REVOKED</div>
        <p className="text-sm text-destructive/80 mt-1 font-medium">This credential has been revoked by the issuer</p>
      </div>
    );
  }
  if (status === 'expired') {
    return (
      <div className="flex flex-col items-center justify-center py-8 rounded-xl bg-muted border-2 border-border mb-6">
        <Clock className="h-12 w-12 text-muted-foreground mb-3" />
        <div className="text-3xl font-black tracking-wide text-muted-foreground">EXPIRED</div>
        <p className="text-sm text-muted-foreground mt-1 font-medium">This credential has passed its expiry date</p>
      </div>
    );
  }
  return (
    <div className="flex flex-col items-center justify-center py-8 rounded-xl bg-muted border-2 border-border mb-6">
      <AlertCircle className="h-12 w-12 text-muted-foreground mb-3" />
      <div className="text-3xl font-black tracking-wide text-muted-foreground">NOT FOUND</div>
      <p className="text-sm text-muted-foreground mt-1 font-medium">No credential found with this ID or hash</p>
    </div>
  );
}

export default function Verify() {
  const [credentialId, setCredentialId] = useState('');
  const [txHash, setTxHash] = useState('');
  const [verifierEmail, setVerifierEmail] = useState('');

  const verifyMutation = useVerifyCredential();

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();

    if (!credentialId && !txHash) {
      return;
    }

    verifyMutation.mutate({
      data: {
        credentialId: credentialId ? parseInt(credentialId, 10) : undefined,
        txHash: txHash || undefined,
        verifierEmail: verifierEmail || undefined,
      },
    });
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Verify Credential"
        description="Verify the authenticity of a blockchain credential"
      />

      <div className="max-w-3xl mx-auto space-y-6">
        <Card className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-lg bg-secondary/10 border border-secondary/20">
              <ShieldCheck className="h-6 w-6 text-secondary" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">Blockchain Verification</h2>
              <p className="text-sm text-muted-foreground">
                Enter a credential ID or transaction hash — no account required
              </p>
            </div>
          </div>

          <form onSubmit={handleVerify} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="credential-id">Credential ID</Label>
              <Input
                id="credential-id"
                placeholder="Enter credential ID (e.g., 7)"
                value={credentialId}
                onChange={(e) => {
                  setCredentialId(e.target.value);
                  setTxHash('');
                }}
                data-testid="input-credential-id"
              />
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Or</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tx-hash">Transaction Hash</Label>
              <Input
                id="tx-hash"
                placeholder="Enter Monad transaction hash (0x...)"
                value={txHash}
                onChange={(e) => {
                  setTxHash(e.target.value);
                  setCredentialId('');
                }}
                className="font-mono"
                data-testid="input-tx-hash"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="verifier-email">Your Email (Optional)</Label>
              <Input
                id="verifier-email"
                type="email"
                placeholder="your@email.com"
                value={verifierEmail}
                onChange={(e) => setVerifierEmail(e.target.value)}
                data-testid="input-verifier-email"
              />
              <p className="text-xs text-muted-foreground">
                Logged in the verification history for audit purposes
              </p>
            </div>

            <Button
              type="submit"
              className="w-full gap-2"
              disabled={verifyMutation.isPending || (!credentialId && !txHash)}
              data-testid="button-verify"
            >
              <Search className="h-4 w-4" />
              {verifyMutation.isPending ? 'Verifying on Monad...' : 'Verify Credential'}
            </Button>
          </form>
        </Card>

        {/* Results */}
        {verifyMutation.data && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Card className="p-8">
              {/* Big status banner */}
              <VerifiedBanner status={verifyMutation.data.status} />

              {verifyMutation.data.credential && (
                <div className="space-y-6">
                  {/* Credential title */}
                  <div className="text-center pb-4 border-b border-border">
                    <h3 className="text-xl font-bold">{verifyMutation.data.credential.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{verifyMutation.data.credential.credentialType}</p>
                  </div>

                  {/* Key details grid */}
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Issued By</div>
                      <div className="font-semibold">{verifyMutation.data.credential.organizationName}</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Recipient</div>
                      <div className="font-semibold">{verifyMutation.data.credential.recipientName}</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Issued</div>
                      <div className="font-medium">
                        {format(new Date(verifyMutation.data.credential.issuedAt), 'MMMM d, yyyy')}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Credential ID</div>
                      <div className="font-mono font-medium">#{verifyMutation.data.credential.id ?? credentialId}</div>
                    </div>
                    {verifyMutation.data.credential.expiresAt && (
                      <div className="space-y-1">
                        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Expires</div>
                        <div className="font-medium">
                          {format(new Date(verifyMutation.data.credential.expiresAt), 'MMMM d, yyyy')}
                        </div>
                      </div>
                    )}
                    {verifyMutation.data.credential.skills && (
                      <div className="space-y-1">
                        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Skills</div>
                        <div className="font-medium">{verifyMutation.data.credential.skills}</div>
                      </div>
                    )}
                  </div>

                  {/* Revoke info */}
                  {verifyMutation.data.credential.status === 'revoked' && verifyMutation.data.credential.revokedAt && (
                    <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                      <div className="text-sm font-semibold text-destructive mb-1">
                        Revoked on {format(new Date(verifyMutation.data.credential.revokedAt), 'MMMM d, yyyy')}
                      </div>
                      {verifyMutation.data.credential.revokeReason && (
                        <div className="text-sm text-muted-foreground">
                          Reason: {verifyMutation.data.credential.revokeReason}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Blockchain section */}
                  <div className="space-y-4 pt-4 border-t border-border">
                    <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Blockchain Proof</h4>
                    <div>
                      <div className="text-xs text-muted-foreground mb-2">Transaction Hash</div>
                      <BlockchainHash hash={verifyMutation.data.credential.blockchainTxHash} truncate={false} />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground mb-2">Recipient Wallet</div>
                      <WalletAddress address={verifyMutation.data.credential.recipientWallet} />
                    </div>
                    <a
                      href={EXPLORER_TX_URL(verifyMutation.data.credential.blockchainTxHash)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                      data-testid="link-view-explorer"
                    >
                      <ExternalLink className="h-4 w-4" />
                      View on Monad Explorer
                    </a>
                  </div>
                </div>
              )}
            </Card>
          </motion.div>
        )}

        {verifyMutation.isError && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Card className="p-8">
              <div className="flex flex-col items-center justify-center py-4 rounded-xl bg-muted border-2 border-border mb-4">
                <XCircle className="h-12 w-12 text-muted-foreground mb-3" />
                <div className="text-3xl font-black tracking-wide text-muted-foreground">NOT FOUND</div>
              </div>
              <p className="text-center text-muted-foreground text-sm">
                No credential found with this ID or transaction hash. Please check your input and try again.
              </p>
            </Card>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  );
}
