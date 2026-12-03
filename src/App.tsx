import { RouterProvider, useRouter } from './context/RouterContext';
import { SiteConfigProvider } from './context/SiteConfigContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SeoHead } from './components/SeoHead';
import { QuickConnectToggle } from './components/QuickConnectToggle';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProgramsPage } from './pages/ProgramsPage';
import { ProgramDetailPage } from './pages/ProgramDetailPage';
import { ImpactPage } from './pages/ImpactPage';
import { StoriesPage } from './pages/StoriesPage';
import { StoryDetailPage } from './pages/StoryDetailPage';
import { DonatePage } from './pages/DonatePage';
import { GetInvolvedPage } from './pages/GetInvolvedPage';
import { BlogPage } from './pages/BlogPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { LegalPage } from './pages/LegalPage';
import { AdminPage } from './pages/AdminPage';
import { NotFoundPage } from './pages/NotFoundPage';

function PageView() {
  const { basePath } = useRouter();

  if (basePath === '/') return <HomePage />;
  if (basePath === '/about') return <AboutPage />;
  if (basePath === '/programs') return <ProgramsPage />;
  if (basePath.startsWith('/programs/')) {
    return <ProgramDetailPage slug={basePath.replace('/programs/', '')} />;
  }
  if (basePath === '/impact') return <ImpactPage />;
  if (basePath === '/stories') return <StoriesPage />;
  if (basePath.startsWith('/stories/')) {
    return <StoryDetailPage slug={basePath.replace('/stories/', '')} />;
  }
  if (basePath === '/donate-now' || basePath === '/donate') return <DonatePage />;
  if (basePath === '/get-involved') return <GetInvolvedPage />;
  if (basePath === '/blog') return <BlogPage />;
  if (basePath.startsWith('/blog/')) {
    return <BlogDetailPage slug={basePath.replace('/blog/', '')} />;
  }
  if (basePath === '/contact') return <ContactPage />;
  if (basePath === '/faq') return <FaqPage />;
  if (basePath === '/legal/privacy-policy' || basePath === '/privacy-policy') {
    return <LegalPage docKey="privacy-policy" />;
  }
  if (basePath === '/legal/terms-of-use' || basePath === '/terms-of-use') {
    return <LegalPage docKey="terms-of-use" />;
  }
  if (basePath === '/legal/cookie-policy' || basePath === '/cookie-policy') {
    return <LegalPage docKey="cookie-policy" />;
  }
  if (basePath === '/admin') return <AdminPage />;
  if (basePath === '/404') return <NotFoundPage />;

  return <NotFoundPage />;
}

export default function App() {
  return (
    <RouterProvider>
      <SiteConfigProvider>
        <SeoHead />
        <div className="min-h-screen flex flex-col bg-white text-[#1f1f1f]">
          <Header />
          <main className="flex-1">
            <PageView />
          </main>
          <Footer />
          <QuickConnectToggle />
        </div>
      </SiteConfigProvider>
    </RouterProvider>
  );
}
