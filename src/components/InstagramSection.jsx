import React from 'react';
import './InstagramSection.css';

const InstagramSection = () => {
    return (
        <section className="insta-section delay-2 animate-fade-in" id="instagram">
            <div className="container">
                <div className="insta-card glass">
                    <div className="insta-header">
                        <div className="insta-icon-wrapper">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                            </svg>
                        </div>
                        <div className="insta-text">
                            <h2>Síguenos en Instagram</h2>
                            <p>Mantente actualizado con los mejores consejos financieros, tips de ahorro y novedades del mercado en Colombia.</p>
                        </div>
                        <a
                            href="https://www.instagram.com/sebastian.restrepor/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="insta-btn"
                        >
                            Visitar Perfil
                        </a>
                    </div>
                    
                    {/* Nueva cuadrícula de vista previa */}
                    <div className="insta-grid">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="insta-grid-item">
                                <img src={`/instagram/post${i}.png?v=1`} alt={`Instagram post ${i}`} loading="lazy" />
                                <div className="insta-grid-overlay">
                                    <span style={{ fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase' }}>Ver publicación</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default InstagramSection;
