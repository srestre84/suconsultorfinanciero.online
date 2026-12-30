import React, { useState, useMemo, useEffect, useRef } from 'react';
import CorporateIcon from './CorporateIcon';
import { trackSimulatorEvent } from '../utils/analytics';
import {
    FALLBACK_MARKET_RATES,
    fetchColombiaMarketRates,
    formatCutoffDate
} from '../utils/colombiaMarketRates';
import './RateSavingsSimulator.css';

const CREDIT_PRESETS = {
    hipotecario: {
        label: 'Crédito Hipotecario / Vivienda',
        shortLabel: 'Vivienda',
        defaultAmount: 200000000,
        minAmount: 50000000,
        maxAmount: 1000000000,
        stepAmount: 10000000,
        defaultMonths: 180,
        minMonths: 60,
        maxMonths: 240,
        stepMonths: 12,
        unit: 'años',
        minRateEA: 9,
        maxRateEA: 24,
        marketAvgEA: FALLBACK_MARKET_RATES.rates.hipotecario.marketAvgEA,
        multibancaTargetEA: FALLBACK_MARKET_RATES.rates.hipotecario.multibancaTargetEA,
        tip: 'En vivienda, bajar solo 2% E.A. puede ahorrarte decenas de millones en intereses a lo largo del plazo.'
    },
    compra_cartera: {
        label: 'Compra de Cartera (Unificar Deudas)',
        shortLabel: 'Compra de Cartera',
        defaultAmount: 45000000,
        minAmount: 10000000,
        maxAmount: 300000000,
        stepAmount: 5000000,
        defaultMonths: 48,
        minMonths: 12,
        maxMonths: 84,
        stepMonths: 6,
        unit: 'meses',
        minRateEA: 12,
        maxRateEA: 36,
        marketAvgEA: FALLBACK_MARKET_RATES.rates.compra_cartera.marketAvgEA,
        multibancaTargetEA: FALLBACK_MARKET_RATES.rates.compra_cartera.multibancaTargetEA,
        tip: 'Unificar tarjetas de crédito y préstamos costosos en una tasa preferencial libera flujo de caja desde el primer mes.'
    },
    libre_inversion: {
        label: 'Crédito de Libre Inversión',
        shortLabel: 'Libre Inversión',
        defaultAmount: 35000000,
        minAmount: 10000000,
        maxAmount: 250000000,
        stepAmount: 5000000,
        defaultMonths: 48,
        minMonths: 12,
        maxMonths: 72,
        stepMonths: 6,
        unit: 'meses',
        minRateEA: 12,
        maxRateEA: 34,
        marketAvgEA: FALLBACK_MARKET_RATES.rates.libre_inversion.marketAvgEA,
        multibancaTargetEA: FALLBACK_MARKET_RATES.rates.libre_inversion.multibancaTargetEA,
        tip: 'Las tasas de libre inversión varían drásticamente entre bancos según tu perfil. Comparar evita sobrecostos innecesarios.'
    },
    libranza: {
        label: 'Crédito de Libranza',
        shortLabel: 'Libranza',
        defaultAmount: 40000000,
        minAmount: 10000000,
        maxAmount: 200000000,
        stepAmount: 5000000,
        defaultMonths: 60,
        minMonths: 12,
        maxMonths: 108,
        stepMonths: 6,
        unit: 'meses',
        minRateEA: 10,
        maxRateEA: 28,
        marketAvgEA: FALLBACK_MARKET_RATES.rates.libranza.marketAvgEA,
        multibancaTargetEA: FALLBACK_MARKET_RATES.rates.libranza.multibancaTargetEA,
        tip: 'Para empleados y pensionados, la libranza ofrece tasas preferenciales y mayor plazo sin necesidad de codeudor.'
    }
};

const formatCOP = (val) => {
    if (!val || isNaN(val)) return '$0';
    return '$' + Math.round(val).toLocaleString('es-CO');
};

const eaToMonthlyRate = (eaPercent) => {
    return Math.pow(1 + eaPercent / 100, 1 / 12) - 1;
};

const calcMonthlyPayment = (principal, eaPercent, months) => {
    const r = eaToMonthlyRate(eaPercent);
    if (r <= 0 || months <= 0) return 0;
    return principal * (r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
};

const RateSavingsSimulator = ({ compact = false }) => {
    const [creditType, setCreditType] = useState('hipotecario');
    const [mode, setMode] = useState('existing'); // 'existing' | 'new'
    const [amount, setAmount] = useState(CREDIT_PRESETS.hipotecario.defaultAmount);
    const [months, setMonths] = useState(CREDIT_PRESETS.hipotecario.defaultMonths);
    const [marketData, setMarketData] = useState(FALLBACK_MARKET_RATES);
    const [loadingRates, setLoadingRates] = useState(true);
    const [currentRateEA, setCurrentRateEA] = useState(FALLBACK_MARKET_RATES.rates.hipotecario.marketAvgEA);
    const userEditedRateRef = useRef(false);
    const creditTypeRef = useRef(creditType);
    creditTypeRef.current = creditType;

    useEffect(() => {
        let mounted = true;
        fetchColombiaMarketRates()
            .then((data) => {
                if (!mounted || !data) return;
                setMarketData(data);
                if (!userEditedRateRef.current) {
                    const liveAvg = data.rates?.[creditTypeRef.current]?.marketAvgEA;
                    if (liveAvg) setCurrentRateEA(liveAvg);
                }
            })
            .finally(() => {
                if (mounted) setLoadingRates(false);
            });
        return () => {
            mounted = false;
        };
    }, []);

    const dynamicRates = marketData.rates?.[creditType] || FALLBACK_MARKET_RATES.rates[creditType];
    const preset = {
        ...CREDIT_PRESETS[creditType],
        marketAvgEA: dynamicRates.marketAvgEA,
        multibancaTargetEA: dynamicRates.multibancaTargetEA,
        sfcProduct: dynamicRates.sfcProduct
    };

    const handleCreditTypeChange = (type) => {
        const nextBase = CREDIT_PRESETS[type];
        const nextRates = marketData.rates?.[type] || FALLBACK_MARKET_RATES.rates[type];
        userEditedRateRef.current = false;
        setCreditType(type);
        setAmount(nextBase.defaultAmount);
        setMonths(nextBase.defaultMonths);
        setCurrentRateEA(nextRates.marketAvgEA);
        trackSimulatorEvent('select_product', { product: type, mode, amount: nextBase.defaultAmount, months: nextBase.defaultMonths });
    };

    const simulation = useMemo(() => {
        const safeAmount = Math.max(1000000, Number(amount) || 0);
        const safeMonths = Math.max(6, Number(months) || 12);
        const baseEA = mode === 'existing'
            ? Math.max(5, Math.min(45, Number(currentRateEA) || preset.marketAvgEA))
            : preset.marketAvgEA;

        // Tasa objetivo multibanca (si el usuario ya tiene una tasa muy baja, simulamos al menos 1.2% de optimización referencial)
        const targetEA = mode === 'existing'
            ? Math.max(8.5, Math.min(preset.multibancaTargetEA, Number((baseEA - 1.5).toFixed(1))))
            : preset.multibancaTargetEA;

        const baseMonthly = calcMonthlyPayment(safeAmount, baseEA, safeMonths);
        const targetMonthly = calcMonthlyPayment(safeAmount, targetEA, safeMonths);

        const baseTotalPaid = baseMonthly * safeMonths;
        const targetTotalPaid = targetMonthly * safeMonths;

        const baseInterest = Math.max(0, baseTotalPaid - safeAmount);
        const targetInterest = Math.max(0, targetTotalPaid - safeAmount);

        const monthlySavings = Math.max(0, baseMonthly - targetMonthly);
        const totalSavings = Math.max(0, baseTotalPaid - targetTotalPaid);
        const interestReductionPct = baseInterest > 0
            ? Math.round(((baseInterest - targetInterest) / baseInterest) * 100)
            : 0;

        return {
            baseEA,
            targetEA,
            baseMonthly,
            targetMonthly,
            baseInterest,
            targetInterest,
            monthlySavings,
            totalSavings,
            interestReductionPct
        };
    }, [amount, months, currentRateEA, mode, preset]);

    const whatsappMessage = `Hola Sebastián, usé el Comparador de Tasas Multibanca en tu web.%0A` +
        `• Producto: ${preset.label}%0A` +
        `• Situación: ${mode === 'existing' ? 'Ya tengo crédito y quiero mejorar la tasa' : 'Busco un crédito nuevo con la mejor tasa'}%0A` +
        `• Monto: ${formatCOP(amount)}%0A` +
        `• Plazo: ${preset.unit === 'años' ? `${Math.round(months / 12)} años (${months} meses)` : `${months} meses`}%0A` +
        `• Tasa referencia/actual: ${simulation.baseEA}% E.A.%0A` +
        `• Ahorro estimado simulado: ${formatCOP(simulation.totalSavings)}%0A%0A` +
        `Quisiera mi asesoría personalizada sin costo para comparar opciones entre +6 bancos.`;

    const handleShare = () => {
        const shareUrl = 'https://suconsultorfinanciero.online/comparar-tasas';
        const shareText = `💡 Simulé mi ${preset.shortLabel} en el Comparador Multibanca y podría ahorrar hasta ${formatCOP(simulation.totalSavings)} en intereses comparando entre +6 bancos con asesoría sin costo. Pruébalo aquí:`;
        if (navigator.share) {
            navigator.share({
                title: 'Comparador de Tasas Multibanca | Su Consultor Financiero',
                text: shareText,
                url: shareUrl
            }).catch(() => {});
        } else {
            window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`, '_blank');
        }
    };

    const termDisplay = preset.unit === 'años'
        ? `${Math.round(months / 12)} años (${months} meses)`
        : `${months} meses`;

    return (
        <div className={`rate-savings-sim ${compact ? 'rate-savings-sim--compact' : ''}`}>
            <div className="rss-header">
                <span className="rss-badge">Subasta entre +6 Bancos Aliados • Asesoría $0</span>
                <h3 className="rss-title">
                    <CorporateIcon name="trending-down" size={26} color="blue" />
                    Simulador de Ahorro y Comparador de Tasas
                </h3>
                <p className="rss-subtitle">
                    Descubre cuánto dinero podrías ahorrar en cuota e intereses al comparar tu perfil en varios bancos en lugar de aceptar la primera oferta.
                </p>
            </div>

            {/* Selector de Producto */}
            <div className="rss-product-tabs" role="tablist" aria-label="Tipo de crédito">
                {Object.entries(CREDIT_PRESETS).map(([key, item]) => (
                    <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={creditType === key}
                        className={`rss-product-tab ${creditType === key ? 'active' : ''}`}
                        onClick={() => handleCreditTypeChange(key)}
                    >
                        {item.shortLabel}
                    </button>
                ))}
            </div>

            {/* Indicador de fuente oficial dinámica (Superfinanciera de Colombia) */}
            <div className="rss-market-source" aria-live="polite">
                <span className={`rss-market-dot ${marketData.isLive ? 'rss-market-dot--live' : ''}`} />
                <span>
                    {loadingRates
                        ? 'Actualizando tasas promedio del mercado colombiano (Superfinanciera)...'
                        : (
                            <>
                                Tasas promedio ponderadas de bancos en Colombia · <strong>Superfinanciera</strong> (corte {formatCutoffDate(marketData.cutoffDate)})
                            </>
                        )}
                </span>
            </div>

            {/* Selector de Situación */}
            <div className="rss-mode-toggle">
                <button
                    type="button"
                    className={`rss-mode-btn ${mode === 'existing' ? 'active' : ''}`}
                    onClick={() => setMode('existing')}
                >
                    Ya tengo un crédito (quiero bajar la tasa)
                </button>
                <button
                    type="button"
                    className={`rss-mode-btn ${mode === 'new' ? 'active' : ''}`}
                    onClick={() => setMode('new')}
                >
                    Quiero un crédito nuevo (mejor tasa)
                </button>
            </div>

            {/* Controles */}
            <div className="rss-controls-grid">
                <div className="rss-control-group">
                    <div className="rss-label-row">
                        <label htmlFor="rss-amount">Monto del crédito</label>
                        <span className="rss-live-value">{formatCOP(amount)}</span>
                    </div>
                    <input
                        id="rss-amount"
                        type="range"
                        min={preset.minAmount}
                        max={preset.maxAmount}
                        step={preset.stepAmount}
                        value={amount}
                        onChange={(e) => setAmount(Number(e.target.value))}
                        className="rss-slider"
                    />
                    <div className="rss-number-input-wrap">
                        <span>O escribe el monto exacto:</span>
                        <input
                            type="number"
                            min="5000000"
                            step="1000000"
                            value={amount}
                            onChange={(e) => setAmount(Number(e.target.value))}
                            className="rss-number-input"
                            aria-label="Monto exacto del crédito"
                        />
                    </div>
                </div>

                <div className="rss-control-group">
                    <div className="rss-label-row">
                        <label htmlFor="rss-months">Plazo estimado</label>
                        <span className="rss-live-value">{termDisplay}</span>
                    </div>
                    <input
                        id="rss-months"
                        type="range"
                        min={preset.minMonths}
                        max={preset.maxMonths}
                        step={preset.stepMonths}
                        value={months}
                        onChange={(e) => setMonths(Number(e.target.value))}
                        className="rss-slider"
                    />
                    <div className="rss-range-ends">
                        <span>{preset.unit === 'años' ? `${preset.minMonths / 12} años` : `${preset.minMonths} meses`}</span>
                        <span>{preset.unit === 'años' ? `${preset.maxMonths / 12} años` : `${preset.maxMonths} meses`}</span>
                    </div>
                </div>

                {mode === 'existing' && (
                    <div className="rss-control-group rss-control-group--full">
                        <div className="rss-label-row">
                            <label htmlFor="rss-rate">Tu tasa actual aproximada (% Efectiva Anual)</label>
                            <span className="rss-live-value">{currentRateEA}% E.A.</span>
                        </div>
                        <input
                            id="rss-rate"
                            type="range"
                            min={preset.minRateEA}
                            max={preset.maxRateEA}
                            step="0.1"
                            value={currentRateEA}
                            onChange={(e) => {
                                userEditedRateRef.current = true;
                                setCurrentRateEA(Number(e.target.value));
                            }}
                            className="rss-slider"
                        />
                        <div className="rss-range-ends">
                            <span>{preset.minRateEA}% E.A.</span>
                            <span>Promedio bancos Colombia: ~{preset.marketAvgEA.toFixed(1)}% E.A.</span>
                            <span>{preset.maxRateEA}% E.A.</span>
                        </div>
                    </div>
                )}
            </div>

            {/* Resultados Comparativos */}
            <div className="rss-results">
                <div className="rss-comparison-cards">
                    <div className="rss-scenario-card rss-scenario-card--bank">
                        <span className="rss-scenario-tag">
                            {mode === 'existing' ? 'Tu tasa actual' : '1 solo banco (estándar)'}
                        </span>
                        <div className="rss-scenario-rate">{simulation.baseEA.toFixed(1)}% E.A.</div>
                        <div className="rss-scenario-row">
                            <span>Cuota mensual aprox.:</span>
                            <strong>{formatCOP(simulation.baseMonthly)}</strong>
                        </div>
                        <div className="rss-scenario-row">
                            <span>Intereses totales:</span>
                            <strong>{formatCOP(simulation.baseInterest)}</strong>
                        </div>
                    </div>

                    <div className="rss-scenario-card rss-scenario-card--multibanca">
                        <span className="rss-scenario-tag rss-scenario-tag--gold">
                            Escenario Multibanca (+6 bancos)
                        </span>
                        <div className="rss-scenario-rate">{simulation.targetEA.toFixed(1)}% E.A.*</div>
                        <div className="rss-scenario-row">
                            <span>Nueva cuota aprox.:</span>
                            <strong>{formatCOP(simulation.targetMonthly)}</strong>
                        </div>
                        <div className="rss-scenario-row">
                            <span>Intereses totales:</span>
                            <strong>{formatCOP(simulation.targetInterest)}</strong>
                        </div>
                    </div>
                </div>

                {/* Banner de Ahorro Destacado */}
                <div className="rss-savings-highlight">
                    <div className="rss-savings-metric">
                        <span className="rss-savings-label">Ahorro mensual estimado</span>
                        <span className="rss-savings-amount">{formatCOP(simulation.monthlySavings)} / mes</span>
                    </div>
                    <div className="rss-savings-divider" />
                    <div className="rss-savings-metric">
                        <span className="rss-savings-label">Ahorro total en intereses</span>
                        <span className="rss-savings-amount rss-savings-amount--gold">{formatCOP(simulation.totalSavings)}</span>
                    </div>
                    <div className="rss-savings-divider" />
                    <div className="rss-savings-metric">
                        <span className="rss-savings-label">Reducción de intereses</span>
                        <span className="rss-savings-amount">-{simulation.interestReductionPct}%</span>
                    </div>
                </div>

                <p className="rss-tip">
                    <CorporateIcon name="lightbulb" size={18} color="gold" style={{ flexShrink: 0 }} />
                    <span>{preset.tip}</span>
                </p>

                {/* CTAs */}
                <div className="rss-actions">
                    <a
                        href={`https://wa.me/573167443613?text=${whatsappMessage}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rss-cta-primary"
                        onClick={() => trackSimulatorEvent('click_whatsapp_quote', {
                            product: creditType,
                            mode,
                            amount,
                            months,
                            totalSavings: simulation.totalSavings
                        })}
                    >
                        <CorporateIcon name="chat" size={20} color="white" />
                        Cotizar mi Tasa Real entre +6 Bancos (Sin Costo)
                    </a>
                    <button type="button" onClick={handleShare} className="rss-cta-share">
                        <CorporateIcon name="share" size={18} color="blue" />
                        Compartir simulador
                    </button>
                </div>

                <p className="rss-disclaimer">
                    * Simulación referencial basada en amortización cuota fija sin seguros. Las tasas promedio del mercado se consultan dinámicamente desde los reportes semanales de la Superintendencia Financiera de Colombia (Datos Abiertos · {preset.sfcProduct}, corte {formatCutoffDate(marketData.cutoffDate)}). Las tasas reales dependen de tu perfil crediticio, ingresos, plazo y políticas vigentes de cada entidad bancaria aliada. Nuestra asesoría y comparativa multibanca no tienen costo para ti.
                </p>
            </div>
        </div>
    );
};

export default RateSavingsSimulator;
