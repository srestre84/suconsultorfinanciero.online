import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import Services from '../components/Services';
import InstagramSection from '../components/InstagramSection';
import Dictionary from '../components/Dictionary';
import Newsletter from '../components/Newsletter';
import Consulting from '../components/Consulting';
import Testimonials from '../components/Testimonials';
import RateCalculator from '../components/RateCalculator';
import DebtCapacityCalculator from '../components/DebtCapacityCalculator';
import RateSavingsSimulator from '../components/RateSavingsSimulator';
import FaqSection from '../components/FaqSection';
import Mission from '../components/Mission';
import Hero from '../components/Hero';
import BankSearch from '../components/BankSearch';
import WhyConsultant from '../components/WhyConsultant';
import PropertyCard from '../components/PropertyCard';
import { properties } from '../data/properties';
import CorporateIcon from '../components/CorporateIcon';
import './PropertyPreview.css';

function Home() {
    const { id: routeId } = useParams();
    const [activeCalcTab, setActiveCalcTab] = React.useState('compare');
    const [latestPosts, setLatestPosts] = React.useState([]);

    React.useEffect(() => {
        if (routeId) {
            const element = document.getElementById(routeId);
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth' });
                }, 500);
            }
        }
    }, [routeId]);

    // Carga diferida del archivo de blog para mantener el bundle inicial ligero
    React.useEffect(() => {
        let mounted = true;
        import('../data/blogData').then(({ blogData }) => {
            if (!mounted) return;
            const recent = [...blogData]
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .slice(0, 3);
            setLatestPosts(recent);
        }).catch(() => {});
        return () => { mounted = false; };
    }, []);

    return (
        <main>
            <Helmet>
                <title>Mejor Tasa Bancaria en Colombia | Asesor Financiero Multibanca Sin Costo</title>
                <meta name="description" content="Comparamos tu crédito entre +6 bancos aliados en Colombia para conseguirte la mejor tasa del mercado en Vivienda, Compra de Cartera, Libranza y Libre Inversión. Asesoría personalizada 100% sin costo y cero filas." />

                {/* Open Graph / Facebook */}
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://suconsultorfinanciero.online/" />
                <meta property="og:title" content="Su Consultor Financiero | Asesor Multibanca & Subasta de Tasas VIP" />
                <meta property="og:description" content="Aprovecha tu buen perfil financiero. Revisamos tu crédito entre +6 bancos aliados para la tasa más baja en Vivienda, Compra de Cartera, Libranza y Libre Inversión. Cero filas, gestión digital o presencial y asesoría 100% sin costo." />
                <meta property="og:image" content="https://suconsultorfinanciero.online/share-preview.png" />
                <meta property="og:image:secure_url" content="https://suconsultorfinanciero.online/share-preview.png" />
                <meta property="og:image:type" content="image/png" />
                <meta property="og:image:width" content="1200" />
                <meta property="og:image:height" content="630" />
                <meta property="og:image:alt" content="Su Consultor Financiero Logo" />

                {/* Twitter */}
                <meta property="twitter:card" content="summary_large_image" />
                <meta property="twitter:url" content="https://suconsultorfinanciero.online/" />
                <meta property="twitter:title" content="Su Consultor Financiero | Asesor Multibanca en Colombia" />
                <meta property="twitter:description" content="Revisamos tu crédito entre +6 bancos aliados para la mejor tasa en Vivienda, Compra de Cartera y Libre Inversión. Cero filas (gestión digital o presencial) y asesoría 100% sin costo." />
                <meta property="twitter:image" content="https://suconsultorfinanciero.online/share-preview.png" />

                {/* JSON-LD LocalBusiness / FinancialService Schema */}
                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "FinancialService",
                        "name": "Su Consultor Financiero",
                        "image": "https://suconsultorfinanciero.online/logo.png",
                        "@id": "https://suconsultorfinanciero.online/#financialservice",
                        "url": "https://suconsultorfinanciero.online",
                        "telephone": "+573167443613",
                        "priceRange": "$$",
                        "address": {
                            "@type": "PostalAddress",
                            "streetAddress": "Medellín, Antioquia",
                            "addressLocality": "Medellín",
                            "addressRegion": "Antioquia",
                            "postalCode": "050001",
                            "addressCountry": "CO"
                        },
                        "geo": {
                            "@type": "GeoCoordinates",
                            "latitude": 6.2442,
                            "longitude": -75.5812
                        },
                        "openingHoursSpecification": {
                            "@type": "OpeningHoursSpecification",
                            "dayOfWeek": [
                                "Monday",
                                "Tuesday",
                                "Wednesday",
                                "Thursday",
                                "Friday"
                            ],
                            "opens": "08:00",
                            "closes": "18:00"
                        },
                        "sameAs": [
                            "https://www.instagram.com/suconsultorfinanciero.online"
                        ]
                    })}
                </script>
            </Helmet>

            {/* 1. Propuesta de Valor Principal */}
            <Hero />

            {/* 2. Ventaja Multibanca vs 1 Banco */}
            <WhyConsultant />

            {/* 3. Comparador de Tasas y Herramientas (Movido arriba para máxima conversión) */}
            <section className="section-padding container" id="calculadora">
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <h2 style={{ color: 'var(--azul-oscuro)', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        Herramientas Financieras Gratuitas
                        <CorporateIcon name="calculator" size={24} color="blue" />
                    </h2>
                    <p style={{ maxWidth: '800px', margin: '0.5rem auto 2rem', fontSize: '1.1rem' }}>
                        Simula tu ahorro comparando tasas entre bancos, calcula tu capacidad de crédito hipotecario o convierte tasas al instante.
                    </p>
                </div>

                {/* Contenedor de Tabs en Home */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                    <button
                        className={`btn ${activeCalcTab === 'compare' ? 'btn-primary' : 'btn-outline'}`}
                        onClick={() => setActiveCalcTab('compare')}
                        style={{ borderRadius: '25px', padding: '0.6rem 1.5rem', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                    >
                        <CorporateIcon name="trending-down" size={18} color={activeCalcTab === 'compare' ? 'white' : 'blue'} />
                        Comparador de Tasas (+6 Bancos)
                    </button>
                    <button
                        className={`btn ${activeCalcTab === 'capacity' ? 'btn-primary' : 'btn-outline'}`}
                        onClick={() => setActiveCalcTab('capacity')}
                        style={{ borderRadius: '25px', padding: '0.6rem 1.5rem', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                    >
                        <CorporateIcon name="chart" size={18} color={activeCalcTab === 'capacity' ? 'white' : 'blue'} />
                        Capacidad de Endeudamiento
                    </button>
                    <button
                        className={`btn ${activeCalcTab === 'rates' ? 'btn-primary' : 'btn-outline'}`}
                        onClick={() => setActiveCalcTab('rates')}
                        style={{ borderRadius: '25px', padding: '0.6rem 1.5rem', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                    >
                        <CorporateIcon name="calculator" size={18} color={activeCalcTab === 'rates' ? 'white' : 'blue'} />
                        Convertidor de Tasas
                    </button>
                </div>

                <div className="glass" style={{ padding: '2.5rem 2rem', borderRadius: '30px' }}>
                    {activeCalcTab === 'compare' ? <RateSavingsSimulator compact /> : activeCalcTab === 'capacity' ? <DebtCapacityCalculator /> : <RateCalculator />}
                </div>
            </section>

            {/* 4. Portafolio de Servicios */}
            <Services />

            {/* 5. Prueba Social (Testimonios) y Preguntas Frecuentes */}
            <Testimonials />
            <FaqSection />

            {/* 6. Búsqueda de Banco para Vivienda y Propósito */}
            <BankSearch />
            <Mission />

            {/* 7. Últimas Publicaciones del Blog (Carga diferida) */}
            {latestPosts.length > 0 && (
                <section className="section-padding container" id="blog-preview">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <span className="prop-preview-badge">Educación</span>
                        <h2 style={{ color: 'var(--azul-oscuro)', marginTop: '0.5rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            Últimas Publicaciones
                            <CorporateIcon name="book" size={24} color="blue" />
                        </h2>
                        <p style={{ maxWidth: '700px', margin: '0.5rem auto 0', fontSize: '1.1rem' }}>
                            Guías prácticas de tasas bancarias, compra de cartera y estrategias para mejorar tu perfil crediticio en Colombia.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
                        {latestPosts.map((post) => (
                            <div key={post.id} className="glass shadow-hover animate-fade-in" style={{ display: 'flex', flexDirection: 'column', borderRadius: '15px', overflow: 'hidden', transition: 'transform 0.3s ease' }}>
                                <img
                                    src={post.imageUrl}
                                    alt={post.title}
                                    style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                                    loading="lazy"
                                />
                                <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                                    <div style={{ fontSize: '0.85rem', color: '#666', marginBottom: '0.5rem' }}>
                                        {post.date} • Por {post.author}
                                    </div>
                                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--azul-oscuro)', lineHeight: '1.4' }}>
                                        {post.title}
                                    </h3>
                                    <p style={{ fontSize: '0.95rem', color: '#555', flexGrow: 1, marginBottom: '1.5rem', lineHeight: '1.6' }}>
                                        {post.excerpt}
                                    </p>
                                    <div style={{ marginTop: 'auto' }}>
                                        <Link
                                            to={`/blog/${post.slug || post.id}`}
                                            className="btn btn-outline"
                                            style={{ padding: '0.5rem 1rem', width: '100%', textAlign: 'center', display: 'block' }}
                                        >
                                            Leer artículo
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                        <Link to="/blog" className="btn btn-primary">
                            Ir al Blog completo
                        </Link>
                    </div>
                </section>
            )}

            {/* 8. Inmuebles Destacados */}
            <section className="section-padding container prop-preview-section" id="inmuebles">
                <div className="prop-preview-header">
                    <span className="prop-preview-badge">Oportunidades</span>
                    <h2 style={{ color: 'var(--azul-oscuro)', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        Inmuebles Destacados
                        <CorporateIcon name="home" size={24} color="blue" />
                    </h2>
                    <p style={{ maxWidth: '700px', margin: '1rem auto', fontSize: '1.1rem' }}>
                        Propiedades seleccionadas para tu próxima inversión con acompañamiento financiero garantizado.
                    </p>
                </div>

                <div className="prop-preview-grid">
                    {properties
                        .filter(p => p.estado === 'Disponible')
                        .slice(0, 3)
                        .map(prop => (
                            <PropertyCard key={prop.id} property={prop} />
                        ))}
                </div>

                <div className="prop-preview-footer">
                    <Link to="/inmuebles" className="btn-view-all">
                        Ver todos los inmuebles
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
                    </Link>
                </div>
            </section>

            {/* 9. Diccionario Financiero */}
            <Dictionary />

            {/* 10. Lead Magnet, Consultoría, Transparencia e Instagram */}
            <section className="section-padding container" style={{ paddingBottom: '0' }}>
                <Newsletter />
            </section>

            <Consulting />

            <section className="section-padding container">
                <div className="glass animate-fade-in delay-2" style={{ padding: '3rem 2rem', borderRadius: '20px' }}>
                    <h2>Simulaciones y Asesoría</h2>
                    <div style={{ display: 'grid', gap: '1.5rem', marginTop: '2rem' }}>
                        <p style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                            <CorporateIcon name="lightbulb" size={20} color="gold" style={{ marginTop: '2px', flexShrink: 0 }} />
                            <span>Podemos realizar una simulación sin compromiso, para evaluar si alguna de las opciones disponibles te puede beneficiar.</span>
                        </p>
                        <p style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                            <CorporateIcon name="clipboard" size={20} color="blue" style={{ marginTop: '2px', flexShrink: 0 }} />
                            <span>Si lo deseas, puedo enviarte mis datos y números de contacto para que verifiques mi vínculo con las entidades con las que trabajo.</span>
                        </p>
                        <p style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                            <CorporateIcon name="lock" size={20} color="gold" style={{ marginTop: '2px', flexShrink: 0 }} />
                            <span>No utilizo bases de datos externas ni contactos no autorizados. Mi ofrecimiento se basa en referencias construidas a lo largo de mi labor comercial. Solo brindo información si hay interés, y la simulación del producto es totalmente sin compromiso.</span>
                        </p>
                        <p style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                            <CorporateIcon name="trending-up" size={20} color="blue" style={{ marginTop: '2px', flexShrink: 0 }} />
                            <span>Las tasas que se presentan en la simulación pueden variar según la entidad financiera y el plazo elegido. Siempre serán comunicadas con total transparencia, ya que están sujetas a cambios del mercado.</span>
                        </p>
                    </div>
                </div>
            </section>

            <InstagramSection />
        </main>
    );
}

export default Home;
