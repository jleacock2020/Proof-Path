import { useParams } from 'wouter';
import { Link } from 'wouter';
import { DashboardLayout } from '@/layouts/dashboard-layout';
import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatCard } from '@/components/stat-card';
import { WalletAddress } from '@/components/wallet-address';
import { StatusBadge } from '@/components/status-badge';
import { BlockchainHash } from '@/components/blockchain-hash';
import {
  useGetOrganization,
  useGetOrganizationStats,
  useListCredentials,
  getGetOrganizationQueryKey,
  getGetOrganizationStatsQueryKey,
} from '@workspace/api-client-react';
import { ArrowLeft, FileCheck, ShieldCheck, XCircle, CheckCircle2, ExternalLink, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import { motion } from 'framer-motion';

export default function OrganizationDetail() {
  const params = useParams();
  const orgId = params.id ? parseInt(params.id, 10) : 0;

  const { data: organization, isLoading: orgLoading } = useGetOrganization(orgId, {
    query: {
      enabled: !!orgId,
      queryKey: getGetOrganizationQueryKey(orgId),
    },
  });

  const { data: stats, isLoading: statsLoading } = useGetOrganizationStats(orgId, {
    query: {
      enabled: !!orgId,
      queryKey: getGetOrganizationStatsQueryKey(orgId),
    },
  });

  const { data: credentials, isLoading: credsLoading } = useListCredentials({ organizationId: orgId });

  if (orgLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </DashboardLayout>
    );
  }

  if (!organization) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-muted-foreground">Organization not found</p>
          <Link href="/organizations">
            <Button className="mt-4">Back to Organizations</Button>
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="mb-6">
        <Link href="/organizations">
          <Button variant="ghost" size="sm" className="gap-2" data-testid="button-back">
            <ArrowLeft className="h-4 w-4" />
            Back to Organizations
          </Button>
        </Link>
      </div>

      <PageHeader title={organization.name} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Organization Info Card */}
        <Card className="lg:col-span-2 p-6">
          <div className="space-y-6">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-bold">{organization.name}</h2>
                  {organization.verified && (
                    <CheckCircle2 className="h-6 w-6 text-secondary" />
                  )}
                </div>
                {organization.description && (
                  <p className="text-muted-foreground">{organization.description}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="text-sm text-muted-foreground mb-2">Wallet Address</div>
                <WalletAddress address={organization.walletAddress} />
              </div>
              {organization.website && (
                <div>
                  <div className="text-sm text-muted-foreground mb-2">Website</div>
                  <a
                    href={organization.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline flex items-center gap-1"
                  >
                    {organization.website}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              )}
              <div>
                <div className="text-sm text-muted-foreground mb-2">Registered</div>
                <div className="font-medium">{format(new Date(organization.createdAt), 'PPP')}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-2">Status</div>
                <div className="font-medium">
                  {organization.verified ? (
                    <span className="text-secondary">Verified</span>
                  ) : (
                    <span className="text-muted-foreground">Unverified</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Quick Stats */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Quick Stats</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Total Issued</span>
              <span className="text-2xl font-bold">{organization.credentialCount}</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Detailed Stats */}
      {statsLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="h-32 animate-pulse bg-card/50" />
          ))}
        </div>
      ) : stats ? (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Issued"
            value={stats.totalIssued}
            icon={FileCheck}
            delay={0}
          />
          <StatCard
            title="Active"
            value={stats.activeCredentials}
            icon={ShieldCheck}
            delay={0.1}
          />
          <StatCard
            title="Revoked"
            value={stats.revokedCredentials}
            icon={XCircle}
            delay={0.2}
          />
          <StatCard
            title="Total Verifications"
            value={stats.totalVerifications}
            icon={CheckCircle2}
            delay={0.3}
          />
        </div>
      ) : null}

      {/* Credentials Issued */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-6">Credentials Issued</h2>
        {credsLoading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-24 rounded bg-muted/30 animate-pulse" />
            ))}
          </div>
        ) : credentials && credentials.length > 0 ? (
          <div className="space-y-4">
            {credentials.map((credential, index) => (
              <motion.div
                key={credential.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Link href={`/credentials/${credential.id}`}>
                  <div
                    className="p-4 rounded-lg border border-border/50 hover:border-primary/30 transition-colors cursor-pointer"
                    data-testid={`credential-card-${credential.id}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-medium">{credential.title}</h3>
                          <StatusBadge status={credential.status} />
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Issued to {credential.recipientName}
                        </p>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {format(new Date(credential.issuedAt), 'MMM d, yyyy')}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground mb-1">Transaction Hash</div>
                      <BlockchainHash hash={credential.blockchainTxHash} />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <FileCheck className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>No credentials issued yet</p>
          </div>
        )}
      </Card>
    </DashboardLayout>
  );
}
