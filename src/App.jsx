import { useEffect } from 'react';
import {BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AboutPage from './pages/AboutPage';
import ResearchPage from './pages/ResearchPage';
import PublicationsPage from './pages/PublicationsPage';
import TeachingPage from './pages/TeachingPage';
import CvPage from './pages/CvPage';
import ContactPage from './pages/ContactPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/**
 * Note on Router:
 * HashRouter works seamlessly on GitHub Pages (including direct links and page refreshes)
 * without needing server-side rewrite rules. If you prefer BrowserRouter with a custom
 * 404.html redirect on GitHub Pages, simply swap HashRouter -> BrowserRouter here.
 */
export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-base-100 text-base-content">
          <Navbar />
          <main className="flex-1 w-full max-w-4xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
            <Routes>
              <Route path="/" element={<AboutPage />} />
              <Route path="/research" element={<ResearchPage />} />
              <Route path="/publications" element={<PublicationsPage />} />
              <Route path="/teaching" element={<TeachingPage />} />
              <Route path="/cv" element={<CvPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
