import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { DashboardLayout } from '@/layouts/dashboard-layout';
import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StatusBadge } from '@/components/status-badge';
import { BlockchainHash } from '@/components/blockchain-hash';
import { useListCredentials } from '@workspace/api-client-react';
import { Search, Plus, FileCheck } from 'lucide-react';
import { format } from 'date-fns';

export default function Credentials() {
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');

  const { data: credentials, isLoading } = useListCredentials(
    statusFilter ? { status: statusFilter } : undefined
  );

  const filteredCredentials = credentials?.filter((cred) =>
    cred.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cred.recipientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cred.organizationName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <PageHeader
        title="Credentials"
        description="Manage all blockchain-verified credentials"
        action={
          <Link href="/issue">
            <Button className="gap-2" data-testid="button-issue-credential">
              <Plus className="h-4 w-4" />
              Issue Credential
            </Button>
          </Link>
        }
      />

      <div className="space-y-6">
        {/* Filters */}
        <Card className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search credentials..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search"
              />
            </div>
            <Tabs value={statusFilter} onValueChange={setStatusFilter}>
              <TabsList>
                <TabsTrigger value="" data-testid="tab-all">All</TabsTrigger>
                <TabsTrigger value="active" data-testid="tab-active">Active</TabsTrigger>
                <TabsTrigger value="revoked" data-testid="tab-revoked">Revoked</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </Card>

        {/* Credentials List */}
        {isLoading ? (
          <div className="grid grid-cols-1 gap-4">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="h-32 animate-pulse bg-card/50" />
            ))}
          </div>
        ) : filteredCredentials && filteredCredentials.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 gap-4"
          >
            {filteredCredentials.map((credential, index) => (
              <motion.div
                key={credential.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Link href={`/credentials/${credential.id}`}>
                  <Card
                    className="p-6 hover:border-primary/30 transition-colors cursor-pointer"
                    data-testid={`credential-card-${credential.id}`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold">{credential.title}</h3>
                          <StatusBadge status={credential.status} />
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span className="font-medium">{credential.credentialType}</span>
                          <span>•</span>
                          <span>ID: {credential.id}</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Recipient</div>
                        <div className="text-sm font-medium">{credential.recipientName}</div>
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Organization</div>
                        <div className="text-sm font-medium">{credential.organizationName}</div>
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Issued</div>
                        <div className="text-sm font-medium">
                          {format(new Date(credential.issuedAt), 'MMM d, yyyy')}
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="text-xs text-muted-foreground mb-1">Blockchain Transaction</div>
                      <BlockchainHash hash={credential.blockchainTxHash} />
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <Card className="p-12">
            <div className="text-center text-muted-foreground">
              <FileCheck className="h-16 w-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium mb-2">No credentials found</p>
              <p className="text-sm">
                {searchQuery || statusFilter
                  ? 'Try adjusting your filters'
                  : 'Issue your first credential to get started'}
              </p>
            </div>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
