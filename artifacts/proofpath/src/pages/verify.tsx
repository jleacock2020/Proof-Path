import { useState } from 'react';
import { motion } from 'framer-motion';
import { DashboardLayout } from '@/layouts/dashboard-layout';
import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { StatusBadge } from '@/components/status-badge';
import { BlockchainHash } from '@/components/blockchain-hash';
import { WalletAddress } from '@/components/wallet-address';
import { useVerifyCredential } from '@workspace/api-client-react';
import { Search, ShieldCheck, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';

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

  const getStatusIcon = () => {
    if (!verifyMutation.data) return null;

    switch (verifyMutation.data.status) {
      case 'active':
        return <CheckCircle2 className="h-16 w-16 text-secondary" />;
      case 'revoked':
        return <XCircle className="h-16 w-16 text-destructive" />;
      case 'expired':
        return <AlertCircle className="h-16 w-16 text-muted-foreground" />;
      default:
        return <XCircle className="h-16 w-16 text-muted-foreground" />;
    }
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
                Enter a credential ID or transaction hash
              </p>
            </div>
          </div>

          <form onSubmit={handleVerify} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="credential-id">Credential ID</Label>
              <Input
                id="credential-id"
                placeholder="Enter credential ID (e.g., 123)"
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
                This will be recorded in the verification history
              </p>
            </div>

            <Button
              type="submit"
              className="w-full gap-2"
              disabled={verifyMutation.isPending || (!credentialId && !txHash)}
              data-testid="button-verify"
            >
              <Search className="h-4 w-4" />
              {verifyMutation.isPending ? 'Verifying...' : 'Verify Credential'}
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
              <div className="text-center space-y-4 mb-8">
                {getStatusIcon()}
                <div>
                  <h3 className="text-2xl font-bold mb-2">
                    {verifyMutation.data.valid ? 'Credential Verified' : 'Verification Failed'}
                  </h3>
                  <p className="text-muted-foreground">{verifyMutation.data.message}</p>
                </div>
                <StatusBadge status={verifyMutation.data.status} />
              </div>

              {verifyMutation.data.credential && (
                <div className="space-y-6 pt-6 border-t border-border">
                  <div>
                    <h4 className="font-semibold mb-4">Credential Details</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">Title</div>
                        <div className="font-medium">{verifyMutation.data.credential.title}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">Type</div>
                        <div className="font-medium">{verifyMutation.data.credential.credentialType}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">Recipient</div>
                        <div className="font-medium">{verifyMutation.data.credential.recipientName}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">Organization</div>
                        <div className="font-medium">{verifyMutation.data.credential.organizationName}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">Issued</div>
                        <div className="font-medium">
                          {format(new Date(verifyMutation.data.credential.issuedAt), 'PPP')}
                        </div>
                      </div>
                      {verifyMutation.data.credential.expiresAt && (
                        <div>
                          <div className="text-sm text-muted-foreground mb-1">Expires</div>
                          <div className="font-medium">
                            {format(new Date(verifyMutation.data.credential.expiresAt), 'PPP')}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {verifyMutation.data.credential.description && (
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Description</div>
                      <p className="text-sm">{verifyMutation.data.credential.description}</p>
                    </div>
                  )}

                  {verifyMutation.data.credential.skills && (
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Skills</div>
                      <p className="text-sm">{verifyMutation.data.credential.skills}</p>
                    </div>
                  )}

                  <div>
                    <h4 className="font-semibold mb-4">Blockchain Information</h4>
                    <div className="space-y-4">
                      <div>
                        <div className="text-sm text-muted-foreground mb-2">Transaction Hash</div>
                        <BlockchainHash hash={verifyMutation.data.credential.blockchainTxHash} truncate={false} />
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground mb-2">Recipient Wallet</div>
                        <WalletAddress address={verifyMutation.data.credential.recipientWallet} />
                      </div>
                    </div>
                  </div>

                  {verifyMutation.data.credential.status === 'revoked' && verifyMutation.data.credential.revokedAt && (
                    <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                      <div className="text-sm font-medium text-destructive mb-1">
                        This credential was revoked on {format(new Date(verifyMutation.data.credential.revokedAt), 'PPP')}
                      </div>
                      {verifyMutation.data.credential.revokeReason && (
                        <div className="text-sm text-muted-foreground">
                          Reason: {verifyMutation.data.credential.revokeReason}
                        </div>
                      )}
                    </div>
                  )}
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
            <Card className="p-8 border-destructive/50">
              <div className="text-center space-y-4">
                <XCircle className="h-16 w-16 text-destructive mx-auto" />
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-destructive">Verification Failed</h3>
                  <p className="text-muted-foreground">
                    Unable to verify the credential. Please check your input and try again.
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  );
}
