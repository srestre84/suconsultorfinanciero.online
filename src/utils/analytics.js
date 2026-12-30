import { analytics } from '../config/firebase';
import { logEvent } from 'firebase/analytics';

/**
 * Envía un evento personalizado a Firebase Analytics de forma segura.
 */
export function trackEvent(eventName, params = {}) {
    try {
        if (analytics) {
            logEvent(analytics, eventName, {
                page_path: window.location.pathname,
                ...params
            });
        }
    } catch {
        // Nunca bloquear la experiencia del usuario por un fallo de analítica
    }
}

/**
 * Registra clics de conversión hacia WhatsApp con contexto de página y origen.
 */
export function trackWhatsAppClick({ source = 'link', label = '', url = '' } = {}) {
    trackEvent('whatsapp_lead_click', {
        lead_source: source,
        cta_label: label.slice(0, 100),
        destination: url.slice(0, 120)
    });
}

/**
 * Registra interacciones en el Simulador / Comparador de Tasas Multibanca.
 */
export function trackSimulatorEvent(action, { product, mode, amount, months, totalSavings } = {}) {
    trackEvent('rate_simulator_interaction', {
        simulator_action: action,
        credit_product: product,
        credit_mode: mode,
        loan_amount: amount,
        term_months: months,
        estimated_savings: Math.round(totalSavings || 0)
    });
}
