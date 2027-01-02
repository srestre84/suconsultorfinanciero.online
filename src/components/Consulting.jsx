import React from 'react';
import CorporateIcon from './CorporateIcon';

const Consulting = () => {
    // Definimos los tres pilares principales de la consultoría
    const consultingAreas = [
        {
            icon: "💵",
            title: "Optimización de Flujo de Caja",
            description: "Análisis exhaustivo de ingresos y egresos para liberar liquidez mensual. Reestructuramos tus deudas actuales para evitar asfixia financiera.",
            whatsappMessage: "Hola, me interesa la Optimización de Flujo de Caja."
        },
        {
            icon: "📈",
            title: "Manejo de Capital",
            description: "Estrategias personalizadas para destinar excedentes o abonos a capital. ¿Pagar la cuota, reducir el plazo o invertir el dinero? Te damos la respuesta matemática.",
            whatsappMessage: "Hola, me interesa el Manejo de Capital y reducción de deuda."
        },
        {
            icon: "📊",
            title: "Análisis del Mercado",
            description: "Interpretamos por ti los movimientos de tasas (EA, MV, etc.) y la macroeconomía actual para decidir en qué banco o entidad te conviene estar hoy.",
            whatsappMessage: "Hola, me interesa un Análisis del Mercado para mi crédito."
        }
    ];

    const handleWhatsAppClick = (message) => {
        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/573167443613?text=${encodedMessage}`, '_blank');
    };

    return (
        <section className="consulting-section section-padding container">
            <div className="glass" style={{ padding: '3rem 2rem', borderRadius: '20px', textAlign: 'center', background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,248,255,0.95) 100%)', boxShadow: '0 15px 35px rgba(0, 0, 0, 0.05)' }}>
                <h2 className="animate-fade-in delay-1" style={{ color: 'var(--azul-oscuro)', fontSize: '2.5rem', marginBottom: '1rem' }}>
                    Consultoría Financiera Especializada
                </h2>
                <p className="animate-fade-in delay-2" style={{ maxWidth: '800px', margin: '0 auto 3rem auto', fontSize: '1.2rem', color: 'var(--text-muted)' }}>
                    Toma el control absoluto de tus finanzas. Evaluamos tu perfil para encontrar la estrategia matemáticamente más eficiente.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
                    {consultingAreas.map((area, index) => (
                        <div 
                            key={index} 
                            className="glass shadow-hover" 
                            onClick={() => handleWhatsAppClick(area.whatsappMessage)}
                            style={{ 
                                padding: '2rem', 
                                borderRadius: '15px', 
                                display: 'flex', 
                                flexDirection: 'column', 
                                alignItems: 'center', 
                                transition: 'transform 0.3s ease',
                                cursor: 'pointer'
                            }}
                        >
                            <div style={{ marginBottom: '1.25rem' }}>
                                <CorporateIcon name={area.icon} size={34} badge />
                            </div>
                            <h3 style={{ color: 'var(--azul-oscuro)', fontSize: '1.4rem', marginBottom: '1rem', fontWeight: '800' }}>{area.title}</h3>
                            <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: '1.7' }}>{area.description}</p>
                            <span style={{ marginTop: 'auto', paddingTop: '1.2rem', color: 'var(--azul-oscuro)', fontWeight: '800', fontSize: '0.95rem', letterSpacing: '0.5px', textTransform: 'uppercase', borderBottom: '2px solid var(--mostaza)', paddingBottom: '4px' }}>Consultar ahora →</span>
                        </div>
                    ))}
                </div>

                <div className="animate-fade-in delay-3" style={{ background: 'linear-gradient(135deg, #0f2942 0%, #1a365d 100%)', padding: '2.4rem 2rem', borderRadius: '18px', color: '#ffffff', maxWidth: '680px', margin: '0 auto', boxShadow: '0 14px 32px rgba(15, 41, 66, 0.22)', border: '1px solid rgba(168, 135, 70, 0.3)' }}>
                    <h3 style={{ color: '#ffffff', marginBottom: '0.85rem', fontSize: '1.75rem', fontWeight: '800' }}>¿Hablamos de tus metas? Agendemos una sesión hoy.</h3>
                    <p style={{ marginBottom: '1.75rem', fontSize: '1.08rem', fontWeight: '400', color: 'rgba(255, 255, 255, 0.84)' }}>Recibe una asesoría experta y personalizada. Analicemos tu caso bajo una lupa financiera para encontrar la mejor opción del mercado para ti.</p>

                    {/* Botón CTA (Llamado a la Acción). Redirige al WhatsApp para mejor conversión */}
                    <a
                        href="https://wa.me/573167443613?text=Hola,%20Sebastián.%20Me%20gustaría%20agendar%20una%20consultoría%20financiera%20para%20evaluar%20mi%20caso."
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', fontSize: '1.08rem', padding: '1rem 2.4rem', background: 'linear-gradient(135deg, #a88746 0%, #8f6f32 100%)', color: '#ffffff', fontWeight: '700', borderRadius: '50px', textDecoration: 'none', boxShadow: '0 6px 18px rgba(0, 0, 0, 0.25)', transition: 'transform 0.2s ease' }}
                    >
                        <CorporateIcon name="chat" size={18} color="white" />
                        Solicitar Diagnóstico Gratuito
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Consulting;
