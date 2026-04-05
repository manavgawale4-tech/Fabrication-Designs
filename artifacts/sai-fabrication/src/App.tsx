import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import Products from "@/pages/Products";
import ProductDetail from "@/pages/ProductDetail";
import Cart from "@/pages/Cart";
import Login from "@/pages/Login";
import Contact from "@/pages/Contact";
import Admin1Dashboard from "@/pages/Admin1Dashboard";
import Admin2Dashboard from "@/pages/Admin2Dashboard";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

const ADMIN_ROUTES = ["/admin/admin1", "/admin/admin2"];

function isAdminRoute(path: string) {
  return ADMIN_ROUTES.some(r => path.startsWith(r));
}

function Layout({ children }: { children: React.ReactNode }) {
  const path = window.location.pathname;
  const isAdmin = isAdminRoute(path);
  const isLogin = path === "/login" || path.includes("/login");

  if (isAdmin) return <>{children}</>;

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">{children}</main>
      {!isLogin && <Footer />}
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/products" component={Products} />
      <Route path="/products/:id">
        {(params) => <ProductDetail id={params.id ?? "1"} />}
      </Route>
      <Route path="/cart" component={Cart} />
      <Route path="/login" component={Login} />
      <Route path="/contact" component={Contact} />
      <Route path="/admin/admin1" component={Admin1Dashboard} />
      <Route path="/admin/admin2" component={Admin2Dashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <CartProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Layout>
              <Router />
            </Layout>
          </WouterRouter>
          <Toaster />
        </CartProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
