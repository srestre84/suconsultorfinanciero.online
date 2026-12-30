import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import CorporateIcon from './CorporateIcon';
import './FaqSection.css';

export const MULTIBANCA_FAQS = [
    {
        question: '¿Por qué la asesoría financiera personalizada no tiene costo para mí?',
        answer: 'No te cobro honorarios ni comisiones ocultas. Mi labor como asesor multibanca es remunerada directamente por las entidades financieras aliadas únicamente cuando tu crédito es aprobado y desembolsado bajo las condiciones que tú elijas.'
    },
    {
        question: '¿Comparar tasas en varios bancos afecta mi puntaje en Datacrédito?',
        answer: 'No, cuando se hace con estrategia. Primero analizamos tu perfil financiero, ingresos y capacidad de endeudamiento para preseleccionar únicamente los bancos que mejor tasa y probabilidad de aprobación ofrecen para tu caso, evitando consultas masivas innecesarias.'
    },
    {
        question: '¿Para qué tipos de crédito puedo comparar la mejor tasa del mercado?',
        answer: 'Comparamos tasas y condiciones entre más de 6 bancos aliados en Colombia para Crédito Hipotecario (vivienda nueva o usada), Leasing Habitacional, Compra de Cartera, Libre Inversión, Libranza para empleados/pensionados y Crédito de Vehículo.'
    },
    {
        question: '¿Cómo puedo verificar tu vínculo real con los bancos aliados?',
        answer: 'Con total transparencia: antes de iniciar cualquier radicación te comparto mis datos completos para que tú mismo puedas validar directamente ante las entidades financieras mi relación comercial. Además, el desembolso siempre lo hace el banco directamente a tu cuenta o al vendedor/constructora.'
    },
    {
        question: '¿Atienden solo en Medellín o en toda Colombia?',
        answer: 'Atendemos clientes en Medellín, Antioquia y en toda Colombia (e incluso colombianos en el exterior para vivienda). Gestionamos el proceso de manera 100% digital o presencial según el tipo de crédito y tu ciudad.'
    }
];

const FaqSection = ({ faqs = MULTIBANCA_FAQS, includeSchema = true, title = 'Preguntas Frecuentes sobre Asesoría Multibanca Sin Costo' }) => {
    const [openIndex, setOpenIndex] = useState(0);

    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: item.answer
            }
        }))
    };

    return (
        <section className="faq-section section-padding container" id="preguntas-frecuentes">
            {includeSchema && (
                <Helmet>
                    <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
                </Helmet>
            )}

            <div className="faq-header">
                <span className="faq-badge">Transparencia Total</span>
                <h2 className="faq-title">{title}</h2>
                <p className="faq-subtitle">
                    Resuelve tus dudas sobre cómo comparamos tasas entre diferentes bancos en Colombia sin que pagues un peso por la asesoría.
                </p>
            </div>

            <div className="faq-list">
                {faqs.map((item, idx) => {
                    const isOpen = openIndex === idx;
                    return (
                        <div key={idx} className={`faq-item glass ${isOpen ? 'open' : ''}`}>
                            <button
                                type="button"
                                className="faq-question-btn"
                                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                                aria-expanded={isOpen}
                            >
                                <span>{item.question}</span>
                                <span className="faq-chevron" aria-hidden="true">
                                    {isOpen ? '−' : '+'}
                                </span>
                            </button>
                            {isOpen && (
                                <div className="faq-answer">
                                    <p>{item.answer}</p>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            <div className="faq-bottom-cta">
                <a
                    href="https://wa.me/573167443613?text=Hola%2C%20tengo%20una%20consulta%20sobre%20c%C3%B3mo%20comparar%20la%20mejor%20tasa%20entre%20bancos%20sin%20costo."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                >
                    <CorporateIcon name="chat" size={18} color="white" />
                    ¿Tienes otra pregunta? Escríbeme sin compromiso
                </a>
            </div>
        </section>
    );
};

export default FaqSection;
