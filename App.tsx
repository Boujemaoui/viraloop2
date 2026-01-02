import { SocialPreview } from './components/SocialPreview';
import { MatrixText } from './components/MatrixText';
import {
    Zap, Menu, X, Wand2, Home, UserCog,
    Loader2, Music, Youtube, Linkedin, Fingerprint,
    Terminal, Radio, Cpu, RefreshCw,
    Rocket, Brain, Target, Globe2,
    MonitorPlay, Download, Share2,
    SlidersHorizontal, ShieldAlert, Type, Crosshair, Radar, Satellite,
    ShieldCheck, Shield, FileText, Layers, Eye,
    Facebook, ChevronRight, CreditCard,
    Play, Code2, Globe, Flame, Crown, Heart, Activity, RadioTower,
    Quote, Star, CheckCircle, Wifi, Github, Mail, MessageSquare,
    Settings, Sparkles, Layout, Database, BadgeCheck, ZapOff, Users,
    Copy, Palette, Camera, Box, PenTool, Link2, Unlink, Award, TrendingUp,
    ArrowRight, BarChart3, Zap as ZapIcon, Timer, Compass,
    Hash, MousePointer2, Smartphone, ShieldQuestion, MapPin, BarChart, Binary,
    Unplug, Link, Calendar as CalendarIcon, Clock, BarChart2
} from 'lucide-react';
import {
    generateViralContent,
    generateImage,
    generateVoiceover,
    generateViralVideo,
    generateBrandIdentity,
    getTrendingTopics
} from './services/geminiService';
import { ViralAnalysis } from './components/ViralAnalysis';
import { NeuralCalendar } from './components/NeuralCalendar';
import { ABTester } from './components/ABTester';
import { ViraLoopLogo } from './components/ViraLoopLogo';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { TacticalHero } from './components/TacticalHero';
import {
    ViralContent,
    ContentMode,
    Platform,
    UserState,
    Language,
    NarratorVoice,
    Trend,
    BrandAsset,
    BrandIdentity,
    CalendarEvent
} from './types';
import { translations } from './translations';
import { useViralStore } from './hooks/useViralStore';

const App: React.FC = () => {
    const [view, setView] = useState<'home' | 'studio' | 'brand-genesis' | 'trends' | 'pricing' | 'calendar' | 'ab-test'>('home');
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<'preview' | 'script' | 'analysis' | 'code'>('preview');

    const [lang] = useState<Language>('spanish');
    const t = (key: string) => translations[lang][key] || key;

    const [hasApiKey, setHasApiKey] = useState(false);
    const { user, setUser, toggleConnection, addScheduledPost, removeScheduledPost } = useViralStore();

    useEffect(() => {
        const checkKey = async () => {
            try {
                // Check for window.aistudio AND env var
                const hasWindowKey = await (window as any).aistudio?.hasSelectedApiKey();
                const hasEnvKey = !!import.meta.env.VITE_GEMINI_API_KEY;
                setHasApiKey(hasWindowKey || hasEnvKey);
                if (!hasWindowKey && hasEnvKey) {
                    (window as any).GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
                }
            } catch (e) {
                // Fallback for dev without extension
                setHasApiKey(!!import.meta.env.VITE_GEMINI_API_KEY);
            }
        };
        checkKey();
    }, []);

    const handleOpenKey = async () => {
        try {
            await (window as any).aistudio.openSelectKey();
            setHasApiKey(true);
        } catch (e) {
            console.error("Error opening key selector", e);
        }
    };

    // Studio State
    const [topic, setTopic] = useState('');
    const [mode, setMode] = useState<ContentMode>('video');
    const [platform, setPlatform] = useState<Platform>('tiktok');
    const [isGenerating, setIsGenerating] = useState(false);
    const [genStep, setGenStep] = useState('');
    const [result, setResult] = useState<ViralContent | null>(null);
    const [isRendering, setIsRendering] = useState(false);
    const [aspectRatio, setAspectRatio] = useState('9:16');
    const [selectedStyle, setSelectedStyle] = useState('cinematic');
    const [narrator] = useState<NarratorVoice>('Zephyr');

    // Calendar Logic Uses Hook now
    const handleScheduleContent = () => {
        if (!result) return;
        const newEvent: CalendarEvent = {
            id: Math.random().toString(36).substr(2, 9),
            title: result.hook || 'Untitled Blast',
            platform: platform,
            date: new Date(new Date().setHours(new Date().getHours() + 24))
        };
        addScheduledPost(newEvent);
        alert("CONTENIDO PROGRAMADO EXITOSAMENTE.");
        setView('calendar');
    };

    const handleDownload = () => {
        if (!result) return;
        const asset = result.generatedVideo || result.generatedImage;
        if (!asset) return;
        const link = document.createElement('a');
        link.href = asset;
        link.download = `viraloop-${Date.now()}.${result.generatedVideo ? 'mp4' : 'png'}`;
        link.click();
    };

    // Brand Genesis State
    const [brandName, setBrandName] = useState('');
    const [brandTopic, setBrandTopic] = useState('');
    const [brandArchetype, setBrandArchetype] = useState('El Mago');
    const [brandIdentity, setBrandIdentity] = useState<BrandIdentity | null>(null);
    const [selectedAssetTypes, setSelectedAssetTypes] = useState<string[]>(['logo', 'twitter_header', 'linkedin_banner', 'instagram_story']);

    // Trends State
    const [isScanning, setIsScanning] = useState(false);
    const [trends, setTrends] = useState<Trend[]>([]);
    const [trendLogs, setTrendLogs] = useState<string[]>([]);

    const navigateTo = (v: any) => {
        setView(v);
        setSidebarOpen(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleGenerate = async () => {
        if (!topic.trim()) return;
        setIsGenerating(true);
        setResult(null);
        setGenStep('ANALIZANDO PATRONES VIRALES...');
        try {
            const content = await generateViralContent({ topic, mode, platform, voice: 'professional', language: lang, model: 'gemini-3-flash-preview' });
            if (mode === 'image') {
                setGenStep('SINTETIZANDO IMAGEN NEURAL...');
                content.generatedImage = await generateImage(topic, aspectRatio, selectedStyle);
            } else if (mode === 'video') {
                setIsRendering(true);
                setGenStep('RENDERIZANDO CLIP VEO 3.1...');
                content.generatedVideo = await generateViralVideo(`${content.hook}. Estilo: ${selectedStyle}`, aspectRatio);
                setGenStep('SINCRONIZANDO VOZ NEURAL...');
                content.generatedAudio = await generateVoiceover(content.body, narrator);
                setIsRendering(false);
            }
            content.aspectRatio = aspectRatio;
            setResult(content);
            setActiveTab('preview');
            setGenStep('DESPLIEGUE COMPLETADO');
        } catch (e: any) {
            alert("ERROR DE PROTOCOLO: La síntesis falló.");
        } finally { setIsGenerating(false); }
    };

    const handleScanTrends = async () => {
        setIsScanning(true);
        setTrendLogs(['Iniciando protocolo de intercepción...', 'Conectando con satélites de datos...', 'Filtrando ruido algorítmico...']);
        try {
            const logs = ['Intercepción exitosa en US_EAST_1', 'Analizando picos de dopamina...', 'Descifrando señales virales...'];
            let i = 0;
            const interval = setInterval(() => {
                if (i < logs.length) {
                    setTrendLogs(prev => [...prev, logs[i++]]);
                } else {
                    clearInterval(interval);
                }
            }, 800);

            const res = await getTrendingTopics(platform);
            setTrends(res);
        } catch (e: any) {
            console.error(e);
            setTrendLogs(prev => [...prev, 'ERROR DE CONEXIÓN CON ORACLE NODE']);
        } finally { setIsScanning(false); }
    };

    const handleGenerateBrand = async () => {
        if (!brandTopic.trim()) return;
        setIsGenerating(true);
        setGenStep('DISEÑANDO ADN DE MARCA...');
        try {
            const identity = await generateBrandIdentity({
                name: brandName,
                topic: brandTopic,
                industry: 'Neural Tech',
                archetype: brandArchetype,
                requestedAssets: selectedAssetTypes
            });

            if (selectedAssetTypes.includes('logo')) {
                setGenStep('SINTETIZANDO LOGO CENTRAL...');
                identity.logoUrl = await generateImage(`${identity.logoPrompt}, minimalist high end brand icon`, "1:1", "realistic");
            }

            const assetResults: BrandAsset[] = [];
            for (const asset of identity.assets) {
                if (selectedAssetTypes.includes(asset.type)) {
                    setGenStep(`RENDERIZANDO: ${asset.title}...`);
                    asset.imageUrl = await generateImage(asset.prompt, asset.aspectRatio, "realistic");
                    assetResults.push(asset);
                }
            }

            identity.assets = assetResults;
            setBrandIdentity(identity);
        } catch (e: any) {
            console.error(e);
            alert("Error crítico en la fundición de marca.");
        } finally { setIsGenerating(false); }
    };

    const toggleAssetType = (type: string) => {
        setSelectedAssetTypes(prev =>
            prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
        );
    };

    if (!hasApiKey) {
        return (
            <div className="h-screen bg-[#020617] flex flex-col items-center justify-center p-10 text-center space-y-8">
                <ViraLoopLogo className="w-24 h-24 mb-4" />
                <h1 className="text-4xl font-black text-white italic font-heading">SISTEMA BLOQUEADO</h1>
                <button onClick={handleOpenKey} className="btn-vloop px-10 py-5 rounded-2xl text-lg font-black flex items-center gap-4">
                    <ShieldAlert className="w-6 h-6" /> Configurar Clave API
                </button>
            </div>
        );
    }

    return (
        <div className="flex h-screen bg-[#020617] text-white font-sans selection:bg-cyan-500/30">

            <Sidebar
                view={view}
                setView={setView}
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
                user={user}
                toggleConnection={toggleConnection}
            />

            <div className="flex-1 md:pl-72 flex flex-col h-screen overflow-hidden relative">
                <Header setSidebarOpen={setSidebarOpen} />

                <main className="flex-1 overflow-y-auto custom-scrollbar relative">
                    {view === 'home' && (
                        <TacticalHero navigateTo={navigateTo} user={user} />
                    )}

                    {/* Studio View - TODO: Refactor too */}
                    {view === 'studio' && (
                        <div className="h-full flex flex-col bg-[#020617] animate-in overflow-y-auto p-4 md:p-8 custom-scrollbar">
                            <div className="max-w-6xl mx-auto w-full space-y-8">
                                {/* Studio Header */}
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-8">
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-3">
                                            <Wand2 className="w-5 h-5 text-cyan-400" />
                                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.5em]">Neural Content Synthesis</span>
                                        </div>
                                        <h2 className="text-4xl md:text-5xl font-black text-white italic uppercase font-heading tracking-tighter">NEURAL <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">STUDIO</span></h2>
                                    </div>
                                </div>

                                {/* Controls */}
                                <div className="grid lg:grid-cols-12 gap-8">
                                    <div className="lg:col-span-4 space-y-6">
                                        <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/5 space-y-6">
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Contenido Objetivo</label>
                                                <textarea
                                                    value={topic}
                                                    onChange={(e) => setTopic(e.target.value)}
                                                    placeholder="Describe tu idea viral..."
                                                    className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-sm text-white focus:border-cyan-500 focus:outline-none h-32 resize-none"
                                                />
                                            </div>

                                            <div className="space-y-4">
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div>
                                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Formato</label>
                                                        <select value={mode} onChange={(e) => setMode(e.target.value as ContentMode)} className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-xs text-white uppercase font-bold focus:border-cyan-500">
                                                            <option value="video">Short Video</option>
                                                            <option value="image">Viral Image</option>
                                                            <option value="text">Hook Text</option>
                                                            <option value="landing_page">Landing Page</option>
                                                        </select>
                                                    </div>
                                                    <div>
                                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Plataforma</label>
                                                        <select value={platform} onChange={(e) => setPlatform(e.target.value as Platform)} className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-xs text-white uppercase font-bold focus:border-cyan-500">
                                                            <option value="tiktok">TikTok</option>
                                                            <option value="instagram">Instagram</option>
                                                            <option value="youtube">YouTube</option>
                                                            <option value="twitter">X / Twitter</option>
                                                        </select>
                                                    </div>
                                                </div>
                                            </div>

                                            <button
                                                onClick={handleGenerate}
                                                disabled={isGenerating || !topic.trim()}
                                                className="w-full py-4 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl font-black italic uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:grayscale flex items-center justify-center gap-3 shadow-lg shadow-cyan-900/20"
                                            >
                                                {isGenerating ? <Loader2 className="animate-spin w-5 h-5" /> : <Zap className="w-5 h-5 fill-white" />}
                                                {isGenerating ? genStep : 'GENERAR ACTIVO'}
                                            </button>
                                        </div>
                                    </div>

                                    <div className="lg:col-span-8 min-h-[500px] flex flex-col">
                                        {result ? (
                                            <div className="flex-1 bg-slate-900/50 rounded-2xl border border-white/5 overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-500">
                                                <div className="flex items-center gap-1 bg-black/20 p-2 border-b border-white/5">
                                                    {[
                                                        { id: 'preview', label: 'Preview', icon: Eye },
                                                        { id: 'script', label: 'Script', icon: FileText },
                                                        { id: 'analysis', label: 'Analysis', icon: BarChart3 }
                                                    ].map(tab => (
                                                        <button
                                                            key={tab.id}
                                                            onClick={() => setActiveTab(tab.id as any)}
                                                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab.id ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-white'}`}
                                                        >
                                                            <tab.icon className="w-3 h-3" /> {tab.label}
                                                        </button>
                                                    ))}
                                                </div>

                                                <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
                                                    {activeTab === 'preview' && (
                                                        <div className="h-full flex flex-col items-center justify-center gap-6">
                                                            {isRendering ? (
                                                                <div className="flex flex-col items-center gap-4">
                                                                    <div className="w-16 h-16 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin"></div>
                                                                    <p className="text-cyan-400 font-mono text-xs animate-pulse">{genStep}</p>
                                                                </div>
                                                            ) : (
                                                                <>
                                                                    <SocialPreview content={result} platform={platform} />
                                                                    <div className="flex gap-4">
                                                                        <button onClick={handleScheduleContent} className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-white/10 flex items-center gap-2">
                                                                            <CalendarIcon className="w-4 h-4" /> Programar
                                                                        </button>
                                                                        <button onClick={handleDownload} className="px-6 py-3 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-cyan-500/20 flex items-center gap-2">
                                                                            <Download className="w-4 h-4" /> Descargar
                                                                        </button>
                                                                    </div>
                                                                </>
                                                            )}
                                                        </div>
                                                    )}
                                                    {activeTab === 'analysis' && <ViralAnalysis content={result} />}
                                                    {activeTab === 'script' && (
                                                        <div className="space-y-4 font-mono text-sm text-slate-300">
                                                            <div className="p-4 bg-black/40 rounded-xl border border-white/5">
                                                                <span className="text-cyan-500 font-bold block mb-2">// HOOK</span>
                                                                {result.hook}
                                                            </div>
                                                            <div className="p-4 bg-black/40 rounded-xl border border-white/5 whitespace-pre-wrap">
                                                                <span className="text-purple-500 font-bold block mb-2">// BODY</span>
                                                                {result.body}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="flex-1 flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-white/5 rounded-2xl">
                                                <Wand2 className="w-12 h-12 text-slate-700 mb-4" />
                                                <h3 className="text-lg font-black text-slate-500 uppercase tracking-widest">Esperando Input Neural</h3>
                                                <p className="text-slate-600 text-xs mt-2 max-w-sm">Configura los parámetros de misión y lanza el protocolo de síntesis.</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {view === 'calendar' && (
                        <div className="h-full flex flex-col bg-[#020617] animate-in overflow-y-auto p-8 md:p-16 lg:p-24 custom-scrollbar">
                            <NeuralCalendar events={user.scheduledPosts} onRemoveEvent={removeScheduledPost} />
                        </div>
                    )}

                    {view === 'ab-test' && (
                        <div className="h-full flex flex-col bg-[#020617] animate-in overflow-y-auto p-8 md:p-16 lg:p-24 custom-scrollbar">
                            <ABTester />
                        </div>
                    )}

                    {view === 'trends' && (
                        <div className="h-full flex flex-col bg-[#020617] animate-in overflow-y-auto custom-scrollbar">
                            <div className="max-w-7xl mx-auto w-full p-8 md:p-16 space-y-16">
                                {/* Oracle Header */}
                                <header className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10 border-b border-white/5 pb-16">
                                    <div className="space-y-6">
                                        <div className="flex items-center gap-3">
                                            <div className="bg-cyan-500/10 p-2 rounded-lg border border-cyan-500/20">
                                                <Radio className="w-5 h-5 text-cyan-400 animate-pulse" />
                                            </div>
                                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.6em]">Neural Trend Interceptor</span>
                                        </div>
                                        <h2 className="text-6xl md:text-[8rem] font-black text-white uppercase italic tracking-tighter font-heading leading-none">TREND <span className="neon-text">ORACLE</span></h2>
                                        <p className="text-slate-400 font-bold uppercase tracking-widest text-lg border-l-4 border-cyan-500 pl-8 max-w-3xl">
                                            Monitoreo de flujos algorítmicos en tiempo real. Intercepta picos de atención antes que tu competencia.
                                        </p>
                                    </div>
                                    <div className="flex flex-col items-center gap-6 w-full lg:w-auto">
                                        <button
                                            onClick={handleScanTrends}
                                            disabled={isScanning}
                                            className="btn-vloop w-full lg:w-auto px-16 py-8 rounded-[2.5rem] text-xl flex items-center justify-center gap-6 shadow-3xl active:scale-95 disabled:grayscale"
                                        >
                                            {isScanning ? <Loader2 className="animate-spin w-8 h-8" /> : <Radar className="animate-pulse w-8 h-8" />} INICIAR ESCANEO GLOBAL
                                        </button>
                                        <div className="flex gap-4 text-[10px] font-black text-slate-600 uppercase tracking-widest">
                                            <span className="flex items-center gap-2"><Globe className="w-3 h-3" /> Worldwide Sync</span>
                                            <span className="flex items-center gap-2"><ShieldCheck className="w-3 h-3 text-cyan-500" /> Secure Protocol</span>
                                        </div>
                                    </div>
                                </header>

                                {isScanning ? (
                                    <div className="py-24 flex flex-col lg:flex-row gap-16 items-center lg:items-start animate-in">
                                        <div className="flex-1 space-y-12 w-full">
                                            <div className="pop-card p-10 bg-slate-900/60 space-y-8 border-cyan-500/20 relative overflow-hidden">
                                                <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-[100px] animate-pulse"></div>
                                                <div className="flex items-center justify-between border-b border-white/5 pb-6">
                                                    <h4 className="text-[10px] font-black text-cyan-400 uppercase tracking-widest flex items-center gap-3">
                                                        <Terminal className="w-4 h-4" /> Interception_Logs
                                                    </h4>
                                                    <span className="text-[10px] font-mono text-slate-600">LIVE_DATA_STREAM</span>
                                                </div>
                                                <div className="space-y-4 font-mono text-[11px] text-slate-400 min-h-[150px]">
                                                    {trendLogs.map((log, i) => (
                                                        <div key={i} className="flex gap-4">
                                                            <span className="text-cyan-800">[{new Date().toLocaleTimeString()}]</span>
                                                            <span className="text-slate-200">{log}</span>
                                                        </div>
                                                    ))}
                                                    <div className="w-2 h-4 bg-cyan-500 animate-pulse inline-block ml-2"></div>
                                                </div>
                                            </div>
                                            <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden">
                                                <div className="h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 w-[60%] animate-pulse"></div>
                                            </div>
                                        </div>
                                        <div className="w-full lg:w-[400px] flex flex-col items-center gap-8 text-center p-12 bg-white/5 rounded-[3rem] border border-white/5">
                                            <RadioTower className="w-24 h-24 text-cyan-400 animate-bounce" />
                                            <div className="space-y-4">
                                                <MatrixText text="Sincronizando_Satélites..." className="text-cyan-400 text-2xl font-black uppercase tracking-[0.3em]" />
                                                <p className="text-slate-500 text-[10px] font-bold uppercase leading-relaxed">Filtrando patrones de retención en 14 clústeres de datos.</p>
                                            </div>
                                        </div>
                                    </div>
                                ) : trends.length > 0 ? (
                                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in pb-40">
                                        {trends.map((trend, i) => (
                                            <div key={i} className="pop-card flex flex-col overflow-hidden group hover:border-cyan-500 transition-all">
                                                <div className="p-8 border-b border-white/5 bg-slate-900/30 flex justify-between items-center">
                                                    <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center gap-2 ${trend.platform === 'tiktok' ? 'bg-black text-white' :
                                                        trend.platform === 'instagram' ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' :
                                                            trend.platform === 'youtube' ? 'bg-red-600 text-white' : 'bg-slate-700 text-white'
                                                        }`}>
                                                        {trend.platform === 'tiktok' && <Music className="w-3 h-3" />}
                                                        {trend.platform === 'instagram' && <Instagram className="w-3 h-3" />}
                                                        {trend.platform === 'youtube' && <Youtube className="w-3 h-3" />}
                                                        {trend.platform}
                                                    </div>
                                                    <div className="flex items-center gap-2 text-cyan-400">
                                                        <TrendingUp className="w-4 h-4" />
                                                        <span className="text-[10px] font-black">94.2%</span>
                                                    </div>
                                                </div>

                                                <div className="p-10 space-y-6 flex-1">
                                                    <h3 className="text-3xl font-black text-white uppercase italic leading-tight font-heading group-hover:text-cyan-400 transition-colors">
                                                        {trend.title}
                                                    </h3>
                                                    <p className="text-slate-500 text-[11px] font-bold uppercase leading-relaxed italic line-clamp-3">
                                                        {trend.description}
                                                    </p>

                                                    <div className="grid grid-cols-2 gap-4 pt-4">
                                                        <div className="space-y-2">
                                                            <span className="text-8px font-black text-slate-700 uppercase tracking-widest block">VELOCITY</span>
                                                            <div className="h-1 w-full bg-slate-900 rounded-full overflow-hidden">
                                                                <div className="h-full bg-cyan-500 w-[85%]"></div>
                                                            </div>
                                                        </div>
                                                        <div className="space-y-2">
                                                            <span className="text-8px font-black text-slate-700 uppercase tracking-widest block">DOPAMINE_LVL</span>
                                                            <div className="h-1 w-full bg-slate-900 rounded-full overflow-hidden">
                                                                <div className="h-full bg-pink-500 w-[92%]"></div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : null}
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default App;
