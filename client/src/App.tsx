import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Layout } from "@/components/Layout";

// Page Imports
import Home from "@/pages/Home";
import Products from "@/pages/Products";
import ProductDetail from "@/pages/ProductDetail";
import Reviews from "@/pages/Reviews";
import AuthPage from "@/pages/AuthPage";
import Admin from "@/pages/Admin";
import { FAQ, Rules, TOS, PrivacyPolicy, Impressum } from "@/pages/StaticPages";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/products" component={Products} />
        <Route path="/product/:id" component={ProductDetail} />
        <Route path="/reviews" component={Reviews} />
        <Route path="/auth" component={AuthPage} />
        <Route path="/admin" component={Admin} />
        
        {/* Static Pages */}
        <Route path="/faq" component={FAQ} />
        <Route path="/rules" component={Rules} />
        <Route path="/tos" component={TOS} />
        <Route path="/privacy" component={PrivacyPolicy} />
        <Route path="/impressum" component={Impressum} />
        
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
