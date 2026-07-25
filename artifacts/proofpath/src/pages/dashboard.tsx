import { FileCheck, Building2, Users, ShieldCheck, TrendingUp, Activity } from 'lucide-react';
import { DashboardLayout } from '@/layouts/dashboard-layout';
import { PageHeader } from '@/components/page-header';
import { StatCard } from '@/components/stat-card';
import { Card } from '@/components/ui/card';
import { StatusBadge } from '@/components/status-badge';
import { WalletAddress } from '@/components/wallet-address';
import { useGetDashboardStats, useGetDashboardActivity, useGetRecentCredentials } from '@workspace/api-client-react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { Link } from 'wouter';

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useGetDashboardStats();
  const { data: activity, isLoading: activityLoading } = useGetDashboardActivity();
  const { data: recentCredentials, isLoading: credentialsLoading } = useGetRecentCredentials();

  return (
    <DashboardLayout>
      <PageHeader
        title="Dashboard"
        description="Monitor your credential verification platform"
      />

      {/* Stats Grid */}
      {statsLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="h-32 animate-pulse bg-card/50" />
          ))}
        </div>
      ) : stats ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Credentials"
            value={stats.totalCredentials}
            icon={FileCheck}
            delay={0}
          />
          <StatCard
            title="Active Credentials"
            value={stats.activeCredentials}
            icon={ShieldCheck}
            delay={0.1}
          />
          <StatCard
            title="Organizations"
            value={stats.totalOrganizations}
            icon={Building2}
            delay={0.2}
          />
          <StatCard
            title="Verifications Today"
            value={stats.verificationsToday}
            icon={TrendingUp}
            trend={{ value: '+12%', positive: true }}
            delay={0.3}
          />
        </div>
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Credentials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Recent Credentials</h2>
              <Link href="/credentials">
                <a className="text-sm text-primary hover:underline" data-testid="link-view-all-credentials">
                  View All
                </a>
              </Link>
            </div>
            {credentialsLoading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-20 rounded bg-muted/30 animate-pulse" />
                ))}
              </div>
            ) : recentCredentials && recentCredentials.length > 0 ? (
              <div className="space-y-3">
                {recentCredentials.slice(0, 5).map((credential) => (
                  <Link key={credential.id} href={`/credentials/${credential.id}`}>
                    <div
                      className="p-4 rounded-lg border border-border/50 hover:border-primary/30 transition-colors cursor-pointer"
                      data-testid={`credential-card-${credential.id}`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium truncate">{credential.title}</h3>
                          <p className="text-sm text-muted-foreground">{credential.recipientName}</p>
                        </div>
                        <StatusBadge status={credential.status} />
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{credential.organizationName}</span>
                        <span>•</span>
                        <span>{format(new Date(credential.issuedAt), 'MMM d, yyyy')}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <FileCheck className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No credentials issued yet</p>
              </div>
            )}
          </Card>
        </motion.div>

        {/* Activity Feed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
        >
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-6">
              <Activity className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold">Activity Feed</h2>
            </div>
            {activityLoading ? (
              <div className="space-y-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-16 rounded bg-muted/30 animate-pulse" />
                ))}
              </div>
            ) : activity && activity.length > 0 ? (
              <div className="space-y-4">
                {activity.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 pb-4 border-b border-border/50 last:border-0 last:pb-0"
                    data-testid={`activity-item-${item.id}`}
                  >
                    <div className="flex-shrink-0 mt-1">
                      <div className="h-2 w-2 rounded-full bg-primary animate-pulse-glow" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {format(new Date(item.timestamp), 'MMM d, yyyy h:mm a')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Activity className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No recent activity</p>
              </div>
            )}
          </Card>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
