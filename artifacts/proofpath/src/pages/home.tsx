import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Shield, CheckCircle2, Lock, Zap, ArrowRight, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { useGetDashboardStats, useVerifyCredential } from '@workspace/api-client-react';
import { StatusBadge } from '@/components/status-badge';
import { BlockchainHash } from '@/components/blockchain-hash';

export default function Home() {
  const [verifyInput, setVerifyInput] = useState('');
  const { data: stats } = useGetDashboardStats();
  const verifyMutation = useVerifyCredential();

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!verifyInput.trim()) return;

    const isNumeric = /^\d+$/.test(verifyInput.trim());
    verifyMutation.mutate({
      data: isNumeric
        ? { credentialId: parseInt(verifyInput.trim(), 10) }
        : { txHash: verifyInput.trim() },
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="border-b border-border">
        <div className="container mx-auto px-8 py-20 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
              <Zap className="h-4 w-4" />
              Powered by Monad Blockchain
            </div>
            <h1 className="text-6xl font-bold tracking-tight">
              Blockchain Credential
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Verification
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Issue tamper-resistant credentials on-chain. Verify instantly. No more fragmented, manual credential checks.
            </p>
            <div className="flex items-center justify-center gap-4 pt-4">
              <Link href="/dashboard">
                <Button size="lg" className="gap-2 glow-primary">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/verify">
                <Button size="lg" variant="outline">
                  Verify Credential
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      {stats && (
        <section className="border-b border-border bg-card/30">
          <div className="container mx-auto px-8 py-16 max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-4 gap-8"
            >
              <div className="text-center space-y-2">
                <div className="text-4xl font-bold text-primary">{stats.totalCredentials.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Credentials Issued</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-4xl font-bold text-secondary">{stats.totalVerifications.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Verifications</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-4xl font-bold text-accent">{stats.totalOrganizations.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Organizations</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-4xl font-bold text-foreground">{stats.activeCredentials.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Active Credentials</div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* How It Works */}
      <section className="border-b border-border">
        <div className="container mx-auto px-8 py-20 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center space-y-4 mb-12"
          >
            <h2 className="text-4xl font-bold">How It Works</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Three steps to immutable credential verification
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Issue Credentials',
                description: 'Organizations issue credentials on the Monad blockchain with cryptographic proof of authenticity.',
                delay: 0.4,
              },
              {
                icon: Lock,
                title: 'Immutable Storage',
                description: 'Credentials are stored on-chain with tamper-proof records. Every change is permanently tracked.',
                delay: 0.5,
              },
              {
                icon: CheckCircle2,
                title: 'Instant Verification',
                description: 'Anyone can verify a credential in seconds using the transaction hash or credential ID.',
                delay: 0.6,
              },
            ].map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: step.delay }}
              >
                <Card className="p-6 h-full border-border/50 hover:border-primary/30 transition-colors">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10 border border-primary/20">
                        <step.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="text-2xl font-bold text-muted-foreground">{(index + 1).toString().padStart(2, '0')}</div>
                    </div>
                    <h3 className="text-xl font-semibold">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Verification Widget */}
      <section className="py-20">
        <div className="container mx-auto px-8 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold">Quick Verification</h2>
              <p className="text-muted-foreground">
                Enter a credential ID or transaction hash to verify
              </p>
            </div>
            <Card className="p-6 border-border/50">
              <form onSubmit={handleVerify} className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Credential ID or Transaction Hash"
                    value={verifyInput}
                    onChange={(e) => setVerifyInput(e.target.value)}
                    className="pl-10"
                    data-testid="input-verify"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full"
                  disabled={verifyMutation.isPending}
                  data-testid="button-verify"
                >
                  {verifyMutation.isPending ? 'Verifying...' : 'Verify Credential'}
                </Button>
              </form>
              {verifyMutation.data && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-6 pt-6 border-t border-border space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Status</span>
                    <StatusBadge status={verifyMutation.data.status} />
                  </div>
                  <p className="text-sm text-muted-foreground">{verifyMutation.data.message}</p>
                  {verifyMutation.data.credential && (
                    <div className="space-y-3 pt-2">
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Credential</div>
                        <div className="text-sm font-medium">{verifyMutation.data.credential.title}</div>
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Transaction Hash</div>
                        <BlockchainHash hash={verifyMutation.data.credential.blockchainTxHash} />
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
              {verifyMutation.isError && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-4 p-3 bg-destructive/10 border border-destructive/20 rounded text-sm text-destructive"
                >
                  Verification failed. Please check your input and try again.
                </motion.div>
              )}
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
