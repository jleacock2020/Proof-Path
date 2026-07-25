import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { useQueryClient } from '@tanstack/react-query';
import { DashboardLayout } from '@/layouts/dashboard-layout';
import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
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
  useListOrganizations,
  useCreateOrganization,
  getListOrganizationsQueryKey,
} from '@workspace/api-client-react';
import { Building2, Plus, CheckCircle2, Loader2 } from 'lucide-react';

export default function Organizations() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    walletAddress: '',
    logoUrl: '',
    website: '',
  });

  const { data: organizations, isLoading } = useListOrganizations();
  const createMutation = useCreateOrganization();

  const handleCreate = () => {
    if (!formData.name || !formData.walletAddress) {
      toast({
        title: 'Missing fields',
        description: 'Name and wallet address are required',
        variant: 'destructive',
      });
      return;
    }

    createMutation.mutate(
      {
        data: {
          name: formData.name,
          description: formData.description || undefined,
          walletAddress: formData.walletAddress,
          logoUrl: formData.logoUrl || undefined,
          website: formData.website || undefined,
        },
      },
      {
        onSuccess: () => {
          toast({
            title: 'Organization created',
            description: `${formData.name} has been successfully registered`,
          });
          queryClient.invalidateQueries({ queryKey: getListOrganizationsQueryKey() });
          setCreateDialogOpen(false);
          setFormData({
            name: '',
            description: '',
            walletAddress: '',
            logoUrl: '',
            website: '',
          });
        },
        onError: () => {
          toast({
            title: 'Failed to create organization',
            description: 'Please try again',
            variant: 'destructive',
          });
        },
      }
    );
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Organizations"
        description="Manage credential-issuing organizations"
        action={
          <Button
            onClick={() => setCreateDialogOpen(true)}
            className="gap-2"
            data-testid="button-create-organization"
          >
            <Plus className="h-4 w-4" />
            Register Organization
          </Button>
        }
      />

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="h-48 animate-pulse bg-card/50" />
          ))}
        </div>
      ) : organizations && organizations.length > 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {organizations.map((org, index) => (
            <motion.div
              key={org.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Link href={`/organizations/${org.id}`}>
                <Card
                  className="p-6 h-full hover:border-primary/30 transition-colors cursor-pointer"
                  data-testid={`organization-card-${org.id}`}
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 border border-primary/20">
                          <Building2 className="h-6 w-6 text-primary" />
                        </div>
                        {org.verified && (
                          <CheckCircle2 className="h-5 w-5 text-secondary" />
                        )}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">{org.name}</h3>
                      {org.description && (
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {org.description}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Wallet Address</div>
                        <WalletAddress address={org.walletAddress} />
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-border/50">
                        <div className="text-xs text-muted-foreground">Credentials Issued</div>
                        <div className="text-sm font-bold text-primary">{org.credentialCount}</div>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <Card className="p-12">
          <div className="text-center text-muted-foreground">
            <Building2 className="h-16 w-16 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium mb-2">No organizations registered</p>
            <p className="text-sm mb-4">Register your first organization to start issuing credentials</p>
            <Button onClick={() => setCreateDialogOpen(true)}>Register Organization</Button>
          </div>
        </Card>
      )}

      {/* Create Dialog */}
      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Register Organization</DialogTitle>
            <DialogDescription>
              Add a new organization to the blockchain credential platform
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="org-name">
                Organization Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="org-name"
                placeholder="TechCorp Training Institute"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                data-testid="input-org-name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="org-wallet">
                Wallet Address <span className="text-destructive">*</span>
              </Label>
              <Input
                id="org-wallet"
                placeholder="0x..."
                value={formData.walletAddress}
                onChange={(e) => setFormData({ ...formData, walletAddress: e.target.value })}
                className="font-mono"
                data-testid="input-org-wallet"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="org-description">Description</Label>
              <Textarea
                id="org-description"
                placeholder="Professional training and certification provider..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                data-testid="input-org-description"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="org-website">Website</Label>
                <Input
                  id="org-website"
                  placeholder="https://example.com"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  data-testid="input-org-website"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="org-logo">Logo URL</Label>
                <Input
                  id="org-logo"
                  placeholder="https://example.com/logo.png"
                  value={formData.logoUrl}
                  onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                  data-testid="input-org-logo"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setCreateDialogOpen(false)}
              data-testid="button-cancel-org"
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreate}
              disabled={createMutation.isPending}
              data-testid="button-submit-org"
            >
              {createMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Register Organization
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
