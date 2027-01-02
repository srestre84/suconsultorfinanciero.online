import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import RateSavingsSimulator from '../components/RateSavingsSimulator';
import FaqSection from '../components/FaqSection';
import CorporateIcon from '../components/CorporateIcon';

function CompareRates() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const pageUrl = 'https://suconsultorfinanciero.online/comparar-tasas';
    const pageTitle = 'Comparador de Tasas entre Bancos en Colombia | Asesoría Sin Costo';
    const pageDescription = 'Simula cuánto puedes ahorrar en tu crédito de Vivienda, Compra de Cartera, Libre Inversión o Libranza comparando tasas entre +6 bancos en Colombia con asesoría personalizada 100% sin costo.';

    const webAppSchema = {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Comparador de Tasas y Simulador de Ahorro Multibanca',
        url: pageUrl,
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'All',
        offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'COP'
        },
        description: pageDescription
    };

    return (
        <main className="compare-rates-page">
            <Helmet>
                <title>{pageTitle}</title>
                <meta name="description" content={pageDescription} />
                <link rel="canonical" href={pageUrl} />
                <meta property="og:type" content="website" />
                <meta property="og:url" content={pageUrl} />
                <meta property="og:title" content={pageTitle} />
                <meta property="og:description" content={pageDescription} />
                <meta property="og:image" content="https://suconsultorfinanciero.online/share-preview.png" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={pageTitle} />
                <meta name="twitter:description" content={pageDescription} />
                <meta name="twitter:image" content="https://suconsultorfinanciero.online/share-preview.png" />
                <script type="application/ld+json">{JSON.stringify(webAppSchema)}</script>
            </Helmet>

            <section className="section-padding container" style={{ maxWidth: '1020px', margin: '0 auto' }}>
                <Link to="/" style={{ display: 'inline-block', marginBottom: '1.5rem', color: 'var(--azul-oscuro)', textDecoration: 'none', fontWeight: 'bold' }}>
                    &larr; Volver al inicio
                </Link>

                <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                    <h1 style={{ fontSize: '2.4rem', color: 'var(--azul-oscuro)', marginBottom: '0.85rem', lineHeight: 1.2 }}>
                        Encuentra la Mejor Tasa Bancaria del Mercado en Colombia
                    </h1>
                    <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', maxWidth: '760px', margin: '0 auto', lineHeight: 1.6 }}>
                        No aceptes la primera oferta de un solo banco. Simula tu ahorro potencial y recibe <strong>asesoría personalizada 100% sin costo</strong> comparando tu perfil en simultáneo entre <strong>+6 bancos aliados</strong>.
                    </p>
                </div>

                <div className="glass" style={{ padding: '2.25rem 1.75rem', borderRadius: '26px', marginBottom: '3.5rem' }}>
                    <RateSavingsSimulator />
                </div>

                {/* Cómo funciona en 3 pasos */}
                <div style={{ marginBottom: '3rem' }}>
                    <h2 style={{ textAlign: 'center', color: 'var(--azul-oscuro)', marginBottom: '2rem', fontSize: '1.9rem' }}>
                        ¿Cómo conseguimos la mejor tasa para ti en 3 pasos?
                    </h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                        <div className="glass" style={{ padding: '1.75rem', borderRadius: '18px' }}>
                            <div style={{ marginBottom: '1rem' }}>
                                <CorporateIcon name="clipboard" size={28} color="blue-dark" badge />
                            </div>
                            <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.2rem' }}>1. Diagnóstico de tu perfil</h3>
                            <p style={{ margin: 0, color: 'var(--text-muted)', lineHeight: 1.6 }}>
                                Revisamos tu monto, ingresos, tipo de crédito y objetivo sin consultas innecesarias en centrales de riesgo.
                            </p>
                        </div>
                        <div className="glass" style={{ padding: '1.75rem', borderRadius: '18px' }}>
                            <div style={{ marginBottom: '1rem' }}>
                                <CorporateIcon name="building" size={28} color="gold" badge />
                            </div>
                            <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.2rem' }}>2. Comparativa entre +6 bancos</h3>
                            <p style={{ margin: 0, color: 'var(--text-muted)', lineHeight: 1.6 }}>
                                Contrastamos tasas E.A., plazos, seguros y beneficios entre entidades aliadas para poner a los bancos a competir por ti.
                            </p>
                        </div>
                        <div className="glass" style={{ padding: '1.75rem', borderRadius: '18px' }}>
                            <div style={{ marginBottom: '1rem' }}>
                                <CorporateIcon name="handshake" size={28} color="blue-dark" badge />
                            </div>
                            <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.2rem' }}>3. Trámite acompañado y $0 costo</h3>
                            <p style={{ margin: 0, color: 'var(--text-muted)', lineHeight: 1.6 }}>
                                Tú eliges la mejor oferta y te acompañamos hasta el desembolso directo del banco. Sin filas y sin cobros de asesoría.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Enlaces a Guías SEO relacionadas */}
                <div className="glass" style={{ padding: '2rem', borderRadius: '20px', marginBottom: '1rem' }}>
                    <h3 style={{ color: 'var(--azul-oscuro)', marginTop: 0, marginBottom: '1rem', textAlign: 'center' }}>
                        Guías recomendadas para elegir la mejor tasa en Colombia
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                        <Link to="/blog/que-banco-tiene-mejor-tasa-credito-hipotecario-colombia" className="btn btn-outline" style={{ textAlign: 'center', padding: '0.9rem 1rem' }}>
                            Mejor tasa Crédito Hipotecario
                        </Link>
                        <Link to="/blog/mejor-tasa-compra-de-cartera-bancos-colombia" className="btn btn-outline" style={{ textAlign: 'center', padding: '0.9rem 1rem' }}>
                            Mejor tasa Compra de Cartera
                        </Link>
                        <Link to="/blog/comparar-tasas-credito-libre-inversion-colombia" className="btn btn-outline" style={{ textAlign: 'center', padding: '0.9rem 1rem' }}>
                            Mejor tasa Libre Inversión
                        </Link>
                    </div>
                </div>
            </section>

            <FaqSection />
        </main>
    );
}

export default CompareRates;
