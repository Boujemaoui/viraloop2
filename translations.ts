
import { Language, Dictionary } from './types';

export const translations: Record<Language, Dictionary> = {
  english: {
    // Marketing
    hero_title: "DOMINATE THE ATTENTION ECONOMY",
    hero_subtitle: "ViraLoop synthesizes dopamine-optimized content using neural networks to ensure maximum retention and viral growth.",
    feature_studio_title: "Neural Studio",
    feature_studio_desc: "Generate high-fidelity videos and images with VEO 3.1 and Gemini. Professional editing without the effort.",
    feature_brand_title: "Brand Genesis",
    feature_brand_desc: "Synthesize a complete brand identity from a single concept. Logos, colors, and voice in seconds.",
    feature_oracle_title: "Trend Oracle",
    feature_oracle_desc: "Real-time sync with global algorithmic trends. Don't guess what's viral—know it.",
    
    workflow_title: "THE NEURAL PIPELINE",
    workflow_step1: "Global Analysis",
    workflow_step1_desc: "Our engine scans the top 1% of global viral content every second.",
    workflow_step2: "Synthesis",
    workflow_step2_desc: "Gemini 3 and VEO 3.1 generate assets optimized for dopamine triggers.",
    workflow_step3: "Domination",
    workflow_step3_desc: "Publish directly and watch your retention metrics skyrocket.",

    faq_title: "FREQUENTLY ASKED PROTOCOLS",
    faq_q1: "How does the 'Neural' optimization work?",
    faq_a1: "We use predictive models to analyze hook-retention patterns on short-form video platforms.",
    faq_q2: "Can I use ViraLoop for long-form content?",
    faq_a2: "Yes, our Agency plan supports blog posts and YouTube long-form descriptions.",

    // Pricing & Trial
    pricing_title: "Power Your Growth",
    pricing_subtitle: "All plans include a 14-day free trial. Cancel anytime.",
    pricing_monthly: "Monthly",
    pricing_yearly: "Yearly",
    pricing_save: "Save 20%",
    pricing_trial_cta: "Start 14-Day Free Trial",
    pricing_cancel_anytime: "No charges today. Cancel anytime before trial ends.",
    pricing_auto_bill: "Automatically billed after trial ends.",
    
    plan_creator: "Creator",
    plan_agency: "Agency",
    
    access_locked: "Access Locked",
    access_locked_desc: "You need an active trial or plan to access this tool.",
    
    credits: "VLOOP",
    level: "Lvl",
  },
  spanish: {
    // Marketing
    hero_title: "DOMINA LA ECONOMÍA DE LA ATENCIÓN",
    hero_subtitle: "ViraLoop sintetiza contenido optimizado para la dopamina utilizando redes neuronales para asegurar la máxima retención y crecimiento viral.",
    feature_studio_title: "Neural Studio",
    feature_studio_desc: "Genera videos e imágenes de alta fidelidad con VEO 3.1 y Gemini. Edición profesional sin esfuerzo.",
    feature_brand_title: "Brand Genesis",
    feature_brand_desc: "Sintetiza una identidad de marca completa desde un solo concepto. Logos, colores y voz en segundos.",
    feature_oracle_title: "Trend Oracle",
    feature_oracle_desc: "Sincronización en tiempo real con tendencias algorítmicas globales. No adivines lo viral—conócelo.",

    workflow_title: "EL PIPELINE NEURAL",
    workflow_step1: "Análisis Global",
    workflow_step1_desc: "Nuestro motor escanea el top 1% del contenido viral global cada segundo.",
    workflow_step2: "Síntesis",
    workflow_step2_desc: "Gemini 3 y VEO 3.1 generan activos optimizados para disparadores de dopamina.",
    workflow_step3: "Dominación",
    workflow_step3_desc: "Publica directamente y observa cómo tus métricas de retención se disparan.",

    faq_title: "PROTOCOLOS FRECUENTES",
    faq_q1: "¿Cómo funciona la optimización 'Neural'?",
    faq_a1: "Usamos modelos predictivos para analizar patrones de gancho-retención en plataformas de video corto.",
    faq_q2: "¿Puedo usar ViraLoop para contenido largo?",
    faq_a2: "Sí, nuestro plan Agency soporta entradas de blog y descripciones de YouTube de larga duración.",

    // Pricing & Trial
    pricing_title: "Escala tu Crecimiento",
    pricing_subtitle: "Todos los planes incluyen 14 días de prueba gratuita. Cancela cuando quieras.",
    pricing_monthly: "Mensual",
    pricing_yearly: "Anual",
    pricing_save: "Ahorra 20%",
    pricing_trial_cta: "Empezar Trial de 14 Días",
    pricing_cancel_anytime: "Sin cargos hoy. Cancela en cualquier momento.",
    pricing_auto_bill: "Cobro automático al finalizar el periodo de prueba.",
    
    plan_creator: "Creador",
    plan_agency: "Agencia",

    access_locked: "Acceso Bloqueado",
    access_locked_desc: "Necesitas un trial activo o un plan para acceder a esta herramienta.",

    credits: "VLOOP",
    level: "Nvl",
  },
  french: {},
  italian: {},
  catalan: {},
  arabic: {}
};

['french', 'italian', 'catalan', 'arabic'].forEach(lang => {
    translations[lang as Language] = { ...translations.english };
});
