import { RouterProvider, createRouter, createRoute, createRootRoute, Outlet } from '@tanstack/react-router';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { VisitStudio } from './components/VisitStudio';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { SqubeAssist } from './components/SqubeAssist';
import { AdminDashboard } from './pages/AdminDashboard';
import { HiddenDataView } from './pages/HiddenDataView';
import { SecureAdminPage } from './pages/SecureAdminPage';

function Layout() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Outlet />
      <Footer />
      <SqubeAssist />
    </div>
  );
}

function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <VisitStudio />
      <Services />
      <Gallery />
      <Contact />
    </main>
  );
}

const rootRoute = createRootRoute({
  component: Layout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: SecureAdminPage,
});

const inviteAdminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin-invite',
  component: AdminDashboard,
});

const hiddenDataRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/view-data-9921',
  component: HiddenDataView,
});

const routeTree = rootRoute.addChildren([indexRoute, adminRoute, inviteAdminRoute, hiddenDataRoute]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function App() {
  return <RouterProvider router={router} />;
}

export default App;
