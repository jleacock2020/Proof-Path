import { Link, useLocation } from 'wouter';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  FileCheck,
  Building2,
  Users,
  ShieldCheck,
  Plus,
  Shield,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { WalletButton } from '@/components/wallet-button';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Issue Credential', href: '/issue', icon: Plus },
  { name: 'Credentials', href: '/credentials', icon: FileCheck },
  { name: 'Organizations', href: '/organizations', icon: Building2 },
  { name: 'Recipients', href: '/recipients', icon: Users },
  { name: 'Verify', href: '/verify', icon: ShieldCheck },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <div className="flex h-screen w-64 flex-col border-r border-border bg-card">
      <div className="flex h-16 items-center border-b border-border px-6">
        <Link href="/" className="flex items-center gap-2">
          <Shield className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold">ProofPath</span>
        </Link>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {navigation.map((item) => {
          const isActive = location === item.href || location.startsWith(item.href + '/');
          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant={isActive ? 'secondary' : 'ghost'}
                className={cn(
                  'w-full justify-start gap-3',
                  isActive && 'bg-primary/10 text-primary hover:bg-primary/20 border border-primary/20'
                )}
                data-testid={`nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </Button>
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-border p-4 space-y-3">
        <WalletButton />
        <div className="rounded-lg bg-muted/30 p-3 space-y-1">
          <p className="text-xs font-semibold text-primary">Powered by Monad</p>
          <p className="text-xs text-muted-foreground">
            High-performance EVM blockchain
          </p>
        </div>
      </div>
    </div>
  );
}
