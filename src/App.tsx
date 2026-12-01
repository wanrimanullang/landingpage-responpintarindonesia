'use client';

import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/navbar';
import { Footer } from './components/footer';
import HomePage from './pages/home';
import { ChatbotDemoModalProvider } from './context/chatbot-demo-context';
import { ThemeProvider } from './context/theme-context';
import { LanguageProvider, useLanguage } from './context/language-context';
import { ChatbotDemoModal } from './components/chatbot-demo-modal';
import { SmoothScrollProvider, ScrollToTopButton } from './components/scroll-animations';

// Lazy-load subpages so HomePage (/) loads fast and is never blocked by secondary route assets
const PrivacyPage = lazy(() => import('./pages/privacy'));
const TermsPage = lazy(() => import('./pages/terms'));
const AboutPage = lazy(() => import('./pages/about'));
const BlogPage = lazy(() => import('./pages/blog'));
const BlogPostPage = lazy(() => import('./pages/blog-post'));
const DemoPage = lazy(() => import('./pages/demo'));
const DemoScrollPage = lazy(() => import('./pages/demo-scroll'));
const TutorialConnectedWhatsappPage = lazy(() => import('./pages/tutorial-connected-whatsapp'));
const TutorialSetupWorkflowPage = lazy(() => import('./pages/tutorial-setup-workflow'));
const DeleteAccountPage = lazy(() => import('./pages/delete-account'));

function PageFallback() {
  const { locale } = useLanguage();
  return (
    <div className="rp-page-fallback min-h-screen flex items-center justify-center font-mono text-xs uppercase tracking-[0.2em]">
      {locale === 'en' ? 'Loading page...' : 'Memuat halaman...'}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Router>
          <SmoothScrollProvider>
            <ChatbotDemoModalProvider>
              <div className="jamie-root rp-app-shell min-h-screen relative font-sans">
                <Navbar />

                <Suspense fallback={<PageFallback />}>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/privacy" element={<PrivacyPage />} />
                    <Route path="/terms" element={<TermsPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/blog" element={<BlogPage />} />
                    <Route path="/blog/:slug" element={<BlogPostPage />} />
                    <Route path="/demo" element={<DemoPage />} />
                    <Route path="/demo-scroll" element={<DemoScrollPage />} />
                    <Route path="/delete-account" element={<DeleteAccountPage />} />
                    <Route path="/tutorial/connected-whatsapp" element={<TutorialConnectedWhatsappPage />} />
                    <Route path="/tutorial/setup-workflow" element={<TutorialSetupWorkflowPage />} />
                  </Routes>
                </Suspense>

                <Footer />
                <ScrollToTopButton />
                <ChatbotDemoModal />
              </div>
            </ChatbotDemoModalProvider>
          </SmoothScrollProvider>
        </Router>
      </LanguageProvider>
    </ThemeProvider>
  );
}
