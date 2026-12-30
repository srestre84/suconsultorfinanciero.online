import React from 'react';
import { Link } from 'react-router-dom';
import CorporateIcon from './CorporateIcon';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero-section">
            <div className="hero-overlay"></div>
            <div className="container hero-container">
                <div className="hero-content">
                    <div className="hero-badge animate-fade-in">
                        <span className="badge-dot"></span>
                        Asesor Financiero Multibanca en Colombia • +6 Bancos Aliados
                    </div>
                    
                    <h1 className="hero-title animate-fade-in delay-1">
                        Consigue la <span className="text-gradient">mejor tasa bancaria</span> del mercado con <span className="text-highlight">asesoría sin costo</span>.
                    </h1>
                    
                    <p className="hero-subtitle animate-fade-in delay-2">
                        Comparamos tu perfil en simultáneo entre <strong>+6 bancos aliados en Colombia</strong> para Vivienda, Compra de Cartera, Libre Inversión y Libranza. <strong>Sin filas, sin comisiones ocultas y con acompañamiento personalizado 100% gratuito</strong>.
                    </p>
                    
                    <div className="hero-actions animate-fade-in delay-3">
                        <Link 
                            to="/comparar-tasas"
                            className="btn-hero-primary"
                        >
                            <span className="btn-icon">
                                <CorporateIcon name="trending-down" size={18} color="white" />
                            </span>
                            Comparar Mi Tasa Gratis
                        </Link>
                        <a 
                            href="https://wa.me/573167443613?text=Hola%2C%20quiero%20buscar%20la%20mejor%20tasa%20del%20mercado%20entre%20varios%20bancos%20con%20asesor%C3%ADa%20sin%20costo." 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="btn-hero-secondary"
                        >
                            Asesoría por WhatsApp
                        </a>
                    </div>

                    <div className="hero-stats animate-fade-in delay-3">
                        <div className="stat-item">
                            <span className="stat-value">+6</span>
                            <span className="stat-label">Bancos Aliados</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <span className="stat-value">$0</span>
                            <span className="stat-label">Costo de Asesoría</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <span className="stat-value">+15</span>
                            <span className="stat-label">Años de Trayectoria</span>
                        </div>
                    </div>

                    <div
                        className="animate-fade-in delay-3"
                        style={{
                            marginTop: '2rem',
                            display: 'flex',
                            justifyContent: 'center',
                            flexWrap: 'wrap',
                            gap: '1.25rem',
                            fontSize: '0.88rem',
                            color: 'var(--text-muted)',
                            fontWeight: 500
                        }}
                    >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                            <CorporateIcon name="shield" size={16} color="blue" />
                            Validación directa ante bancos
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                            <CorporateIcon name="lock" size={16} color="gold" />
                            Desembolso directo del banco
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                            <CorporateIcon name="building" size={16} color="blue" />
                            Cobertura en toda Colombia
                        </span>
                    </div>
                </div>
            </div>
            
            <div className="hero-scroll-indicator">
                <div className="mouse">
                    <div className="wheel"></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
