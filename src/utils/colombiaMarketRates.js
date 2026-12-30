/**
 * Servicio dinámico de tasas promedio del mercado colombiano
 * Fuente oficial: Superintendencia Financiera de Colombia (SFC)
 * Portal de Datos Abiertos de Colombia (datos.gov.co) — Dataset qzsc-9esp
 * "Tasas de interés activas por tipo de crédito – Últimos dos meses"
 */

const SFC_API_URL = 'https://www.datos.gov.co/resource/qzsc-9esp.json';
const CACHE_KEY = 'scf_colombia_market_rates_v1';
const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 horas

const round1 = (num) => Math.round(num * 10) / 10;

// Valores de respaldo reales (corte SFC 18 dic 2026) mientras carga o si la API no responde
export const FALLBACK_MARKET_RATES = {
    source: 'Superintendencia Financiera de Colombia (Datos Abiertos)',
    cutoffDate: '2026-12-18',
    isLive: false,
    rates: {
        hipotecario: {
            marketAvgEA: 15.5,
            multibancaTargetEA: 13.3,
            sfcProduct: 'Adquisición de vivienda No VIS (en pesos)'
        },
        compra_cartera: {
            marketAvgEA: 25.1,
            multibancaTargetEA: 17.7,
            sfcProduct: 'Promedio Crédito Rotativo y Libre Inversión'
        },
        libre_inversion: {
            marketAvgEA: 22.4,
            multibancaTargetEA: 18.4,
            sfcProduct: 'Consumo — Libre Inversión'
        },
        libranza: {
            marketAvgEA: 18.2,
            multibancaTargetEA: 15.0,
            sfcProduct: 'Consumo — Libranza'
        }
    }
};

export const formatCutoffDate = (isoDate) => {
    if (!isoDate) return '';
    try {
        const clean = isoDate.slice(0, 10);
        const [year, month, day] = clean.split('-').map(Number);
        const date = new Date(year, month - 1, day);
        return date.toLocaleDateString('es-CO', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    } catch {
        return isoDate.slice(0, 10);
    }
};

const readCache = () => {
    try {
        if (typeof window === 'undefined' || !window.localStorage) return null;
        const raw = window.localStorage.getItem(CACHE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || !parsed.fetchedAt || !parsed.data) return null;
        if (Date.now() - parsed.fetchedAt > CACHE_TTL_MS) return null;
        return parsed.data;
    } catch {
        return null;
    }
};

const writeCache = (data) => {
    try {
        if (typeof window === 'undefined' || !window.localStorage) return;
        window.localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ fetchedAt: Date.now(), data })
        );
    } catch {
        // Ignorar errores de almacenamiento (modo incógnito/cuota)
    }
};

const fetchWithTimeout = async (url, timeoutMs = 8000) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return await res.json();
    } finally {
        clearTimeout(timer);
    }
};

export const fetchColombiaMarketRates = async ({ forceRefresh = false } = {}) => {
    if (!forceRefresh) {
        const cached = readCache();
        if (cached) return cached;
    }

    try {
        // 1. Obtener la fecha de corte más reciente publicada por la Superfinanciera
        const dateQuery = `${SFC_API_URL}?$select=max(fecha_corte)%20as%20ultima_fecha`;
        const dateRows = await fetchWithTimeout(dateQuery, 7000);
        const latestCutoff = dateRows?.[0]?.ultima_fecha;
        if (!latestCutoff) return FALLBACK_MARKET_RATES;

        // 2. Calcular tasa promedio ponderada por monto de bancos (tipo_entidad='1') en ese corte
        const products = [
            'Adquisición de vivienda no vis (colocación en pesos)',
            'Adquisición de vivienda vis (colocación en pesos)',
            'Libre inversión',
            'Libranza otros',
            'Crédito rotativo'
        ];
        const inClause = products.map((p) => `'${p}'`).join(',');
        const selectExpr = encodeURIComponent(
            'producto_de_cr_dito,sum(tasa_efectiva_promedio*montos_desembolsados)/sum(montos_desembolsados) as tasa_ponderada'
        );
        const whereExpr = encodeURIComponent(
            `tipo_entidad='1' AND fecha_corte='${latestCutoff}' AND producto_de_cr_dito in(${inClause})`
        );
        const groupExpr = encodeURIComponent('producto_de_cr_dito');

        const ratesUrl = `${SFC_API_URL}?$select=${selectExpr}&$where=${whereExpr}&$group=${groupExpr}`;
        const rows = await fetchWithTimeout(ratesUrl, 9000);

        if (!Array.isArray(rows) || rows.length === 0) {
            return FALLBACK_MARKET_RATES;
        }

        const byProduct = {};
        for (const row of rows) {
            const val = parseFloat(row.tasa_ponderada);
            if (!isNaN(val) && val > 2 && val < 60) {
                byProduct[row.producto_de_cr_dito] = val;
            }
        }

        const viviendaNoVis = byProduct['Adquisición de vivienda no vis (colocación en pesos)'];
        const viviendaVis = byProduct['Adquisición de vivienda vis (colocación en pesos)'];
        const libreInv = byProduct['Libre inversión'];
        const libranza = byProduct['Libranza otros'];
        const rotativo = byProduct['Crédito rotativo'];

        const hipotecarioAvg = round1(
            viviendaNoVis ?? viviendaVis ?? FALLBACK_MARKET_RATES.rates.hipotecario.marketAvgEA
        );
        const libreInvAvg = round1(
            libreInv ?? FALLBACK_MARKET_RATES.rates.libre_inversion.marketAvgEA
        );
        const libranzaAvg = round1(
            libranza ?? FALLBACK_MARKET_RATES.rates.libranza.marketAvgEA
        );
        const compraCarteraAvg = round1(
            rotativo && libreInv
                ? (rotativo + libreInv) / 2
                : rotativo ?? libreInv ?? FALLBACK_MARKET_RATES.rates.compra_cartera.marketAvgEA
        );

        const result = {
            source: 'Superintendencia Financiera de Colombia (Datos Abiertos)',
            cutoffDate: latestCutoff.slice(0, 10),
            isLive: true,
            rates: {
                hipotecario: {
                    marketAvgEA: hipotecarioAvg,
                    multibancaTargetEA: round1(Math.max(9.5, hipotecarioAvg - 2.2)),
                    sfcProduct: 'Adquisición de vivienda No VIS (en pesos)'
                },
                compra_cartera: {
                    marketAvgEA: compraCarteraAvg,
                    multibancaTargetEA: round1(
                        Math.max(13.0, Math.min(libranzaAvg - 0.5, compraCarteraAvg - 6.5))
                    ),
                    sfcProduct: 'Promedio Crédito Rotativo y Libre Inversión'
                },
                libre_inversion: {
                    marketAvgEA: libreInvAvg,
                    multibancaTargetEA: round1(Math.max(13.0, libreInvAvg - 4.0)),
                    sfcProduct: 'Consumo — Libre Inversión'
                },
                libranza: {
                    marketAvgEA: libranzaAvg,
                    multibancaTargetEA: round1(Math.max(11.5, libranzaAvg - 3.2)),
                    sfcProduct: 'Consumo — Libranza'
                }
            }
        };

        writeCache(result);
        return result;
    } catch {
        return FALLBACK_MARKET_RATES;
    }
};
