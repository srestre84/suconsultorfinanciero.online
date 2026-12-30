import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import RateCalculator from '../components/RateCalculator';
import DebtCapacityCalculator from '../components/DebtCapacityCalculator';
import RateSavingsSimulator from '../components/RateSavingsSimulator';
import CorporateIcon from '../components/CorporateIcon';

function CalculatorDetail() {
    const [activeTab, setActiveTab] = useState('compare');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const currentUrl = `https://suconsultorfinanciero.online/calculadora`;
    const shareMessage = activeTab === 'capacity' ? 
        "📊 **Simulador de Capacidad de Crédito Hipotecario** | Calcula cuánto te presta un banco según la Ley de Vivienda y tus ingresos en Colombia de forma rápida:" :
        "🧮 **Calculadora de Tasas Financieras** | Convierte tasas Efectiva Anual, Nominal Mes Vencido y más de forma instantánea. Una herramienta esencial para tus finanzas:";

    const handleShare = async () => {
        const shareData = {
            title: activeTab === 'capacity' ? "Simulador de Capacidad de Crédito" : "Calculadora de Tasas",
            text: shareMessage,
            url: currentUrl
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch (err) {
                console.log("Error sharing", err);
            }
        } else {
            window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareMessage + ' ' + currentUrl)}`, '_blank');
        }
    };
    const title = activeTab === 'capacity' ? 
        "Simulador de Capacidad de Crédito Hipotecario | Su Consultor Financiero" : 
        "Calculadora de Tasas de Interés | Su Consultor Financiero";
        
    const description = activeTab === 'capacity' ?
        "Calcula la cuota mensual máxima y el monto de préstamo estimado que te otorgarían los bancos según la Ley de Vivienda en Colombia." :
        "Convierte fácilmente entre tasas Efectiva Anual (EA), Mes Vencido (MV), Trimestre Vencido y más. La herramienta esencial para entender tus préstamos e inversiones.";

    return (
        <main className="calculator-detail-page">
            <Helmet>
                <title>{title}</title>
                <meta name="description" content={description} />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:url" content={currentUrl} />
                <meta property="og:image" content="https://suconsultorfinanciero.online/calculator-preview.png" />
                <meta property="og:image:secure_url" content="https://suconsultorfinanciero.online/calculator-preview.png" />
                <meta property="og:image:type" content="image/png" />
                <meta property="og:image:width" content="1200" />
                <meta property="og:image:height" content="630" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={title} />
                <meta name="twitter:description" content={description} />
                <meta name="twitter:image" content="https://suconsultorfinanciero.online/calculator-preview.png" />
            </Helmet>

            <section className="section-padding container">
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <Link to="/" style={{ display: 'inline-block', marginBottom: '2rem', color: 'var(--azul-oscuro)', textDecoration: 'none', fontWeight: 'bold' }}>
                        &larr; Volver al inicio
                    </Link>

                    <h1 style={{ color: 'var(--azul-oscuro)', fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}>
                        {activeTab === 'capacity' ? 'Simulador de Capacidad' : 'Calculadora de Tasas'}
                    </h1>

                    <div className="share-links-top" style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem' }}>
                        <span style={{ fontSize: '0.9rem', color: '#666', alignSelf: 'center' }}>Compartir:</span>
                        {navigator.share ? (
                            <button onClick={handleShare} className="btn btn-secondary btn-sm" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderRadius: '12px', padding: '0.5rem 1rem' }}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
                                Compartir herramienta
                            </button>
                        ) : (
                            <>
                                <button onClick={() => window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareMessage + ' ' + currentUrl)}`, '_blank')} className="prop-share-btn prop-share-btn--ws" style={{ width: '35px', height: '35px' }}>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-7.6-7.6 8.38 8.38 0 0 1 3.8.9L22 7l-1.5 5.5Z" /></svg>
                                </button>
                                <button onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`, '_blank')} className="prop-share-btn prop-share-btn--fb" style={{ width: '35px', height: '35px' }}>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                                </button>
                                <button onClick={() => { navigator.clipboard.writeText(shareMessage + ' ' + currentUrl); alert('¡Copiado!'); }} className="prop-share-btn prop-share-btn--copy" style={{ width: '35px', height: '35px' }}>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /></svg>
                                </button>
                            </>
                        )}
                    </div>

                    <p style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '1.2rem', color: '#666' }}>
                        {activeTab === 'capacity' ? 
                            'Calcula de forma preliminar tu capacidad máxima antes de solicitar tu crédito hipotecario.' :
                            'Nuestra herramienta gratuita para que siempre sepas cuánto estás pagando realmente.'
                        }
                    </p>

                    {/* Contenedor de Tabs */}
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                        <button 
                            className={`btn ${activeTab === 'compare' ? 'btn-primary' : 'btn-outline'}`}
                            onClick={() => setActiveTab('compare')}
                            style={{ borderRadius: '25px', padding: '0.6rem 1.5rem', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                        >
                            <CorporateIcon name="trending-down" size={18} color={activeTab === 'compare' ? 'white' : 'blue'} />
                            Comparador de Tasas
                        </button>
                        <button 
                            className={`btn ${activeTab === 'capacity' ? 'btn-primary' : 'btn-outline'}`}
                            onClick={() => setActiveTab('capacity')}
                            style={{ borderRadius: '25px', padding: '0.6rem 1.5rem', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                        >
                            <CorporateIcon name="chart" size={18} color={activeTab === 'capacity' ? 'white' : 'blue'} />
                            Capacidad de Endeudamiento
                        </button>
                        <button 
                            className={`btn ${activeTab === 'rates' ? 'btn-primary' : 'btn-outline'}`}
                            onClick={() => setActiveTab('rates')}
                            style={{ borderRadius: '25px', padding: '0.6rem 1.5rem', fontWeight: 'bold', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                        >
                            <CorporateIcon name="calculator" size={18} color={activeTab === 'rates' ? 'white' : 'blue'} />
                            Convertidor de Tasas
                        </button>
                    </div>

                    <div className="glass" style={{ padding: '2.5rem 2rem', borderRadius: '30px', marginBottom: '3rem' }}>
                        {activeTab === 'compare' ? <RateSavingsSimulator compact /> : activeTab === 'capacity' ? <DebtCapacityCalculator /> : <RateCalculator />}
                    </div>

                    <div style={{ marginTop: '4rem', textAlign: 'center', background: 'rgba(var(--mostaza-rgb), 0.1)', padding: '2rem', borderRadius: '20px' }}>
                        <h3 style={{ color: 'var(--azul-oscuro)', marginBottom: '1rem' }}>¿Necesitas una asesoría personalizada?</h3>
                        <p style={{ marginBottom: '1.5rem' }}>Te ayudamos a encontrar el crédito con la mejor tasa del mercado según tu perfil.</p>
                        <a href="https://wa.me/573167443613?text=Hola, usé el simulador de capacidad en la web y me gustaría recibir asesoría personalizada." target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                            Hablar con un experto
                        </a>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default CalculatorDetail;
