
import { useState, useEffect, useRef, useCallback } from "react";

const DEFAULT_THEMES = [
    { id: "midnight", name: "Midnight Blue", primary: "#4f8ef7", bg: "#0d1117", card: "#161b22", text: "#e6edf3", accent: "#1f6feb", muted: "#8b949e" },
    { id: "forest", name: "Forest Green", primary: "#4ade80", bg: "#0a1a0d", card: "#0f2412", text: "#d1fae5", accent: "#16a34a", muted: "#6ee7b7" },
    { id: "sunset", name: "Sunset", primary: "#fb923c", bg: "#1a0800", card: "#2a1000", text: "#fed7aa", accent: "#ea580c", muted: "#fdba74" },
    { id: "lavender", name: "Lavender", primary: "#a78bfa", bg: "#0d0a1a", card: "#160f2a", text: "#ede9fe", accent: "#7c3aed", muted: "#c4b5fd" },
    { id: "cherry", name: "Cherry", primary: "#f472b6", bg: "#1a0010", card: "#2a0018", text: "#fce7f3", accent: "#db2777", muted: "#f9a8d4" },
    { id: "cyberpunk", name: "Cyberpunk", primary: "#facc15", bg: "#080808", card: "#101010", text: "#fef9c3", accent: "#a21caf", muted: "#fde047" },
    { id: "arctic", name: "Arctic", primary: "#38bdf8", bg: "#080e1a", card: "#0c1628", text: "#e0f2fe", accent: "#0284c7", muted: "#7dd3fc" },
    { id: "mocha", name: "Mocha", primary: "#d4a574", bg: "#120a02", card: "#1e1006", text: "#f5e6d3", accent: "#92400e", muted: "#e8c9a0" },
    { id: "ocean", name: "Ocean", primary: "#22d3ee", bg: "#00121a", card: "#001e2a", text: "#cffafe", accent: "#0891b2", muted: "#67e8f9" },
    { id: "rose", name: "Rose Gold", primary: "#fb7185", bg: "#140008", card: "#200010", text: "#ffe4e6", accent: "#e11d48", muted: "#fda4af" },
];

const DEFAULT_BACKGROUNDS = [
    { id: "dark", name: "Dark", style: "linear-gradient(145deg,#0d1117 0%,#161b22 100%)" },
    { id: "forest", name: "Forest", style: "linear-gradient(160deg,#071a09 0%,#0f2a12 50%,#071a09 100%)" },
    { id: "rain", name: "Rain", style: "linear-gradient(180deg,#0d1520 0%,#1a2a3a 50%,#0a1018 100%)" },
    { id: "space", name: "Space", style: "radial-gradient(ellipse at 30% 20%,#1a0a2e 0%,#000000 60%)" },
    { id: "minimal", name: "Minimal", style: "linear-gradient(135deg,#f1f5f9 0%,#e2e8f0 100%)" },
    { id: "coffee", name: "Coffee Shop", style: "linear-gradient(145deg,#1c0f08 0%,#3a1e0e 50%,#241408 100%)" },
    { id: "library", name: "Library", style: "linear-gradient(145deg,#130f06 0%,#251e0a 50%,#1a1508 100%)" },
    { id: "cabin", name: "Cozy Cabin", style: "linear-gradient(160deg,#120500 0%,#2e0e00 50%,#1a0800 100%)" },
    { id: "tokyo", name: "Tokyo Night", style: "linear-gradient(145deg,#050010 0%,#130020 40%,#080015 100%)" },
    { id: "underwater", name: "Underwater", style: "linear-gradient(180deg,#001525 0%,#002a4a 50%,#001525 100%)" },
    { id: "zen", name: "Zen Garden", style: "linear-gradient(145deg,#0f0f06 0%,#1e1e08 50%,#141408 100%)" },
];

const QUOTES = [
    "Focus on the step in front of you, not the whole staircase.",
    "Small progress is still progress.",
    "You don't have to be great to start, but you have to start to be great.",
    "One session at a time.",
    "The secret of getting ahead is getting started.",
    "Discipline is choosing what you want most over what you want now.",
    "Deep work is the superpower of the 21st century.",
    "Your future self will thank you.",
    "Concentrate all your thoughts upon the work at hand.",
    "Do the hard work, especially when you don't feel like it.",
];

const AMBIENCE = [
    { id: "none", name: "None" },
    { id: "lofi", name: "Lo-fi" },
    { id: "rain", name: "Rain" },
    { id: "white", name: "White Noise" },
    { id: "coffee", name: "Café" },
    { id: "fire", name: "Fireplace" },
];

const TIMER_PRESETS = [
    { name: "Classic", focus: 25, short: 5, long: 15, label: "Focus Session" },
    { name: "Deep Work", focus: 50, short: 10, long: 20, label: "Deep Work" },
    { name: "Study Sprint", focus: 45, short: 8, long: 15, label: "Study" },
    { name: "Quick Focus", focus: 15, short: 3, long: 10, label: "Quick Focus" },
];

const Icons = {
    Timer: () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    Stats: () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
    Gallery: () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
    AI: () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    Play: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>,
    Pause: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>,
    Reset: () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-4.96"/></svg>,
    Check: () => <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
    X: () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    Plus: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    ChevronDown: () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>,
    ChevronUp: () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"/></svg>,
    Flame: () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>,
    Send: () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
    List: () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>,
    Sliders: () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>,
    Focus: () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M3 9a9 9 0 0 1 9-9"/><path d="M21 9a9 9 0 0 0-9-9"/><path d="M3 15a9 9 0 0 0 9 9"/><path d="M21 15a9 9 0 0 1-9 9"/></svg>,
    Music: () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>,
};

function pad(n) { return String(n).padStart(2, "0"); }
function fmtTime(s) { return `${pad(Math.floor(s / 60))}:${pad(s % 60)}`; }
function todayKey() { return new Date().toISOString().slice(0, 10); }

function useStorage(key, def) {
    const [val, setVal] = useState(() => {
        try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : def; } catch { return def; }
    });
    useEffect(() => { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} }, [key, val]);
    return [val, setVal];
}

// ── AI Music Player ─────────────────────────────────────────────────────────
// Interprets a simple JSON music spec and plays it with Web Audio API
function playAIMusic(ctx, spec, gainNodeRef) {
    // spec: { bpm, notes: [{freq, time, duration, type}], loop }
    // Returns a cleanup fn
    const nodes = [];
    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.18;
    masterGain.connect(ctx.destination);
    gainNodeRef.current = masterGain;

    const scheduleNotes = (offset = 0) => {
        const beatLen = 60 / (spec.bpm || 80);
        spec.notes.forEach(n => {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            const t = ctx.currentTime + offset + (n.time || 0) * beatLen;
            const dur = (n.duration || 0.5) * beatLen;
            osc.type = n.type || "sine";
            osc.frequency.value = n.freq || 220;
            osc.connect(g); g.connect(masterGain);
            g.gain.setValueAtTime(0, t);
            g.gain.linearRampToValueAtTime(0.8, t + 0.02);
            g.gain.exponentialRampToValueAtTime(0.001, t + dur);
            osc.start(t); osc.stop(t + dur + 0.05);
            nodes.push(osc);
        });
    };

    const totalBeats = Math.max(...spec.notes.map(n => (n.time || 0) + (n.duration || 0.5)));
    const totalTime = (totalBeats * 60) / (spec.bpm || 80);

    scheduleNotes(0);
    let loopTimer = null;
    if (spec.loop) {
        loopTimer = setInterval(() => scheduleNotes(0), (totalTime + 0.1) * 1000);
    }

    return () => {
        if (loopTimer) clearInterval(loopTimer);
        nodes.forEach(n => { try { n.stop(); } catch {} });
        try { masterGain.disconnect(); } catch {}
    };
}

export default function App() {
    const [themeId, setThemeId] = useStorage("pomo_theme", "midnight");
    const [bgId, setBgId] = useStorage("pomo_bg", "dark");
    const [customThemes, setCustomThemes] = useStorage("pomo_custom_themes", []);
    const [customBgs, setCustomBgs] = useStorage("pomo_custom_bgs", []);
    const [timerConfig, setTimerConfig] = useStorage("pomo_timer", { focus: 25, short: 5, long: 15, label: "Focus Session" });
    const [recentTimers, setRecentTimers] = useStorage("pomo_recent_timers", []);
    const [todos, setTodos] = useStorage("pomo_todos", []);
    const [recentTodos, setRecentTodos] = useStorage("pomo_recent_todos", []);
    const [stats, setStats] = useStorage("pomo_stats", {});
    const [streak, setStreak] = useStorage("pomo_streak", { count: 0, lastDate: "" });
    const [customQuotes, setCustomQuotes] = useStorage("pomo_quotes", []);
    const [ambienceId, setAmbienceId] = useStorage("pomo_ambience", "none");
    const [volume, setVolume] = useStorage("pomo_volume", 0.5);
    const [aiMusic, setAiMusic] = useStorage("pomo_ai_music", null); // {name, spec}

    const allThemes = [...DEFAULT_THEMES, ...customThemes];
    const allBgs = [...DEFAULT_BACKGROUNDS, ...customBgs];
    const theme = allThemes.find(t => t.id === themeId) || allThemes[0];
    const bg = allBgs.find(b => b.id === bgId) || allBgs[0];
    const allQuotes = [...QUOTES, ...customQuotes];

    const [mode, setMode] = useState("focus");
    const [secondsLeft, setSecondsLeft] = useState(timerConfig.focus * 60);
    const [running, setRunning] = useState(false);
    const [sessionCount, setSessionCount] = useState(0);
    const [quote, setQuote] = useState(allQuotes[Math.floor(Math.random() * allQuotes.length)]);
    const [showQuote, setShowQuote] = useState(true);
    const [panel, setPanel] = useState("timer");
    const [focusMode, setFocusMode] = useState(false);
    const [focusTodoOpen, setFocusTodoOpen] = useState(true);
    const [todoOpen, setTodoOpen] = useState(true);
    const [todoInput, setTodoInput] = useState("");
    const [focusTodoInput, setFocusTodoInput] = useState("");
    const [activeTask, setActiveTask] = useState("");
    const [statsView, setStatsView] = useState("weekly");
    const [aiInput, setAiInput] = useState("");
    const [aiMessages, setAiMessages] = useState([{ role: "assistant", content: "Hello! I can create custom timer lengths, themes, backgrounds, tasks, quotes, and even compose custom music for you. What would you like?" }]);
    const [aiLoading, setAiLoading] = useState(false);
    const [settingsOpen, setSettingsOpen] = useState(false);
    const [showRecentTimers, setShowRecentTimers] = useState(false);
    const [showRecentTodos, setShowRecentTodos] = useState(false);
    const [hoveredDay, setHoveredDay] = useState(null);
    const [hoveredWeekDay, setHoveredWeekDay] = useState(null);
    const [tempTimer, setTempTimer] = useState({ ...timerConfig });
    const [aiMusicPlaying, setAiMusicPlaying] = useState(false);

    const intervalRef = useRef(null);
    const audioCtxRef = useRef(null);
    const ambienceNodesRef = useRef([]);
    const aiScrollRef = useRef(null);
    const aiMusicCleanupRef = useRef(null);
    const aiMusicGainRef = useRef(null);

    const isLight = bgId === "minimal";
    const textColor = isLight ? "#1e293b" : theme.text;
    const mutedColor = isLight ? "#64748b" : theme.muted;
    const cardBg = isLight ? "rgba(255,255,255,0.82)" : `${theme.card}e0`;
    const borderColor = isLight ? "rgba(0,0,0,0.08)" : `${theme.primary}20`;

    const totalSecs = mode === "focus" ? timerConfig.focus * 60 : mode === "short" ? timerConfig.short * 60 : timerConfig.long * 60;
    const progress = 1 - secondsLeft / totalSecs;
    const SIZE = 260, CX = SIZE / 2, R = 108, circ = 2 * Math.PI * R;

    const getCtx = () => {
        if (!audioCtxRef.current) audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtxRef.current.state === "suspended") audioCtxRef.current.resume();
        return audioCtxRef.current;
    };

    const playChime = useCallback(() => {
        try {
            const ctx = getCtx();
            [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
                const osc = ctx.createOscillator(), env = ctx.createGain();
                const t = ctx.currentTime + i * 0.18;
                osc.connect(env); env.connect(ctx.destination);
                osc.type = "sine"; osc.frequency.value = freq;
                env.gain.setValueAtTime(0, t);
                env.gain.linearRampToValueAtTime(0.35, t + 0.02);
                env.gain.exponentialRampToValueAtTime(0.001, t + 1.0);
                osc.start(t); osc.stop(t + 1.0);
            });
        } catch(e) { console.warn("Chime:", e); }
    }, []);

    const stopAmbience = useCallback(() => {
        ambienceNodesRef.current.forEach(n => { try { n.osc?.stop(); } catch {} });
        ambienceNodesRef.current = [];
    }, []);

    const startAmbience = useCallback((id, vol) => {
        stopAmbience();
        if (id === "none") return;
        try {
            const ctx = getCtx();
            const nodes = [];
            if (["white","rain","coffee","fire"].includes(id)) {
                const buf = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
                const data = buf.getChannelData(0);
                for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
                const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
                const g = ctx.createGain(); g.gain.value = vol * 0.15;
                if (id === "rain" || id === "coffee") {
                    const f = ctx.createBiquadFilter(); f.type = "bandpass";
                    f.frequency.value = id === "rain" ? 800 : 400; f.Q.value = 0.5;
                    src.connect(f); f.connect(g);
                } else if (id === "fire") {
                    const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 300;
                    src.connect(f); f.connect(g);
                } else { src.connect(g); }
                g.connect(ctx.destination); src.start();
                nodes.push({ osc: src, g });
            } else if (id === "lofi") {
                [130.81, 164.81, 196, 220, 261.63].forEach(freq => {
                    const osc = ctx.createOscillator(), g = ctx.createGain();
                    osc.type = "triangle"; osc.frequency.value = freq;
                    g.gain.value = vol * 0.04;
                    osc.connect(g); g.connect(ctx.destination); osc.start();
                    nodes.push({ osc, g });
                });
            }
            ambienceNodesRef.current = nodes;
        } catch(e) { console.warn("Ambience:", e); }
    }, [stopAmbience]);

    useEffect(() => {
        if (ambienceId !== "none") startAmbience(ambienceId, volume);
        else stopAmbience();
        return stopAmbience;
    }, [ambienceId, volume, startAmbience, stopAmbience]);

    // AI Music controls
    const startAiMusic = useCallback(() => {
        if (!aiMusic) return;
        try {
            const ctx = getCtx();
            if (aiMusicCleanupRef.current) { aiMusicCleanupRef.current(); aiMusicCleanupRef.current = null; }
            aiMusicCleanupRef.current = playAIMusic(ctx, aiMusic.spec, aiMusicGainRef);
            setAiMusicPlaying(true);
        } catch(e) { console.warn("AI Music:", e); }
    }, [aiMusic]);

    const stopAiMusic = useCallback(() => {
        if (aiMusicCleanupRef.current) { aiMusicCleanupRef.current(); aiMusicCleanupRef.current = null; }
        setAiMusicPlaying(false);
    }, []);

    useEffect(() => {
        if (aiMusicGainRef.current) aiMusicGainRef.current.gain.value = volume * 0.18 / 0.18 * volume;
    }, [volume]);

    const recordPomodoro = useCallback(() => {
        const today = todayKey();
        setStats(s => { const n = { ...s }; n[today] = (n[today] || 0) + 1; return n; });
        setStreak(s => {
            const d = new Date(); d.setDate(d.getDate() - 1);
            const yesterday = d.toISOString().slice(0, 10);
            const t = todayKey();
            if (s.lastDate === t) return s;
            if (s.lastDate === yesterday) return { count: s.count + 1, lastDate: t };
            return { count: 1, lastDate: t };
        });
    }, [setStats, setStreak]);

    const nextMode = useCallback(sess => setMode(sess % 4 === 0 ? "long" : "short"), []);

    useEffect(() => {
        if (!running) return;
        intervalRef.current = setInterval(() => {
            setSecondsLeft(s => {
                if (s <= 1) {
                    clearInterval(intervalRef.current);
                    playChime(); setRunning(false);
                    if (mode === "focus") { recordPomodoro(); setSessionCount(c => { const n = c + 1; nextMode(n); return n; }); }
                    return 0;
                }
                return s - 1;
            });
        }, 1000);
        return () => clearInterval(intervalRef.current);
    }, [running, mode, playChime, recordPomodoro, nextMode]);

    const getModeSeconds = (m, cfg) => m === "focus" ? cfg.focus * 60 : m === "short" ? cfg.short * 60 : cfg.long * 60;
    const startTimer = () => { getCtx(); if (secondsLeft === 0) setSecondsLeft(getModeSeconds(mode, timerConfig)); setShowQuote(false); setRunning(true); };
    const pauseTimer = () => { setRunning(false); clearInterval(intervalRef.current); };
    const resetTimer = () => {
        setRunning(false); clearInterval(intervalRef.current);
        setSecondsLeft(getModeSeconds(mode, timerConfig));
        setQuote(allQuotes[Math.floor(Math.random() * allQuotes.length)]);
        setShowQuote(true);
    };
    const switchMode = m => {
        setRunning(false); clearInterval(intervalRef.current);
        setMode(m); setSecondsLeft(getModeSeconds(m, timerConfig));
        setShowQuote(true); setQuote(allQuotes[Math.floor(Math.random() * allQuotes.length)]);
    };
    const applyTimerConfig = cfg => {
        setTimerConfig(cfg); setTempTimer(cfg);
        setRunning(false); clearInterval(intervalRef.current);
        setSecondsLeft(getModeSeconds(mode, cfg));
        setRecentTimers(r => [cfg, ...r.filter(t => t.name !== cfg.name)].slice(0, 5));
    };

    const addTodo = (text) => {
        if (!text?.trim()) return;
        const item = { id: Date.now(), text: text.trim(), done: false };
        const newList = [item, ...todos];
        setTodos(newList); setRecentTodos(r => [newList, ...r].slice(0, 5));
    };
    const toggleTodo = id => setTodos(t => t.map(x => x.id === id ? { ...x, done: !x.done } : x));
    const deleteTodo = id => setTodos(t => t.filter(x => x.id !== id));

    const getWeekDays = () => Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); return d.toISOString().slice(0, 10); });
    const getMonthCalendar = () => {
        const today = new Date(), year = today.getFullYear(), month = today.getMonth();
        const firstDay = new Date(year, month, 1).getDay(), daysInMonth = new Date(year, month + 1, 0).getDate();
        const cells = [];
        for (let i = 0; i < firstDay; i++) cells.push(null);
        for (let d = 1; d <= daysInMonth; d++) {
            const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
            cells.push({ day: d, key });
        }
        return { cells, monthName: today.toLocaleDateString("en", { month: "long", year: "numeric" }) };
    };
    const maxStat = days => Math.max(1, ...days.filter(Boolean).map(d => stats[d] || 0));

    const sendAI = async () => {
        if (!aiInput.trim() || aiLoading) return;
        const userMsg = aiInput.trim(); setAiInput("");
        const newMsgs = [...aiMessages, { role: "user", content: userMsg }];
        setAiMessages(newMsgs); setAiLoading(true);

        const systemPrompt = `You are an AI assistant in a Pomodoro productivity app. Help users customize their experience.
Current: timer focus=${timerConfig.focus}min, short=${timerConfig.short}min, long=${timerConfig.long}min, theme=${theme.name}, bg=${bg.name}.
Return JSON in <action></action> tags for any action:
- Timer: {"type":"timer","focus":25,"short":5,"long":15,"label":"Focus","name":"My Timer"}
- Theme: {"type":"theme","id":"uid_nospaces","name":"Name","primary":"#hex","bg":"#hex","card":"#hex","text":"#hex","accent":"#hex","muted":"#hex"}
- Background: {"type":"background","id":"uid_nospaces","name":"Name","style":"css gradient string"}
- Todo: {"type":"todo","text":"Task"}
- Quote: {"type":"quote","text":"Quote text"}
- Music: {"type":"music","name":"Track Name","spec":{"bpm":80,"loop":true,"notes":[{"freq":261.63,"time":0,"duration":0.5,"type":"sine"},...]}}
  Music spec: bpm=tempo, notes array where time=beat offset, duration=beats, freq=Hz, type=sine/triangle/sawtooth/square.
  Create 8-16 note melodic patterns. Good frequencies: C4=261.63, D4=293.66, E4=329.63, F4=349.23, G4=392, A4=440, B4=493.88, C5=523.25, D5=587.33, E5=659.25, G3=196, A3=220, C3=130.81.
  For lofi/ambient: use sine/triangle, slow bpm (60-80), gentle melodies. For energetic: sawtooth, higher bpm.
- Multi: {"type":"multi","actions":[...]}
For themes: bg very dark, card slightly lighter, text light/readable, primary vibrant. Be creative.`;

        try {
            const res = await fetch("https://api.anthropic.com/v1/messages", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1500, system: systemPrompt, messages: newMsgs.map(m => ({ role: m.role, content: m.content })) })
            });
            const data = await res.json();
            const raw = data.content?.[0]?.text || "Sorry, something went wrong.";
            const actionMatch = raw.match(/<action>([\s\S]*?)<\/action>/);
            const displayText = raw.replace(/<action>[\s\S]*?<\/action>/g, "").trim();
            if (actionMatch) {
                try {
                    const applyAction = a => {
                        if (a.type === "timer") applyTimerConfig(a);
                        if (a.type === "theme") { setCustomThemes(t => [...t.filter(x => x.id !== a.id), a]); setThemeId(a.id); }
                        if (a.type === "background") { setCustomBgs(b => [...b.filter(x => x.id !== a.id), a]); setBgId(a.id); }
                        if (a.type === "todo") { addTodo(a.text); }
                        if (a.type === "quote") setCustomQuotes(q => [...q, a.text]);
                        if (a.type === "music") { setAiMusic({ name: a.name, spec: a.spec }); stopAiMusic(); }
                        if (a.type === "multi") a.actions.forEach(applyAction);
                    };
                    applyAction(JSON.parse(actionMatch[1]));
                } catch(e) { console.warn("Action parse:", e); }
            }
            setAiMessages([...newMsgs, { role: "assistant", content: displayText }]);
        } catch { setAiMessages(m => [...m, { role: "assistant", content: "Connection failed. Please try again." }]); }
        setAiLoading(false);
    };

    useEffect(() => { if (aiScrollRef.current) aiScrollRef.current.scrollTop = aiScrollRef.current.scrollHeight; }, [aiMessages]);

    const card = (ex = {}) => ({ background: cardBg, backdropFilter: "blur(20px)", borderRadius: 18, border: `1px solid ${borderColor}`, ...ex });
    const pill = (active) => ({ padding: "6px 16px", borderRadius: 99, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, background: active ? theme.primary : "transparent", color: active ? (isLight ? "#fff" : "#000") : mutedColor, transition: "all 0.15s" });
    const inp = { background: `${theme.primary}0d`, border: `1px solid ${theme.primary}25`, borderRadius: 10, padding: "10px 14px", color: textColor, fontSize: 13, outline: "none", width: "100%", boxSizing: "border-box", fontFamily: "inherit" };

    const weekDays = getWeekDays();
    const { cells: monthCells, monthName } = getMonthCalendar();
    const today = todayKey();
    const pomosToday = stats[today] || 0;
    const WEEK_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    // ── Timer Ring SVG (shared between normal and focus mode) ─────────────────
    const TimerRing = ({ size = 260 }) => {
        const cx = size / 2, r = size * 0.415, c = 2 * Math.PI * r;
        return (
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                <defs>
                    <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={theme.primary} />
                        <stop offset="100%" stopColor={theme.accent} />
                    </linearGradient>
                    <filter id="ringGlow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="4" result="blur"/>
                        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                    </filter>
                </defs>
                <circle cx={cx} cy={cx} r={r} fill="none" stroke={`${theme.primary}18`} strokeWidth={size * 0.038} />
                <circle cx={cx} cy={cx} r={r} fill="none" stroke="url(#ringGrad)" strokeWidth={size * 0.038}
                        strokeDasharray={c} strokeDashoffset={c * (1 - progress)} strokeLinecap="round"
                        filter="url(#ringGlow)" transform={`rotate(-90 ${cx} ${cx})`}
                        style={{ transition: running ? "stroke-dashoffset 1s linear" : "stroke-dashoffset 0.3s ease" }} />
                <text x={cx} y={cx - size * 0.04} textAnchor="middle" dominantBaseline="middle"
                      style={{ fontSize: size * 0.175, fontWeight: 800, fill: theme.primary, fontFamily: "'Inter',monospace", letterSpacing: -2 }}>
                    {fmtTime(secondsLeft)}
                </text>
                <text x={cx} y={cx + size * 0.115} textAnchor="middle"
                      style={{ fontSize: size * 0.042, fill: mutedColor, fontFamily: "'Inter',sans-serif", letterSpacing: 1 }}>
                    {timerConfig.label?.toUpperCase()}
                </text>
            </svg>
        );
    };

    // ── FOCUS MODE ───────────────────────────────────────────────────────────
    if (focusMode) {
        return (
            <div style={{ width: "100vw", height: "100vh", background: bg.style, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Inter','Helvetica Neue',sans-serif", color: textColor, position: "relative", overflow: "hidden" }}>
                {/* Exit button */}
                <button onClick={() => setFocusMode(false)} style={{ position: "absolute", top: 20, right: 20, width: 38, height: 38, borderRadius: 10, border: `1px solid ${borderColor}`, background: cardBg, backdropFilter: "blur(12px)", color: mutedColor, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10 }}>
                    <Icons.X />
                </button>

                {/* Center: Timer */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
                    {/* Mode tabs */}
                    <div style={{ display: "flex", background: "rgba(255,255,255,0.07)", borderRadius: 99, padding: 3, gap: 2 }}>
                        {[["focus","Focus"],["short","Short"],["long","Long"]].map(([m,l]) => (
                            <button key={m} style={{ ...pill(mode === m), fontSize: 12 }} onClick={() => switchMode(m)}>{l}</button>
                        ))}
                    </div>

                    <TimerRing size={300} />

                    {showQuote && (
                        <p style={{ fontSize: 13, color: mutedColor, fontStyle: "italic", textAlign: "center", maxWidth: 320, lineHeight: 1.65, margin: 0 }}>"{quote}"</p>
                    )}

                    {/* Controls */}
                    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                        <button onClick={resetTimer} style={{ width: 40, height: 40, borderRadius: 10, border: `1px solid ${borderColor}`, background: cardBg, backdropFilter: "blur(8px)", color: mutedColor, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Icons.Reset />
                        </button>
                        <button onClick={running ? pauseTimer : startTimer} style={{ width: 60, height: 60, borderRadius: "50%", border: "none", cursor: "pointer", background: theme.primary, color: isLight ? "#fff" : "#000", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 28px ${theme.primary}66`, paddingLeft: running ? 0 : 2 }}>
                            {running ? <Icons.Pause /> : <Icons.Play />}
                        </button>
                        <div style={{ width: 40 }} />
                    </div>

                    {/* Streak/today */}
                    <div style={{ display: "flex", gap: 18, fontSize: 13, color: mutedColor }}>
                        <span><span style={{ color: theme.primary, fontWeight: 700 }}>{streak.count}</span> day streak</span>
                        <span><span style={{ color: theme.primary, fontWeight: 700 }}>{pomosToday}</span> today</span>
                    </div>
                </div>

                {/* Floating To-Do panel */}
                <div style={{ position: "absolute", bottom: 24, right: 24, width: 300, ...card({ padding: 0, overflow: "hidden" }) }}>
                    <button onClick={() => setFocusTodoOpen(v => !v)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "12px 16px", background: "none", border: "none", cursor: "pointer", color: textColor, boxSizing: "border-box" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                            <Icons.List />
                            <span style={{ fontWeight: 700, fontSize: 13 }}>To-Do</span>
                            {todos.filter(t => !t.done).length > 0 && <span style={{ fontSize: 10, padding: "2px 7px", borderRadius: 99, background: `${theme.primary}22`, color: theme.primary, fontWeight: 700 }}>{todos.filter(t => !t.done).length}</span>}
                        </div>
                        {focusTodoOpen ? <Icons.ChevronDown /> : <Icons.ChevronUp />}
                    </button>
                    {focusTodoOpen && (
                        <div style={{ padding: "0 14px 14px" }}>
                            <div style={{ display: "flex", gap: 7, marginBottom: 10 }}>
                                <input style={{ ...inp, flex: 1 }} placeholder="Add task..." value={focusTodoInput} onChange={e => setFocusTodoInput(e.target.value)} onKeyDown={e => { if (e.key === "Enter") { addTodo(focusTodoInput); setFocusTodoInput(""); } }} />
                                <button onClick={() => { addTodo(focusTodoInput); setFocusTodoInput(""); }} style={{ width: 36, height: 36, borderRadius: 9, border: "none", cursor: "pointer", background: theme.primary, color: isLight ? "#fff" : "#000", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Icons.Plus /></button>
                            </div>
                            <div style={{ maxHeight: 180, overflowY: "auto", display: "flex", flexDirection: "column", gap: 5 }}>
                                {todos.length === 0 && <div style={{ fontSize: 12, color: mutedColor, textAlign: "center", padding: "8px 0" }}>No tasks yet.</div>}
                                {todos.map(t => (
                                    <div key={t.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", background: `${theme.primary}08`, borderRadius: 9, border: `1px solid ${borderColor}` }}>
                                        <div onClick={() => toggleTodo(t.id)} style={{ width: 16, height: 16, borderRadius: 4, border: `2px solid ${t.done ? theme.primary : mutedColor}`, background: t.done ? theme.primary : "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0, transition: "all 0.15s" }}>
                                            {t.done && <Icons.Check />}
                                        </div>
                                        <span style={{ flex: 1, fontSize: 12, textDecoration: t.done ? "line-through" : "none", color: t.done ? mutedColor : textColor }}>{t.text}</span>
                                        <button onClick={() => deleteTodo(t.id)} style={{ background: "none", border: "none", cursor: "pointer", color: mutedColor, display: "flex", padding: 1 }}><Icons.X /></button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    // ── NORMAL MODE ──────────────────────────────────────────────────────────
    return (
        <div style={{ minHeight: "100vh", background: bg.style, fontFamily: "'Inter','Helvetica Neue',sans-serif", color: textColor }}>
            {/* Topbar */}
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 24px", background: isLight ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.3)", backdropFilter: "blur(16px)", borderBottom: `1px solid ${borderColor}`, flexWrap: "wrap" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke={theme.primary} strokeWidth="2"/>
                    <path d="M12 7v5l3 3" stroke={theme.primary} strokeWidth="2" strokeLinecap="round"/>
                </svg>
                <span style={{ fontWeight: 800, fontSize: 14, color: theme.primary, letterSpacing: -0.3 }}>Pomodoro</span>
                <div style={{ flex: 1 }} />
                <div style={{ display: "flex", gap: 2, background: isLight ? "rgba(0,0,0,0.06)" : "rgba(255,255,255,0.06)", borderRadius: 12, padding: 3 }}>
                    {[["timer", Icons.Timer, "Timer"], ["stats", Icons.Stats, "Stats"], ["gallery", Icons.Gallery, "Gallery"], ["ai", Icons.AI, "AI"]].map(([id, Icon, label]) => (
                        <button key={id} onClick={() => setPanel(id)} style={{ display: "flex", alignItems: "center", gap: 5, padding: "7px 14px", borderRadius: 9, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, background: panel === id ? (isLight ? "#fff" : theme.card) : "transparent", color: panel === id ? theme.primary : mutedColor, transition: "all 0.15s", boxShadow: panel === id ? "0 1px 4px rgba(0,0,0,0.15)" : "none" }}>
                            <Icon />{label}
                        </button>
                    ))}
                </div>
                <div style={{ flex: 1 }} />
                <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 13, color: mutedColor }}>
                        <Icons.Flame /><span style={{ fontWeight: 700, color: theme.primary }}>{streak.count}</span><span>day streak</span>
                    </div>
                    <div style={{ fontSize: 13, color: mutedColor }}>
                        <span style={{ fontWeight: 700, color: theme.primary }}>{pomosToday}</span> today
                    </div>
                    {/* Focus Mode Button */}
                    <button onClick={() => setFocusMode(true)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 10, border: `1px solid ${theme.primary}44`, background: `${theme.primary}14`, color: theme.primary, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
                        <Icons.Focus /> Focus Mode
                    </button>
                </div>
            </div>

            <div style={{ padding: "28px 24px", maxWidth: 1080, margin: "0 auto" }}>

                {/* TIMER */}
                {panel === "timer" && (
                    <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 20, alignItems: "flex-start" }}>
                        <div style={{ ...card({ padding: "32px 36px" }), minWidth: 0, boxSizing: "border-box" }}>
                            <div style={{ display: "flex", background: isLight ? "rgba(0,0,0,0.05)" : "rgba(255,255,255,0.05)", borderRadius: 99, padding: 3, marginBottom: 28, gap: 2 }}>
                                {[["focus","Focus"],["short","Short"],["long","Long"]].map(([m,l]) => (
                                    <button key={m} style={{ ...pill(mode === m), flex: 1, fontSize: 12 }} onClick={() => switchMode(m)}>{l}</button>
                                ))}
                            </div>
                            <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
                                <TimerRing size={248} />
                            </div>
                            {showQuote && <p style={{ fontSize: 12, color: mutedColor, fontStyle: "italic", textAlign: "center", margin: "0 0 20px", lineHeight: 1.65 }}>"{quote}"</p>}
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, marginBottom: 24 }}>
                                <button onClick={resetTimer} style={{ width: 38, height: 38, borderRadius: 10, border: `1px solid ${borderColor}`, background: "transparent", color: mutedColor, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Icons.Reset /></button>
                                <button onClick={running ? pauseTimer : startTimer} style={{ width: 56, height: 56, borderRadius: "50%", border: "none", cursor: "pointer", background: theme.primary, color: isLight ? "#fff" : "#000", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 20px ${theme.primary}55`, paddingLeft: running ? 0 : 2 }}>
                                    {running ? <Icons.Pause /> : <Icons.Play />}
                                </button>
                                <div style={{ width: 38 }} />
                            </div>
                            <div style={{ marginBottom: 20 }}>
                                <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: mutedColor, marginBottom: 7, textTransform: "uppercase" }}>Current Task</div>
                                <input style={inp} placeholder="What are you focusing on?" value={activeTask} onChange={e => setActiveTask(e.target.value)} />
                            </div>
                            <div style={{ marginBottom: 20 }}>
                                <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: mutedColor, marginBottom: 8, textTransform: "uppercase" }}>Ambience</div>
                                <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                                    {AMBIENCE.map(a => <button key={a.id} onClick={() => { getCtx(); setAmbienceId(a.id); }} style={{ ...pill(ambienceId === a.id), fontSize: 12, padding: "5px 12px" }}>{a.name}</button>)}
                                </div>
                                {ambienceId !== "none" && (
                                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10 }}>
                                        <span style={{ fontSize: 11, color: mutedColor }}>Vol</span>
                                        <input type="range" min={0} max={1} step={0.05} value={volume} onChange={e => setVolume(+e.target.value)} style={{ flex: 1, accentColor: theme.primary }} />
                                        <span style={{ fontSize: 11, color: mutedColor, width: 30 }}>{Math.round(volume * 100)}%</span>
                                    </div>
                                )}
                            </div>

                            {/* AI Music player */}
                            {aiMusic && (
                                <div style={{ marginBottom: 16, padding: "12px 14px", background: `${theme.primary}10`, borderRadius: 12, border: `1px solid ${theme.primary}25` }}>
                                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: mutedColor, marginBottom: 8, textTransform: "uppercase" }}>AI Music</div>
                                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                        <Icons.Music />
                                        <span style={{ fontSize: 12, flex: 1, color: textColor, fontWeight: 600 }}>{aiMusic.name}</span>
                                        <button onClick={() => { getCtx(); aiMusicPlaying ? stopAiMusic() : startAiMusic(); }} style={{ padding: "5px 12px", borderRadius: 8, border: "none", cursor: "pointer", background: aiMusicPlaying ? mutedColor : theme.primary, color: aiMusicPlaying ? textColor : (isLight ? "#fff" : "#000"), fontSize: 12, fontWeight: 600 }}>
                                            {aiMusicPlaying ? "Stop" : "Play"}
                                        </button>
                                    </div>
                                </div>
                            )}

                            <button onClick={() => setSettingsOpen(v => !v)} style={{ display: "flex", alignItems: "center", gap: 6, width: "100%", padding: "10px 14px", borderRadius: 10, border: `1px solid ${borderColor}`, background: "transparent", color: mutedColor, cursor: "pointer", fontSize: 12, fontWeight: 600, boxSizing: "border-box" }}>
                                <Icons.Sliders /><span>Timer Settings</span>
                                <span style={{ marginLeft: "auto" }}>{settingsOpen ? <Icons.ChevronUp /> : <Icons.ChevronDown />}</span>
                            </button>
                            {settingsOpen && (
                                <div style={{ marginTop: 12, padding: 16, background: `${theme.primary}09`, borderRadius: 12, border: `1px solid ${borderColor}` }}>
                                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: mutedColor, marginBottom: 10, textTransform: "uppercase" }}>Presets</div>
                                    <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 14 }}>
                                        {TIMER_PRESETS.map(p => <button key={p.name} onClick={() => applyTimerConfig(p)} style={{ ...pill(false), fontSize: 11, padding: "4px 12px", border: `1px solid ${borderColor}` }}>{p.name}</button>)}
                                    </div>
                                    {[["Focus (min)","focus"],["Short Break (min)","short"],["Long Break (min)","long"]].map(([label, key]) => (
                                        <div key={key} style={{ marginBottom: 10 }}>
                                            <div style={{ fontSize: 11, color: mutedColor, marginBottom: 5 }}>{label}</div>
                                            <input type="number" min={1} max={120} style={{ ...inp, width: 90 }} value={tempTimer[key]} onChange={e => setTempTimer(c => ({ ...c, [key]: +e.target.value }))} />
                                        </div>
                                    ))}
                                    <div style={{ marginBottom: 12 }}>
                                        <div style={{ fontSize: 11, color: mutedColor, marginBottom: 5 }}>Label</div>
                                        <input style={inp} value={tempTimer.label} onChange={e => setTempTimer(c => ({ ...c, label: e.target.value }))} />
                                    </div>
                                    <button onClick={() => { applyTimerConfig({ ...tempTimer, name: tempTimer.label || "Custom" }); setSettingsOpen(false); }} style={{ padding: "9px 20px", borderRadius: 9, border: "none", cursor: "pointer", background: theme.primary, color: isLight ? "#fff" : "#000", fontWeight: 700, fontSize: 13 }}>Apply</button>
                                </div>
                            )}
                        </div>

                        {/* Right col */}
                        <div style={{ minWidth: 0, display: "flex", flexDirection: "column", gap: 16 }}>
                            <div style={card({ padding: 20 })}>
                                <button onClick={() => setShowRecentTimers(v => !v)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", background: "none", border: "none", cursor: "pointer", color: textColor, padding: 0 }}>
                                    <span style={{ fontWeight: 700, fontSize: 14 }}>Recent Timers</span>
                                    {showRecentTimers ? <Icons.ChevronUp /> : <Icons.ChevronDown />}
                                </button>
                                {showRecentTimers && (
                                    <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 8 }}>
                                        {recentTimers.length === 0 && <div style={{ fontSize: 12, color: mutedColor }}>No recent timers yet.</div>}
                                        {recentTimers.map((t, i) => (
                                            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", background: `${theme.primary}0a`, borderRadius: 10, border: `1px solid ${borderColor}` }}>
                                                <div>
                                                    <div style={{ fontSize: 13, fontWeight: 600 }}>{t.name || "Custom"}</div>
                                                    <div style={{ fontSize: 11, color: mutedColor }}>Focus {t.focus}m · Short {t.short}m · Long {t.long}m</div>
                                                </div>
                                                <button onClick={() => applyTimerConfig(t)} style={{ padding: "5px 12px", borderRadius: 8, border: `1px solid ${theme.primary}44`, background: "transparent", color: theme.primary, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Use</button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <div style={card({ padding: 20 })}>
                                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: todoOpen ? 14 : 0 }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                                        <Icons.List />
                                        <span style={{ fontWeight: 700, fontSize: 14 }}>To-Do</span>
                                        {todos.filter(t => !t.done).length > 0 && <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 99, background: `${theme.primary}22`, color: theme.primary, fontWeight: 600 }}>{todos.filter(t => !t.done).length}</span>}
                                    </div>
                                    <div style={{ display: "flex", gap: 6 }}>
                                        <button onClick={() => setShowRecentTodos(v => !v)} style={{ ...pill(showRecentTodos), fontSize: 11, padding: "4px 12px" }}>History</button>
                                        <button onClick={() => setTodoOpen(v => !v)} style={{ background: "none", border: "none", cursor: "pointer", color: mutedColor, display: "flex" }}>{todoOpen ? <Icons.ChevronUp /> : <Icons.ChevronDown />}</button>
                                    </div>
                                </div>
                                {showRecentTodos && todoOpen && (
                                    <div style={{ marginBottom: 14, padding: 12, background: `${theme.primary}08`, borderRadius: 10, border: `1px solid ${borderColor}` }}>
                                        <div style={{ fontSize: 10, fontWeight: 700, color: mutedColor, marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.8 }}>Recent Lists</div>
                                        {recentTodos.length === 0 && <div style={{ fontSize: 12, color: mutedColor }}>No history yet.</div>}
                                        {recentTodos.slice(0, 5).map((list, i) => (
                                            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", borderBottom: i < recentTodos.length - 1 ? `1px solid ${borderColor}` : "none" }}>
                                                <span style={{ fontSize: 12, color: mutedColor }}>{list.slice(0, 2).map(t => t.text).join(", ")}{list.length > 2 ? ` +${list.length - 2}` : ""}</span>
                                                <button onClick={() => { setTodos(list); setShowRecentTodos(false); }} style={{ fontSize: 11, padding: "3px 10px", borderRadius: 6, border: `1px solid ${theme.primary}44`, background: "transparent", color: theme.primary, cursor: "pointer", fontWeight: 600 }}>Load</button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                {todoOpen && (
                                    <>
                                        <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                                            <input style={{ ...inp, flex: 1 }} placeholder="Add a task..." value={todoInput} onChange={e => setTodoInput(e.target.value)} onKeyDown={e => { if (e.key === "Enter") { addTodo(todoInput); setTodoInput(""); } }} />
                                            <button onClick={() => { addTodo(todoInput); setTodoInput(""); }} style={{ width: 40, height: 40, borderRadius: 10, border: "none", cursor: "pointer", background: theme.primary, color: isLight ? "#fff" : "#000", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Icons.Plus /></button>
                                        </div>
                                        <div style={{ display: "flex", flexDirection: "column", gap: 6, maxHeight: 260, overflowY: "auto" }}>
                                            {todos.length === 0 && <div style={{ fontSize: 12, color: mutedColor, textAlign: "center", padding: "14px 0" }}>Your task list is empty.</div>}
                                            {todos.map(t => (
                                                <div key={t.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", background: `${theme.primary}08`, borderRadius: 10, border: `1px solid ${borderColor}` }}>
                                                    <div onClick={() => toggleTodo(t.id)} style={{ width: 18, height: 18, borderRadius: 5, border: `2px solid ${t.done ? theme.primary : mutedColor}`, background: t.done ? theme.primary : "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0, transition: "all 0.15s" }}>
                                                        {t.done && <Icons.Check />}
                                                    </div>
                                                    <span style={{ flex: 1, fontSize: 13, textDecoration: t.done ? "line-through" : "none", color: t.done ? mutedColor : textColor }}>{t.text}</span>
                                                    <button onClick={() => deleteTodo(t.id)} style={{ background: "none", border: "none", cursor: "pointer", color: mutedColor, display: "flex", padding: 2 }}><Icons.X /></button>
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* STATS */}
                {panel === "stats" && (
                    <div style={{ maxWidth: 720 }}>
                        <h2 style={{ fontWeight: 800, fontSize: 22, letterSpacing: -0.5, margin: "0 0 24px" }}>Statistics</h2>
                        <div style={{ display: "flex", gap: 14, marginBottom: 24, flexWrap: "wrap" }}>
                            {[["Today", pomosToday, "sessions"], ["Streak", streak.count, "days"], ["All Time", Object.values(stats).reduce((a, b) => a + b, 0), "sessions"]].map(([label, val, unit]) => (
                                <div key={label} style={card({ padding: "20px 26px", flex: 1, minWidth: 110 })}>
                                    <div style={{ fontSize: 10, fontWeight: 700, color: mutedColor, letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 }}>{label}</div>
                                    <div style={{ fontSize: 38, fontWeight: 800, color: theme.primary, letterSpacing: -1, lineHeight: 1 }}>{val}</div>
                                    <div style={{ fontSize: 12, color: mutedColor, marginTop: 4 }}>{unit}</div>
                                </div>
                            ))}
                        </div>
                        <div style={card({ padding: 28 })}>
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22 }}>
                                <h3 style={{ fontWeight: 700, fontSize: 15, margin: 0 }}>Session History</h3>
                                <div style={{ display: "inline-flex", background: isLight ? "rgba(0,0,0,0.05)" : "rgba(255,255,255,0.05)", borderRadius: 99, padding: 3 }}>
                                    {["weekly","monthly"].map(v => <button key={v} style={{ ...pill(statsView === v), padding: "5px 16px", fontSize: 12 }} onClick={() => setStatsView(v)}>{v === "weekly" ? "Week" : "Month"}</button>)}
                                </div>
                            </div>
                            {statsView === "weekly" && (
                                <div style={{ display: "flex", gap: 8, alignItems: "flex-end", height: 140 }}>
                                    {weekDays.map(d => {
                                        const v = stats[d] || 0, max = maxStat(weekDays), barH = Math.max(4, (v / max) * 110);
                                        const isToday2 = d === today, isHov = hoveredWeekDay === d;
                                        const label = new Date(d + "T12:00:00").toLocaleDateString("en", { weekday: "short" });
                                        const dateLabel = new Date(d + "T12:00:00").toLocaleDateString("en", { month: "short", day: "numeric" });
                                        return (
                                            <div key={d} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 5, position: "relative" }}
                                                 onMouseEnter={() => setHoveredWeekDay(d)} onMouseLeave={() => setHoveredWeekDay(null)}>
                                                {isHov && <div style={{ position: "absolute", top: -36, left: "50%", transform: "translateX(-50%)", background: theme.card, border: `1px solid ${borderColor}`, borderRadius: 7, padding: "4px 10px", fontSize: 11, whiteSpace: "nowrap", color: textColor, zIndex: 10, boxShadow: "0 2px 8px rgba(0,0,0,0.3)" }}>{dateLabel}: {v} session{v !== 1 ? "s" : ""}</div>}
                                                <div style={{ width: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", height: 110 }}>
                                                    <div style={{ width: "100%", height: barH, background: isHov ? theme.primary : isToday2 ? theme.primary : `${theme.primary}55`, borderRadius: "6px 6px 4px 4px", transition: "height 0.3s, background 0.15s" }} />
                                                </div>
                                                <span style={{ fontSize: 11, color: isToday2 ? theme.primary : mutedColor, fontWeight: isToday2 ? 700 : 400 }}>{label}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                            {statsView === "monthly" && (
                                <div>
                                    <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 14 }}>{monthName}</div>
                                    <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 4, marginBottom: 6 }}>
                                        {WEEK_LABELS.map(l => <div key={l} style={{ textAlign: "center", fontSize: 11, fontWeight: 700, color: mutedColor, padding: "4px 0" }}>{l}</div>)}
                                    </div>
                                    <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 4 }}>
                                        {monthCells.map((cell, i) => {
                                            if (!cell) return <div key={`e-${i}`} />;
                                            const v = stats[cell.key] || 0, max = maxStat(monthCells.filter(Boolean).map(c => c.key));
                                            const intensity = max > 0 ? v / max : 0;
                                            const isToday2 = cell.key === today, isHov = hoveredDay === cell.key;
                                            const hex = Math.round(18 + intensity * 237).toString(16).padStart(2, "0");
                                            return (
                                                <div key={cell.key} onMouseEnter={() => setHoveredDay(cell.key)} onMouseLeave={() => setHoveredDay(null)}
                                                     style={{ position: "relative", aspectRatio: "1", borderRadius: 8, background: intensity === 0 ? `${theme.primary}10` : `${theme.primary}${hex}`, border: isToday2 ? `2px solid ${theme.primary}` : isHov ? `1px solid ${theme.primary}88` : "1px solid transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "default", transition: "border 0.15s", flexDirection: "column", gap: 1 }}>
                                                    <span style={{ fontSize: 12, fontWeight: isToday2 ? 800 : 500, color: isToday2 ? theme.primary : intensity > 0.5 ? textColor : mutedColor }}>{cell.day}</span>
                                                    {v > 0 && <span style={{ fontSize: 9, color: isToday2 ? theme.primary : textColor, opacity: 0.8, lineHeight: 1 }}>{v}</span>}
                                                    {isHov && v > 0 && <div style={{ position: "absolute", bottom: "110%", left: "50%", transform: "translateX(-50%)", background: theme.card, border: `1px solid ${borderColor}`, borderRadius: 7, padding: "4px 10px", fontSize: 11, whiteSpace: "nowrap", color: textColor, zIndex: 10, boxShadow: "0 2px 8px rgba(0,0,0,0.3)", pointerEvents: "none" }}>{v} session{v !== 1 ? "s" : ""}</div>}
                                                </div>
                                            );
                                        })}
                                    </div>
                                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 14 }}>
                                        <span style={{ fontSize: 11, color: mutedColor }}>Less</span>
                                        {[0.1,0.35,0.6,0.85,1].map(v => { const h = Math.round(18 + v * 237).toString(16).padStart(2,"0"); return <div key={v} style={{ width: 16, height: 16, borderRadius: 4, background: `${theme.primary}${h}` }} />; })}
                                        <span style={{ fontSize: 11, color: mutedColor }}>More</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* GALLERY */}
                {panel === "gallery" && (
                    <div style={{ maxWidth: 820 }}>
                        <h2 style={{ fontWeight: 800, fontSize: 22, letterSpacing: -0.5, margin: "0 0 24px" }}>Gallery</h2>
                        <div style={card({ padding: 28, marginBottom: 20 })}>
                            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 16, color: theme.primary }}>Themes</div>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                                {allThemes.map(t => {
                                    const isCustom = !!customThemes.find(c => c.id === t.id);
                                    return (
                                        <div key={t.id} onClick={() => setThemeId(t.id)} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", borderRadius: 12, border: `2px solid ${themeId === t.id ? t.primary : "transparent"}`, background: t.bg || "#111", transition: "all 0.15s", minWidth: 140, boxSizing: "border-box", boxShadow: themeId === t.id ? `0 0 0 4px ${t.primary}22` : "none" }}>
                                            <svg width="30" height="30" viewBox="0 0 30 30">
                                                <circle cx="15" cy="15" r="14" fill={t.card || "#222"} />
                                                <circle cx="15" cy="15" r="8" fill={t.accent || t.primary} />
                                                <circle cx="15" cy="15" r="4" fill={t.primary} />
                                            </svg>
                                            <div>
                                                <div style={{ fontSize: 12, fontWeight: 700, color: t.text || "#fff" }}>{t.name}</div>
                                                {isCustom && <div style={{ fontSize: 10, color: t.primary, marginTop: 1 }}>AI Generated</div>}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                        <div style={card({ padding: 28 })}>
                            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 16, color: theme.primary }}>Backgrounds</div>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                                {allBgs.map(b => {
                                    const isCustom = !!customBgs.find(c => c.id === b.id);
                                    return (
                                        <div key={b.id} onClick={() => setBgId(b.id)} style={{ cursor: "pointer", width: 130, height: 80, borderRadius: 12, background: b.style, border: `2px solid ${bgId === b.id ? theme.primary : "transparent"}`, position: "relative", overflow: "hidden", transition: "all 0.15s", boxShadow: bgId === b.id ? `0 0 0 4px ${theme.primary}33` : "none" }}>
                                            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(0,0,0,0.65),transparent)", display: "flex", alignItems: "flex-end", padding: "6px 9px" }}>
                                                <div>
                                                    <div style={{ fontSize: 11, fontWeight: 700, color: "#fff" }}>{b.name}</div>
                                                    {isCustom && <div style={{ fontSize: 9, color: theme.primary }}>AI</div>}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                )}

                {/* AI */}
                {panel === "ai" && (
                    <div style={{ maxWidth: 640 }}>
                        <h2 style={{ fontWeight: 800, fontSize: 22, letterSpacing: -0.5, margin: "0 0 6px" }}>AI Assistant</h2>
                        <p style={{ fontSize: 13, color: mutedColor, marginBottom: 22 }}>Create themes, backgrounds, timers, tasks, quotes, and original music.</p>
                        <div style={card({ overflow: "hidden", display: "flex", flexDirection: "column" })}>
                            <div style={{ padding: "14px 18px", borderBottom: `1px solid ${borderColor}`, display: "flex", flexWrap: "wrap", gap: 6 }}>
                                {["Create a neon pink cyberpunk theme", "Compose a calm lo-fi melody", "Add a misty mountains background", "Set a 50/10 deep work timer"].map(s => (
                                    <button key={s} onClick={() => setAiInput(s)} style={{ fontSize: 12, padding: "5px 12px", borderRadius: 8, border: `1px solid ${borderColor}`, background: "transparent", color: mutedColor, cursor: "pointer" }}>{s}</button>
                                ))}
                            </div>
                            <div ref={aiScrollRef} style={{ minHeight: 340, maxHeight: 420, overflowY: "auto", padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
                                {aiMessages.map((m, i) => (
                                    <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
                                        <div style={{ maxWidth: "78%", padding: "11px 15px", borderRadius: m.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px", background: m.role === "user" ? theme.primary : `${theme.primary}14`, color: m.role === "user" ? (isLight ? "#fff" : "#000") : textColor, fontSize: 13, lineHeight: 1.6 }}>
                                            {m.content}
                                        </div>
                                    </div>
                                ))}
                                {aiLoading && (
                                    <div style={{ display: "flex" }}>
                                        <div style={{ padding: "11px 15px", borderRadius: "16px 16px 16px 4px", background: `${theme.primary}14`, fontSize: 13, color: mutedColor }}>Thinking…</div>
                                    </div>
                                )}
                            </div>
                            <div style={{ padding: "14px 18px", borderTop: `1px solid ${borderColor}`, display: "flex", gap: 10 }}>
                                <input style={{ ...inp, flex: 1 }} placeholder="Ask me to customize your experience…" value={aiInput} onChange={e => setAiInput(e.target.value)} onKeyDown={e => e.key === "Enter" && sendAI()} />
                                <button onClick={sendAI} disabled={aiLoading} style={{ display: "flex", alignItems: "center", gap: 6, padding: "10px 18px", borderRadius: 10, border: "none", cursor: "pointer", background: theme.primary, color: isLight ? "#fff" : "#000", fontWeight: 600, fontSize: 13, flexShrink: 0 }}>
                                    <Icons.Send /> Send
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}