import { useState } from 'react';
import { useParams, useLocation } from 'wouter';
import { useQueryClient } from '@tanstack/react-query';
import { DashboardLayout } from '@/layouts/dashboard-layout';
import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { StatusBadge } from '@/components/status-badge';
import { BlockchainHash } from '@/components/blockchain-hash';
import { WalletAddress } from '@/components/wallet-address';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import {
  useGetCredential,
  useListVerifications,
  useRevokeCredential,
  getGetCredentialQueryKey,
  getListCredentialsQueryKey,
  getGetRecentCredentialsQueryKey,
} from '@workspace/api-client-react';
import { format } from 'date-fns';
import { ArrowLeft, XCircle, Loader2, ShieldCheck } from 'lucide-react';
import { Link } from 'wouter';

export default function CredentialDetail() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const credentialId = params.id ? parseInt(params.id, 10) : 0;

  const { data: credential, isLoading } = useGetCredential(credentialId, {
    query: {
      enabled: !!credentialId,
      queryKey: getGetCredentialQueryKey(credentialId),
    },
  });

  const { data: verifications } = useListVerifications({ credentialId });

  const [revokeDialogOpen, setRevokeDialogOpen] = useState(false);
  const [revokeReason, setRevokeReason] = useState('');

  const revokeMutation = useRevokeCredential();

  const handleRevoke = () => {
    if (!revokeReason.trim()) {
      toast({
        title: 'Reason required',
        description: 'Please provide a reason for revocation',
        variant: 'destructive',
      });
      return;
    }

    revokeMutation.mutate(
      {
        id: credentialId,
        data: { reason: revokeReason },
      },
      {
        onSuccess: () => {
          toast({
            title: 'Credential revoked',
            description: 'The credential has been successfully revoked',
          });
          queryClient.invalidateQueries({ queryKey: getGetCredentialQueryKey(credentialId) });
          queryClient.invalidateQueries({ queryKey: getListCredentialsQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetRecentCredentialsQueryKey() });
          setRevokeDialogOpen(false);
          setRevokeReason('');
        },
        onError: () => {
          toast({
            title: 'Revocation failed',
            description: 'Failed to revoke credential',
            variant: 'destructive',
          });
        },
      }
    );
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </DashboardLayout>
    );
  }

  if (!credential) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-muted-foreground">Credential not found</p>
          <Link href="/credentials">
            <Button className="mt-4">Back to Credentials</Button>
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="mb-6">
        <Link href="/credentials">
          <Button variant="ghost" size="sm" className="gap-2" data-testid="button-back">
            <ArrowLeft className="h-4 w-4" />
            Back to Credentials
          </Button>
        </Link>
      </div>

      <PageHeader
        title={credential.title}
        action={
          credential.status === 'active' && (
            <Button
              variant="destructive"
              onClick={() => setRevokeDialogOpen(true)}
              className="gap-2"
              data-testid="button-revoke"
            >
              <XCircle className="h-4 w-4" />
              Revoke Credential
            </Button>
          )
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Details */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <h2 className="text-xl font-semibold">Credential Details</h2>
                  <StatusBadge status={credential.status} />
                </div>
                {credential.description && (
                  <p className="text-muted-foreground">{credential.description}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Type</div>
                  <div className="font-medium">{credential.credentialType}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Credential ID</div>
                  <div className="font-mono font-medium">{credential.id}</div>
                </div>
                {credential.skills && (
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Skills</div>
                    <div className="font-medium">{credential.skills}</div>
                  </div>
                )}
                {credential.grade && (
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Grade</div>
                    <div className="font-medium">{credential.grade}</div>
                  </div>
                )}
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Issued</div>
                  <div className="font-medium">{format(new Date(credential.issuedAt), 'PPP')}</div>
                </div>
                {credential.expiresAt && (
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Expires</div>
                    <div className="font-medium">{format(new Date(credential.expiresAt), 'PPP')}</div>
                  </div>
                )}
              </div>

              {credential.status === 'revoked' && credential.revokedAt && (
                <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                  <div className="text-sm font-medium text-destructive mb-1">
                    Revoked on {format(new Date(credential.revokedAt), 'PPP')}
                  </div>
                  {credential.revokeReason && (
                    <div className="text-sm text-muted-foreground">Reason: {credential.revokeReason}</div>
                  )}
                </div>
              )}
            </div>
          </Card>

          {/* Blockchain Info */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Blockchain Information</h2>
            <div className="space-y-4">
              <div>
                <div className="text-sm text-muted-foreground mb-2">Transaction Hash</div>
                <BlockchainHash hash={credential.blockchainTxHash} truncate={false} />
              </div>
              {credential.blockchainTokenId && (
                <div>
                  <div className="text-sm text-muted-foreground mb-2">Token ID</div>
                  <code className="blockchain-hash px-3 py-2 bg-muted/30 rounded border border-accent/20">
                    {credential.blockchainTokenId}
                  </code>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Recipient Info */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Recipient</h3>
            <div className="space-y-3">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Name</div>
                <div className="font-medium">{credential.recipientName}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Wallet Address</div>
                <WalletAddress address={credential.recipientWallet} />
              </div>
            </div>
          </Card>

          {/* Organization Info */}
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Issuing Organization</h3>
            <div>
              <div className="text-sm text-muted-foreground mb-1">Name</div>
              <Link href={`/organizations/${credential.organizationId}`}>
                <a className="font-medium text-primary hover:underline" data-testid="link-organization">
                  {credential.organizationName}
                </a>
              </Link>
            </div>
          </Card>

          {/* Verification History */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck className="h-5 w-5 text-secondary" />
              <h3 className="font-semibold">Verification History</h3>
            </div>
            {verifications && verifications.length > 0 ? (
              <div className="space-y-3">
                {verifications.slice(0, 5).map((verification) => (
                  <div
                    key={verification.id}
                    className="pb-3 border-b border-border/50 last:border-0 last:pb-0"
                    data-testid={`verification-${verification.id}`}
                  >
                    <div className="text-sm font-medium">{verification.result}</div>
                    {verification.verifierEmail && (
                      <div className="text-xs text-muted-foreground">{verification.verifierEmail}</div>
                    )}
                    <div className="text-xs text-muted-foreground mt-1">
                      {format(new Date(verification.verifiedAt), 'MMM d, yyyy h:mm a')}
                    </div>
                  </div>
                ))}
                {verifications.length > 5 && (
                  <div className="text-xs text-muted-foreground text-center pt-2">
                    +{verifications.length - 5} more verifications
                  </div>
                )}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No verifications yet</p>
            )}
          </Card>
        </div>
      </div>

      {/* Revoke Dialog */}
      <Dialog open={revokeDialogOpen} onOpenChange={setRevokeDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Revoke Credential</DialogTitle>
            <DialogDescription>
              This action will permanently revoke the credential on the blockchain. Please provide a reason.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="reason">Reason for Revocation</Label>
              <Textarea
                id="reason"
                placeholder="Enter the reason for revoking this credential..."
                value={revokeReason}
                onChange={(e) => setRevokeReason(e.target.value)}
                rows={4}
                data-testid="input-revoke-reason"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setRevokeDialogOpen(false)}
              data-testid="button-cancel-revoke"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleRevoke}
              disabled={revokeMutation.isPending}
              data-testid="button-confirm-revoke"
            >
              {revokeMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Revoke Credential
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
