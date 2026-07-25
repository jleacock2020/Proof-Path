import { useState } from 'react';
import { motion } from 'framer-motion';
import { useQueryClient } from '@tanstack/react-query';
import { DashboardLayout } from '@/layouts/dashboard-layout';
import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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
  useListRecipients,
  useCreateRecipient,
  getListRecipientsQueryKey,
} from '@workspace/api-client-react';
import { Users, Plus, Loader2 } from 'lucide-react';
import { format } from 'date-fns';

export default function Recipients() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    walletAddress: '',
  });

  const { data: recipients, isLoading } = useListRecipients();
  const createMutation = useCreateRecipient();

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
          email: formData.email || undefined,
          walletAddress: formData.walletAddress,
        },
      },
      {
        onSuccess: () => {
          toast({
            title: 'Recipient created',
            description: `${formData.name} has been successfully registered`,
          });
          queryClient.invalidateQueries({ queryKey: getListRecipientsQueryKey() });
          setCreateDialogOpen(false);
          setFormData({
            name: '',
            email: '',
            walletAddress: '',
          });
        },
        onError: () => {
          toast({
            title: 'Failed to create recipient',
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
        title="Recipients"
        description="Manage credential recipients"
        action={
          <Button
            onClick={() => setCreateDialogOpen(true)}
            className="gap-2"
            data-testid="button-create-recipient"
          >
            <Plus className="h-4 w-4" />
            Register Recipient
          </Button>
        }
      />

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="h-24 animate-pulse bg-card/50" />
          ))}
        </div>
      ) : recipients && recipients.length > 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 gap-4"
        >
          {recipients.map((recipient, index) => (
            <motion.div
              key={recipient.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card className="p-6" data-testid={`recipient-card-${recipient.id}`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1 space-y-3">
                    <div>
                      <h3 className="text-lg font-semibold mb-1">{recipient.name}</h3>
                      {recipient.email && (
                        <p className="text-sm text-muted-foreground">{recipient.email}</p>
                      )}
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground mb-1">Wallet Address</div>
                      <WalletAddress address={recipient.walletAddress} />
                    </div>
                    <div className="flex items-center gap-6 text-sm">
                      <div>
                        <span className="text-muted-foreground">Credentials: </span>
                        <span className="font-bold text-primary">{recipient.credentialCount}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Registered: </span>
                        <span className="font-medium">{format(new Date(recipient.createdAt), 'MMM d, yyyy')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <Card className="p-12">
          <div className="text-center text-muted-foreground">
            <Users className="h-16 w-16 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium mb-2">No recipients registered</p>
            <p className="text-sm mb-4">Register your first recipient to start issuing credentials</p>
            <Button onClick={() => setCreateDialogOpen(true)}>Register Recipient</Button>
          </div>
        </Card>
      )}

      {/* Create Dialog */}
      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Register Recipient</DialogTitle>
            <DialogDescription>
              Add a new recipient to receive credentials
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="recipient-name">
                Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="recipient-name"
                placeholder="John Smith"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                data-testid="input-recipient-name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="recipient-email">Email</Label>
              <Input
                id="recipient-email"
                type="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                data-testid="input-recipient-email"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="recipient-wallet">
                Wallet Address <span className="text-destructive">*</span>
              </Label>
              <Input
                id="recipient-wallet"
                placeholder="0x..."
                value={formData.walletAddress}
                onChange={(e) => setFormData({ ...formData, walletAddress: e.target.value })}
                className="font-mono"
                data-testid="input-recipient-wallet"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setCreateDialogOpen(false)}
              data-testid="button-cancel-recipient"
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreate}
              disabled={createMutation.isPending}
              data-testid="button-submit-recipient"
            >
              {createMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Register Recipient
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
