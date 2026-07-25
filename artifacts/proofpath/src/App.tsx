import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { WalletProvider } from '@/contexts/wallet-context';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import Home from '@/pages/home';
import Dashboard from '@/pages/dashboard';
import IssueCredential from '@/pages/issue-credential';
import Credentials from '@/pages/credentials';
import CredentialDetail from '@/pages/credential-detail';
import Organizations from '@/pages/organizations';
import OrganizationDetail from '@/pages/organization-detail';
import Recipients from '@/pages/recipients';
import Verify from '@/pages/verify';

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/issue" component={IssueCredential} />
      <Route path="/credentials" component={Credentials} />
      <Route path="/credentials/:id" component={CredentialDetail} />
      <Route path="/organizations" component={Organizations} />
      <Route path="/organizations/:id" component={OrganizationDetail} />
      <Route path="/recipients" component={Recipients} />
      <Route path="/verify" component={Verify} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <WalletProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </WalletProvider>
  );
}

export default App;
