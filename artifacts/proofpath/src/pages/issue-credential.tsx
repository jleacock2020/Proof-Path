import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useLocation, Link } from 'wouter';
import { DashboardLayout } from '@/layouts/dashboard-layout';
import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import {
  useListOrganizations,
  useListRecipients,
  useIssueCredential,
  getGetRecentCredentialsQueryKey,
  getListCredentialsQueryKey,
  getGetDashboardStatsQueryKey,
} from '@workspace/api-client-react';
import { Loader2, CheckCircle2, ExternalLink, Copy, ArrowRight } from 'lucide-react';
import { BlockchainHash } from '@/components/blockchain-hash';
import { EXPLORER_TX_URL } from '@/lib/wagmi';
import { motion } from 'framer-motion';

const CREDENTIAL_TYPES = [
  'Certificate',
  'Course Completion',
  'Professional Training',
  'Badge',
  'License',
];

interface IssuedResult {
  id: number;
  title: string;
  recipientName: string;
  blockchainTxHash: string;
}

export default function IssueCredential() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [issuedResult, setIssuedResult] = useState<IssuedResult | null>(null);
  const [copied, setCopied] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    credentialType: '',
    organizationId: '',
    recipientId: '',
    skills: '',
    grade: '',
    expiresAt: '',
  });

  const { data: organizations, isLoading: orgsLoading } = useListOrganizations();
  const { data: recipients, isLoading: recipientsLoading } = useListRecipients();
  const issueCredentialMutation = useIssueCredential();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.credentialType || !formData.organizationId || !formData.recipientId) {
      toast({
        title: 'Missing fields',
        description: 'Please fill in all required fields',
        variant: 'destructive',
      });
      return;
    }

    issueCredentialMutation.mutate(
      {
        data: {
          title: formData.title,
          description: formData.description || undefined,
          credentialType: formData.credentialType,
          organizationId: parseInt(formData.organizationId, 10),
          recipientId: parseInt(formData.recipientId, 10),
          skills: formData.skills || undefined,
          grade: formData.grade || undefined,
          expiresAt: formData.expiresAt || undefined,
        },
      },
      {
        onSuccess: (credential) => {
          queryClient.invalidateQueries({ queryKey: getGetRecentCredentialsQueryKey() });
          queryClient.invalidateQueries({ queryKey: getListCredentialsQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetDashboardStatsQueryKey() });
          setIssuedResult({
            id: credential.id,
            title: credential.title,
            recipientName: credential.recipientName,
            blockchainTxHash: credential.blockchainTxHash,
          });
        },
        onError: () => {
          toast({
            title: 'Failed to issue credential',
            description: 'Please try again',
            variant: 'destructive',
          });
        },
      }
    );
  };

  const copyTxHash = () => {
    if (issuedResult?.blockchainTxHash) {
      navigator.clipboard.writeText(issuedResult.blockchainTxHash);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Success state — shown after credential is issued
  if (issuedResult) {
    return (
      <DashboardLayout>
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <Card className="p-8 border-secondary/30">
              {/* Success banner */}
              <div className="flex flex-col items-center text-center mb-8">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-secondary/10 border border-secondary/20 mb-4">
                  <CheckCircle2 className="h-8 w-8 text-secondary" />
                </div>
                <h2 className="text-2xl font-bold mb-1">Credential Successfully Issued</h2>
                <p className="text-muted-foreground">
                  <span className="font-medium text-foreground">{issuedResult.title}</span>
                  {' '}has been anchored to the Monad blockchain and issued to{' '}
                  <span className="font-medium text-foreground">{issuedResult.recipientName}</span>.
                </p>
              </div>

              {/* Blockchain confirmation */}
              <div className="space-y-4 pt-6 border-t border-border">
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-2 w-2 rounded-full bg-secondary animate-pulse" />
                  <span className="text-sm font-semibold text-secondary">Confirmed on Monad Testnet</span>
                </div>

                <div className="space-y-2">
                  <div className="text-sm text-muted-foreground">Transaction Hash</div>
                  <div className="flex items-center gap-2">
                    <BlockchainHash hash={issuedResult.blockchainTxHash} truncate={false} />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 flex-shrink-0"
                      onClick={copyTxHash}
                      title="Copy hash"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                  {copied && <p className="text-xs text-secondary">Copied to clipboard</p>}
                </div>

                <div className="space-y-2">
                  <div className="text-sm text-muted-foreground">Credential ID</div>
                  <code className="font-mono font-medium">#{issuedResult.id}</code>
                </div>

                <a
                  href={EXPLORER_TX_URL(issuedResult.blockchainTxHash)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-primary hover:underline"
                  data-testid="link-view-explorer"
                >
                  <ExternalLink className="h-4 w-4" />
                  View on Monad Explorer
                </a>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mt-8">
                <Link href={`/credentials/${issuedResult.id}`} className="flex-1">
                  <Button className="w-full gap-2" data-testid="button-view-credential">
                    View Credential
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  onClick={() => {
                    setIssuedResult(null);
                    setFormData({
                      title: '',
                      description: '',
                      credentialType: '',
                      organizationId: '',
                      recipientId: '',
                      skills: '',
                      grade: '',
                      expiresAt: '',
                    });
                    issueCredentialMutation.reset();
                  }}
                  data-testid="button-issue-another"
                >
                  Issue Another
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </DashboardLayout>
    );
  }

  // Loading state while waiting for blockchain confirmation
  if (issueCredentialMutation.isPending) {
    return (
      <DashboardLayout>
        <div className="max-w-2xl mx-auto">
          <Card className="p-8">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 border border-primary/20">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-bold mb-1">Waiting for Monad confirmation...</h2>
                <p className="text-muted-foreground text-sm">
                  Your credential is being anchored to the Monad blockchain. This takes just a moment.
                </p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-xs text-primary font-medium">
                <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                Transaction in progress
              </div>
            </div>
          </Card>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <PageHeader
        title="Issue Credential"
        description="Create a new blockchain-verified credential"
      />

      <Card className="max-w-3xl p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Organization */}
          <div className="space-y-2">
            <Label htmlFor="organization">
              Organization <span className="text-destructive">*</span>
            </Label>
            <Select
              value={formData.organizationId}
              onValueChange={(value) => setFormData({ ...formData, organizationId: value })}
            >
              <SelectTrigger id="organization" data-testid="select-organization">
                <SelectValue placeholder="Select organization" />
              </SelectTrigger>
              <SelectContent>
                {orgsLoading ? (
                  <SelectItem value="loading" disabled>
                    Loading organizations...
                  </SelectItem>
                ) : organizations && organizations.length > 0 ? (
                  organizations.map((org) => (
                    <SelectItem key={org.id} value={org.id.toString()}>
                      {org.name}
                    </SelectItem>
                  ))
                ) : (
                  <SelectItem value="none" disabled>
                    No organizations found
                  </SelectItem>
                )}
              </SelectContent>
            </Select>
          </div>

          {/* Recipient */}
          <div className="space-y-2">
            <Label htmlFor="recipient">
              Recipient <span className="text-destructive">*</span>
            </Label>
            <Select
              value={formData.recipientId}
              onValueChange={(value) => setFormData({ ...formData, recipientId: value })}
            >
              <SelectTrigger id="recipient" data-testid="select-recipient">
                <SelectValue placeholder="Select recipient" />
              </SelectTrigger>
              <SelectContent>
                {recipientsLoading ? (
                  <SelectItem value="loading" disabled>
                    Loading recipients...
                  </SelectItem>
                ) : recipients && recipients.length > 0 ? (
                  recipients.map((recipient) => (
                    <SelectItem key={recipient.id} value={recipient.id.toString()}>
                      {recipient.name} ({recipient.email})
                    </SelectItem>
                  ))
                ) : (
                  <SelectItem value="none" disabled>
                    No recipients found
                  </SelectItem>
                )}
              </SelectContent>
            </Select>
          </div>

          {/* Credential Type */}
          <div className="space-y-2">
            <Label htmlFor="type">
              Credential Type <span className="text-destructive">*</span>
            </Label>
            <Select
              value={formData.credentialType}
              onValueChange={(value) => setFormData({ ...formData, credentialType: value })}
            >
              <SelectTrigger id="type" data-testid="select-type">
                <SelectValue placeholder="Select credential type" />
              </SelectTrigger>
              <SelectContent>
                {CREDENTIAL_TYPES.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">
              Title <span className="text-destructive">*</span>
            </Label>
            <Input
              id="title"
              placeholder="Advanced React Development"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              data-testid="input-title"
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Completed advanced training in React, including hooks, context, and performance optimization"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              data-testid="input-description"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Skills */}
            <div className="space-y-2">
              <Label htmlFor="skills">Skills</Label>
              <Input
                id="skills"
                placeholder="React, TypeScript, Testing"
                value={formData.skills}
                onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                data-testid="input-skills"
              />
            </div>

            {/* Grade */}
            <div className="space-y-2">
              <Label htmlFor="grade">Grade</Label>
              <Input
                id="grade"
                placeholder="A+"
                value={formData.grade}
                onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                data-testid="input-grade"
              />
            </div>
          </div>

          {/* Expiry Date */}
          <div className="space-y-2">
            <Label htmlFor="expiresAt">Expiration Date</Label>
            <Input
              id="expiresAt"
              type="date"
              value={formData.expiresAt}
              onChange={(e) => setFormData({ ...formData, expiresAt: e.target.value })}
              data-testid="input-expires"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <Button
              type="submit"
              disabled={issueCredentialMutation.isPending}
              className="flex-1"
              data-testid="button-submit"
            >
              Issue Credential
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setLocation('/credentials')}
              data-testid="button-cancel"
            >
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </DashboardLayout>
  );
}
