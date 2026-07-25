import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useLocation } from 'wouter';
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
import { Loader2 } from 'lucide-react';

const CREDENTIAL_TYPES = [
  'Certificate',
  'Course Completion',
  'Professional Training',
  'Badge',
  'License',
];

export default function IssueCredential() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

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
          toast({
            title: 'Credential issued',
            description: `Successfully issued credential to ${credential.recipientName}`,
          });
          queryClient.invalidateQueries({ queryKey: getGetRecentCredentialsQueryKey() });
          queryClient.invalidateQueries({ queryKey: getListCredentialsQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetDashboardStatsQueryKey() });
          setLocation(`/credentials/${credential.id}`);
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
              {issueCredentialMutation.isPending && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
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
