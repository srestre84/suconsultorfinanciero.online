import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { useEffect, lazy, Suspense } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import ShareWidget from './components/ShareWidget';
import Home from './pages/Home';
import { trackEvent, trackWhatsAppClick } from './utils/analytics';

// Carga diferida (Code-Splitting) para acelerar la carga inicial en móviles
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const Terms = lazy(() => import('./pages/Terms'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Properties = lazy(() => import('./pages/Properties'));
const PropertyDetail = lazy(() => import('./pages/PropertyDetail'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const DictionaryDetail = lazy(() => import('./pages/DictionaryDetail'));
const CalculatorDetail = lazy(() => import('./pages/CalculatorDetail'));
const CompareRates = lazy(() => import('./pages/CompareRates'));
const AboutMe = lazy(() => import('./pages/AboutMe'));
const RateService = lazy(() => import('./pages/RateService'));
const ManageReviews = lazy(() => import('./pages/ManageReviews'));
const Notes = lazy(() => import('./pages/Notes'));
const NoteDetail = lazy(() => import('./pages/NoteDetail'));

// Componente para manejar el scroll a anclas (ID)
function ScrollToHash() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (hash) {
            const id = hash.replace('#', '');
            const element = document.getElementById(id);
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            }
        } else {
            window.scrollTo(0, 0);
        }
    }, [pathname, hash]);

    return null;
}

// Componente para rastreo de vistas y conversiones a WhatsApp (Google/Firebase)
function AnalyticsTracker() {
    const location = useLocation();

    useEffect(() => {
        trackEvent('page_view', {
            page_path: location.pathname + location.search + location.hash,
            page_location: window.location.href,
            page_title: document.title
        });
    }, [location]);

    useEffect(() => {
        const handleGlobalClick = (e) => {
            const anchor = e.target.closest('a[href]');
            if (!anchor) return;
            const href = anchor.getAttribute('href') || '';
            if (href.includes('wa.me/') || href.includes('api.whatsapp.com')) {
                const isShare = href.includes('api.whatsapp.com/send') || href.includes('wa.me/?text=');
                trackWhatsAppClick({
                    source: isShare ? 'whatsapp_share' : 'whatsapp_direct_cta',
                    label: (anchor.textContent || anchor.getAttribute('title') || '').trim(),
                    url: href
                });
            }
        };

        document.addEventListener('click', handleGlobalClick, { passive: true });
        return () => document.removeEventListener('click', handleGlobalClick);
    }, []);

    return null;
}

function PageLoader() {
    return (
        <div style={{ minHeight: '50vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontWeight: 600 }}>
            Cargando...
        </div>
    );
}

function App() {
    return (
        <HelmetProvider>
            <BrowserRouter
                future={{
                    v7_startTransition: true,
                    v7_relativeSplatPath: true
                }}
            >
                <ScrollToHash />
                <AnalyticsTracker />
                <div className="app-container">
                    <Header />
                    <Suspense fallback={<PageLoader />}>
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/blog" element={<Blog />} />
                            <Route path="/blog/:slug" element={<BlogPost />} />
                            <Route path="/terminos" element={<Terms />} />
                            <Route path="/privacidad" element={<Privacy />} />
                            <Route path="/inmuebles" element={<Properties />} />
                            <Route path="/sobre-mi" element={<AboutMe />} />
                            <Route path="/valorar" element={<RateService />} />
                            <Route path="/admin-reseñas" element={<ManageReviews />} />
                            <Route path="/inmuebles/:id" element={<PropertyDetail />} />
                            <Route path="/servicios/:id" element={<ServiceDetail />} />
                            <Route path="/diccionario/:id" element={<DictionaryDetail />} />
                            <Route path="/calculadora" element={<CalculatorDetail />} />
                            <Route path="/comparar-tasas" element={<CompareRates />} />
                            <Route path="/notas" element={<Notes />} />
                            <Route path="/notas/:slug" element={<NoteDetail />} />
                        </Routes>
                    </Suspense>
                    <Footer />
                    <Chatbot />
                    <ShareWidget />
                </div>
            </BrowserRouter>
        </HelmetProvider>
    );
}

export default App;
