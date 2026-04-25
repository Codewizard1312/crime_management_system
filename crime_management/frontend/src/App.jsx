import { useState, useEffect, useRef, useCallback } from "react";

/*
  MANAV RACHNA POLICE DEPARTMENT
  Crime Management & Complaint Filing System  v4.0
  ─────────────────────────────────────────────────
  Aesthetic Direction: Classified Intelligence Terminal
  Typography: Playfair Display (authority serif) + DM Mono (data precision)
  Palette: Obsidian · Classified Red · Brass Gold · Ice White
  Hallmark: Animated login with particle grid, staggered reveals, live terminal feel
*/

const FONTS =
    "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800&family=DM+Mono:wght@300;400;500&family=Manrope:wght@300;400;500;600;700;800&display=swap";

/* ── Tokens ──────────────────────────────────────── */
const C = {
    bg: "#05070e",
    deep: "#030508",
    panel: "#080c18",
    card: "#0c1020",
    cardB: "#0f1428",
    border: "#141c30",
    borderM: "#1c2640",
    borderH: "#253050",
    red: "#cc1f3a",
    redL: "#e8293f",
    redD: "#8c1226",
    gold: "#c4973c",
    goldL: "#e0b85a",
    goldD: "#8a6820",
    blue: "#1a5eb8",
    blueL: "#2474e0",
    cyan: "#0fa8b8",
    cyanL: "#14c8dc",
    green: "#0e9060",
    greenL: "#12b878",
    amber: "#c07818",
    amberL: "#e09020",
    slate: "#3a4c70",
    slateL: "#5a6c90",
    text: "#d8e0f0",
    textM: "#6a7a9c",
    textD: "#303a50",
    white: "#eef0fa",
    surface: "#090b16",
};

/* ── Officer Credentials ─────────────────────────── */
const OFFICERS_AUTH = [
    { badge: "MRP001", password: "arjun@001", name: "Arjun Verma", rank: "Deputy Superintendent", dept: "Central Division" },
    { badge: "MRP002", password: "priya@002", name: "Priya Nair", rank: "Sub-Inspector", dept: "Central Division" },
    { badge: "MRP003", password: "ayush@003", name: "Ayush Bhushan", rank: "Inspector", dept: "Central Division" },
    { badge: "MRP004", password: "chinmay@004", name: "Chinmay Bansal", rank: "Inspector", dept: "Central Division" },
    { badge: "MRP005", password: "sachin@005", name: "Sachin Kumar", rank: "Head Constable", dept: "Central Division" },
    { badge: "MRP006", password: "somye@006", name: "Somye Taneja", rank: "Constable", dept: "Central Division" },
    { badge: "MRP007", password: "meena@007", name: "Meena Choudhary", rank: "Inspector", dept: "Central Division" },
];

/* ── Rank Config ─────────────────────────────────── */
const RANKS = {
    "Commissioner": { color: C.red, short: "COMM", tier: 7 },
    "Superintendent": { color: C.gold, short: "SUPT", tier: 6 },
    "Deputy Superintendent": { color: C.amberL, short: "DSP", tier: 5 },
    "Inspector": { color: C.blueL, short: "INSP", tier: 4 },
    "Sub-Inspector": { color: C.slateL, short: "SI", tier: 3 },
    "Head Constable": { color: C.textM, short: "HC", tier: 2 },
    "Constable": { color: C.textD, short: "CONS", tier: 1 },
};

/* ── Seed Data ───────────────────────────────────── */
const INIT_OFFICERS = [
    { id: 1, badge: "MRP001", name: "Arjun Verma", rank: "Deputy Superintendent", status: "Active", email: "arjun.verma@mrp.gov.in", phone: "9876543210", since: "2015-08-20", cases: 5 },
    { id: 2, badge: "MRP002", name: "Priya Nair", rank: "Sub-Inspector", status: "Active", email: "priya.nair@mrp.gov.in", phone: "9876543211", since: "2020-03-15", cases: 3 },
    { id: 3, badge: "MRP003", name: "Ayush Bhushan", rank: "Inspector", status: "Active", email: "ayush.bhushan@mrp.gov.in", phone: "9876543214", since: "2019-05-12", cases: 4 },
    { id: 4, badge: "MRP004", name: "Chinmay Bansal", rank: "Inspector", status: "Active", email: "chinmay.bansal@mrp.gov.in", phone: "9876543215", since: "2018-09-01", cases: 2 },
    { id: 5, badge: "MRP005", name: "Sachin Kumar", rank: "Head Constable", status: "Active", email: "sachin.kumar@mrp.gov.in", phone: "9876543216", since: "2021-01-20", cases: 1 },
    { id: 6, badge: "MRP006", name: "Somye Taneja", rank: "Constable", status: "Active", email: "somye.taneja@mrp.gov.in", phone: "9876543217", since: "2022-06-15", cases: 1 },
    { id: 7, badge: "MRP007", name: "Meena Choudhary", rank: "Inspector", status: "Active", email: "meena.choudhary@mrp.gov.in", phone: "9876543213", since: "2019-11-10", cases: 3 },
];

const INIT_CASES = [
    { id: 1, num: "MRP/2024/001", title: "Armed Robbery — PNB Branch, Sector 21", status: "Under Investigation", priority: "Critical", date: "2024-03-15", type: "Robbery", officer: "Arjun Verma", loc: "Sector 21, Faridabad" },
    { id: 2, num: "MRP/2024/002", title: "Cyber Fraud — Student Bank Accounts", status: "Open", priority: "High", date: "2024-03-18", type: "Cybercrime", officer: "Ayush Bhushan", loc: "NIT, Faridabad" },
    { id: 3, num: "MRP/2024/003", title: "Drug Trafficking — Ring Neutralised", status: "Closed", priority: "Critical", date: "2024-02-10", type: "Narcotics", officer: "Chinmay Bansal", loc: "Old Faridabad" },
    { id: 4, num: "MRP/2024/004", title: "Corporate Fraud — Rs. 4 Crore", status: "Open", priority: "High", date: "2024-03-20", type: "Financial Fraud", officer: "Priya Nair", loc: "Sector 15, Faridabad" },
    { id: 5, num: "MRP/2024/005", title: "Homicide — University Campus", status: "Under Investigation", priority: "Critical", date: "2024-03-22", type: "Murder", officer: "Arjun Verma", loc: "MRIU Campus" },
    { id: 6, num: "MRP/2024/006", title: "Vehicle Theft Ring — Twelve Vehicles", status: "Open", priority: "Normal", date: "2024-03-25", type: "Theft", officer: "Sachin Kumar", loc: "Sector 28, Faridabad" },
    { id: 7, num: "MRP/2024/007", title: "Extortion — Commercial District", status: "Open", priority: "High", date: "2024-04-01", type: "Extortion", officer: "Somye Taneja", loc: "Sector 16, Faridabad" },
    { id: 8, num: "MRP/2024/008", title: "Hit and Run — National Highway 48", status: "Under Investigation", priority: "High", date: "2024-04-03", type: "Traffic Offence", officer: "Meena Choudhary", loc: "NH-48, Faridabad" },
];

const INIT_SUSPECTS = [
    { id: 1, name: "Vikram Desai", alias: "The Shadow", threat: "High", arrested: true, arrestDate: "2024-03-17", phone: "9000000001", desc: "6 ft, scar on left cheek, stocky build", history: "Robbery conviction 2019" },
    { id: 2, name: "Rohit Malhotra", alias: "Hacker 99", threat: "Medium", arrested: false, arrestDate: null, phone: "9000000002", desc: "5 ft 8 in, lean build, spectacles", history: "No prior record" },
    { id: 3, name: "Salim Khan", alias: "The Kingpin", threat: "Extreme", arrested: true, arrestDate: "2024-02-15", phone: "9000000003", desc: "5 ft 10 in, tattoo on right arm, bearded", history: "Multiple narcotics offences 2017-2022" },
];

const INIT_EVIDENCE = [
    { id: 1, caseId: 1, type: "Physical", desc: "Cash bag with latent fingerprints", date: "2024-03-15", status: "Analyzed", storage: "Evidence Room A-12", by: "Arjun Verma" },
    { id: 2, caseId: 1, type: "Digital", desc: "CCTV footage from bank ATM camera", date: "2024-03-15", status: "Secured", storage: "Digital Vault Server", by: "Priya Nair" },
    { id: 3, caseId: 2, type: "Digital", desc: "Phishing email logs and transactions", date: "2024-03-19", status: "Analyzed", storage: "Cyber Cell Server", by: "Ayush Bhushan" },
    { id: 4, caseId: 3, type: "Physical", desc: "Seized narcotics — 4.2 kg contraband", date: "2024-02-12", status: "Submitted", "storage": "Evidence Room B-04", by: "Chinmay Bansal" },
];

const INIT_ARRESTS = [
    { id: 1, suspect: "Vikram Desai", caseNum: "MRP/2024/001", date: "2024-03-17", charges: "Robbery IPC 392, Assault IPC 351", bail: "Denied", officer: "Arjun Verma" },
    { id: 2, suspect: "Salim Khan", caseNum: "MRP/2024/003", date: "2024-02-15", charges: "NDPS 20, Conspiracy IPC 120B", bail: "Denied", officer: "Chinmay Bansal" },
];

const INIT_VICTIMS = [
    { id: 1, name: "Rajesh Gupta", caseNum: "MRP/2024/001", injury: "Minor", type: "Individual", phone: "9111111111" },
    { id: 2, name: "State Bank Ltd", caseNum: "MRP/2024/004", injury: "None", type: "Organisation", phone: "N/A" },
];

const INIT_WITNESSES = [
    { id: 1, name: "Anita Sharma", caseNum: "MRP/2024/001", statement: "Saw suspect near ATM at 2 PM", date: "2024-03-16", credibility: 8, anonymous: false },
    { id: 2, name: "ANONYMOUS", caseNum: "MRP/2024/003", statement: "Tip on storage location", date: "2024-02-11", credibility: 6, anonymous: true },
];

const STATUS_C = { "Open": C.amberL, "Under Investigation": C.blueL, "Closed": C.textD, "Cold": C.slate, "Referred": C.slateL };
const PRI_C = { Low: C.greenL, Normal: C.blueL, High: C.amberL, Critical: C.red };
const THREAT_C = { Unknown: C.textD, Low: C.greenL, Medium: C.amberL, High: C.amberL, Extreme: C.red };
const BAIL_C = { Pending: C.amberL, Granted: C.greenL, Denied: C.red, Revoked: C.slateL };
const EVID_SC = { Secured: C.greenL, Analyzed: C.blueL, Submitted: C.amberL, Released: C.textM, Destroyed: C.red };

/* ══════════════════════════════════════════════════════════════
   GLOBAL CSS  — animations, resets, utility
══════════════════════════════════════════════════════════════ */
const CSS = `
@import url('${FONTS}');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
html,body,#root{height:100%;}
body{background:${C.bg};color:${C.text};font-family:'Manrope',sans-serif;-webkit-font-smoothing:antialiased;}
input,select,textarea,button{font-family:'Manrope',sans-serif;}
::-webkit-scrollbar{width:3px;}
::-webkit-scrollbar-track{background:transparent;}
::-webkit-scrollbar-thumb{background:${C.border};border-radius:2px;}

/* ── Core keyframes ── */
@keyframes fadeUp{from{opacity:0;transform:translateY(24px);}to{opacity:1;transform:translateY(0);}}
@keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
@keyframes slideRight{from{opacity:0;transform:translateX(-20px);}to{opacity:1;transform:translateX(0);}}
@keyframes scaleUp{from{opacity:0;transform:scale(.94);}to{opacity:1;transform:scale(1);}}
@keyframes zoomFade{from{opacity:0;transform:scale(1.04);}to{opacity:1;transform:scale(1);}}

/* ── Login specific ── */
@keyframes loginPanelIn{from{opacity:0;transform:translateX(-40px);}to{opacity:1;transform:translateX(0);}}
@keyframes loginFormIn{from{opacity:0;transform:translateY(30px) scale(.97);}to{opacity:1;transform:translateY(0) scale(1);}}
@keyframes gridFloat{0%,100%{transform:translateY(0);}50%{transform:translateY(-8px);}}
@keyframes scanBar{0%{top:-4px;opacity:.6;}100%{top:100%;opacity:0;}}
@keyframes logoReveal{
  0%{clip-path:inset(0 100% 0 0);}
  100%{clip-path:inset(0 0% 0 0);}
}
@keyframes borderDraw{
  0%{stroke-dashoffset:400;}
  100%{stroke-dashoffset:0;}
}
@keyframes glow{0%,100%{box-shadow:0 0 12px ${C.red}40;}50%{box-shadow:0 0 24px ${C.red}70;}}
@keyframes shimmerLine{0%{transform:translateX(-100%);}100%{transform:translateX(300%);}}
@keyframes pulseDot{0%,100%{opacity:1;transform:scale(1);}50%{opacity:.5;transform:scale(.85);}}
@keyframes countUp{from{opacity:0;transform:translateY(8px);}to{opacity:1;transform:translateY(0);}}
@keyframes barFill{from{width:0;}to{width:var(--pct,0%);}}
@keyframes rowIn{from{opacity:0;transform:translateY(8px);}to{opacity:1;transform:translateY(0);}}
@keyframes popIn{from{opacity:0;transform:scale(.92);}to{opacity:1;transform:scale(1);}}
@keyframes atLargePulse{0%,100%{border-color:${C.red}60;}50%{border-color:${C.red}20;}}
@keyframes toastIn{from{opacity:0;transform:translateY(-16px);}to{opacity:1;transform:translateY(0);}}

/* ── Utility ── */
.fu{animation:fadeUp .4s cubic-bezier(.22,1,.36,1) both;}
.fu1{animation:fadeUp .4s .07s cubic-bezier(.22,1,.36,1) both;}
.fu2{animation:fadeUp .4s .14s cubic-bezier(.22,1,.36,1) both;}
.fu3{animation:fadeUp .4s .21s cubic-bezier(.22,1,.36,1) both;}
.fu4{animation:fadeUp .4s .28s cubic-bezier(.22,1,.36,1) both;}
.fu5{animation:fadeUp .4s .35s cubic-bezier(.22,1,.36,1) both;}
.fu6{animation:fadeUp .4s .42s cubic-bezier(.22,1,.36,1) both;}
.fi{animation:fadeIn .4s ease both;}
.sr{animation:slideRight .4s cubic-bezier(.22,1,.36,1) both;}
.sc{animation:scaleUp .35s cubic-bezier(.22,1,.36,1) both;}

.card-h{transition:transform .22s ease,border-color .22s ease,box-shadow .22s ease;}
.card-h:hover{transform:translateY(-3px);box-shadow:0 14px 44px rgba(0,0,0,.55)!important;border-color:${C.borderM}!important;}

.btn-h{transition:all .18s ease;}
.btn-h:hover{filter:brightness(1.1);transform:translateY(-1px);}
.btn-h:active{transform:translateY(0);filter:brightness(.95);}

.nav-li{transition:all .2s ease;}
.nav-li:hover{background:rgba(196,151,60,.07)!important;color:${C.goldL}!important;border-left-color:${C.goldD}!important;}

.fi-f{transition:border-color .2s,box-shadow .2s,background .2s;}
.fi-f:focus{border-color:${C.gold}!important;box-shadow:0 0 0 3px rgba(196,151,60,.14)!important;outline:none;background:${C.cardB}!important;}

.row-h:hover{background:rgba(26,94,184,.05)!important;}
.at-large{animation:atLargePulse 2.5s ease-in-out infinite;}
`;

/* ══════════════════════════════════════════════════════════════
   ANIMATED NUMBER
══════════════════════════════════════════════════════════════ */
function AnimNum({ val, dur = 900 }) {
    const [n, setN] = useState(0);
    useEffect(() => {
        let s = 0, step = val / (dur / 16);
        const t = setInterval(() => { s += step; if (s >= val) { setN(val); clearInterval(t); } else setN(Math.floor(s)); }, 16);
        return () => clearInterval(t);
    }, [val]);
    return <>{n}</>;
}

/* ── Particle canvas for login ───────────────────── */
function ParticleCanvas() {
    const ref = useRef(null);
    useEffect(() => {
        const c = ref.current; if (!c) return;
        const ctx = c.getContext("2d");
        const resize = () => { c.width = c.offsetWidth; c.height = c.offsetHeight; };
        resize(); window.addEventListener("resize", resize);
        const pts = Array.from({ length: 70 }, () => ({
            x: Math.random() * c.width, y: Math.random() * c.height,
            vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25,
            r: Math.random() * 1.2 + .3, a: Math.random() * .4 + .05,
            col: Math.random() > .6 ? [196, 151, 60] : [204, 31, 58],
        }));
        let raf;
        const draw = () => {
            ctx.clearRect(0, 0, c.width, c.height);
            pts.forEach(p => {
                p.x += p.vx; p.y += p.vy;
                if (p.x < 0) p.x = c.width; if (p.x > c.width) p.x = 0;
                if (p.y < 0) p.y = c.height; if (p.y > c.height) p.y = 0;
                ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${p.col},${p.a})`; ctx.fill();
            });
            for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
                const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, d = Math.sqrt(dx * dx + dy * dy);
                if (d < 100) {
                    ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y);
                    ctx.strokeStyle = `rgba(26,94,184,${.1 * (1 - d / 100)})`; ctx.lineWidth = .4; ctx.stroke();
                }
            }
            raf = requestAnimationFrame(draw);
        };
        draw(); return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
    }, []);
    return <canvas ref={ref} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} />;
}

/* ══════════════════════════════════════════════════════════════
   LOGIN PAGE  — cinematic two-panel
══════════════════════════════════════════════════════════════ */
function LoginPage({ onLogin }) {
    const [badge, setBadge] = useState("");
    const [pass, setPass] = useState("");
    const [showP, setShowP] = useState(false);
    const [err, setErr] = useState("");
    const [loading, setLoading] = useState(false);
    const [phase, setPhase] = useState(0); // 0=idle,1=checking,2=ok,3=fail

    /* scan-line animation for the left panel */
    const [scanY, setScanY] = useState(-4);
    useEffect(() => {
        const id = setInterval(() => setScanY(y => y >= 100 ? -4 : y + .3), 30);
        return () => clearInterval(id);
    }, []);

    const attempt = () => {
        setErr(""); if (!badge || !pass) { setErr("Both fields are required."); return; }
        setLoading(true); setPhase(1);
        setTimeout(() => {
            const found = OFFICERS_AUTH.find(o => o.badge === badge.toUpperCase() && o.password === pass);
            if (found) { setPhase(2); setTimeout(() => onLogin(found), 700); }
            else { setPhase(3); setErr("Invalid credentials. Access denied."); setLoading(false); setTimeout(() => setPhase(0), 1800); }
        }, 900);
    };

    const borderCol = phase === 2 ? C.greenL : phase === 3 ? C.red : C.gold;

    return (
        <div style={{ minHeight: "100vh", display: "flex", background: C.bg, overflow: "hidden", position: "relative" }}>
            <style>{`
        @keyframes scanLine{0%{top:-4px;}100%{top:100%;}}
        @keyframes shimmer{0%{transform:translateX(-200%);}100%{transform:translateX(200%);}}
        @keyframes hexFloat{0%,100%{transform:translateY(0) rotate(0deg);}50%{transform:translateY(-12px) rotate(3deg);}}
        @keyframes ringPulse{0%,100%{transform:scale(1);opacity:.3;}50%{transform:scale(1.08);opacity:.12;}}
        @keyframes formSlide{from{opacity:0;transform:translateY(28px);}to{opacity:1;transform:translateY(0);}}
        @keyframes panelSlide{from{opacity:0;transform:translateX(-32px);}to{opacity:1;transform:translateX(0);}}
        @keyframes sealSpin{from{transform:rotate(0);}to{transform:rotate(360deg);}}
        @keyframes typeIn{from{width:0;opacity:0;}to{width:100%;opacity:1;}}
        @keyframes badgeGlow{0%,100%{box-shadow:0 0 0 0 rgba(196,151,60,.4);}50%{box-shadow:0 0 0 10px rgba(196,151,60,0);}}
      `}</style>

            {/* Subtle grid background */}
            <div style={{
                position: "absolute", inset: 0, opacity: .025,
                backgroundImage: `linear-gradient(${C.borderM} 1px,transparent 1px),linear-gradient(90deg,${C.borderM} 1px,transparent 1px)`,
                backgroundSize: "48px 48px", pointerEvents: "none"
            }} />

            {/* LEFT  — Institutional Branding */}
            <div style={{
                width: "48%", position: "relative", overflow: "hidden",
                background: `linear-gradient(155deg,${C.panel} 0%,${C.deep} 60%,#0a0c18 100%)`,
                borderRight: `1px solid ${C.border}`, display: "flex", flexDirection: "column",
                justifyContent: "space-between", padding: "52px 56px",
                animation: "panelSlide .7s cubic-bezier(.22,1,.36,1) both"
            }}>

                <ParticleCanvas />

                {/* Scan line */}
                <div style={{
                    position: "absolute", left: 0, right: 0, height: 2, pointerEvents: "none", zIndex: 2,
                    background: `linear-gradient(90deg,transparent,${C.gold}50,transparent)`,
                    top: `${scanY}%`, opacity: .5
                }} />

                {/* Diagonal decorative stripe */}
                <div style={{
                    position: "absolute", right: -40, top: -40, width: 180, height: 180,
                    background: `linear-gradient(135deg,${C.red}15,transparent)`,
                    transform: "rotate(45deg)", borderRadius: 8, pointerEvents: "none"
                }} />

                {/* Header */}
                <div style={{ position: "relative", zIndex: 1 }}>
                    {/* Seal */}
                    <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 48 }}>
                        <div style={{ position: "relative", width: 64, height: 64, flexShrink: 0 }}>
                            <div style={{
                                position: "absolute", inset: 0, border: `2px solid ${C.gold}30`, borderRadius: "50%",
                                animation: "ringPulse 3s ease-in-out infinite"
                            }} />
                            <div style={{
                                width: 64, height: 64, border: `1.5px solid ${C.gold}60`, borderRadius: "50%",
                                display: "flex", alignItems: "center", justifyContent: "center",
                                background: `radial-gradient(circle,${C.gold}12,transparent 70%)`,
                                animation: "badgeGlow 3s ease-in-out infinite"
                            }}>
                                <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                                    <circle cx="18" cy="18" r="14" stroke={C.gold} strokeWidth="1.5" strokeDasharray="3 2" />
                                    <polygon points="18,6 22,14 30,15 24,21 26,29 18,25 10,29 12,21 6,15 14,14"
                                        fill="none" stroke={C.goldL} strokeWidth="1.2" />
                                    <circle cx="18" cy="18" r="3" fill={C.gold} />
                                </svg>
                            </div>
                        </div>
                        <div style={{ animation: "panelSlide .8s .15s cubic-bezier(.22,1,.36,1) both" }}>
                            <div style={{
                                fontFamily: "'DM Mono',monospace", fontSize: 9, color: C.gold,
                                letterSpacing: 3, textTransform: "uppercase", marginBottom: 6
                            }}>
                                Government of Haryana
                            </div>
                            <div style={{
                                fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 700,
                                color: C.white, lineHeight: 1.15
                            }}>
                                Manav Rachna<br />Police Department
                            </div>
                        </div>
                    </div>

                    {/* Red accent bar */}
                    <div style={{
                        height: 2, width: 56, background: `linear-gradient(90deg,${C.red},${C.redD})`,
                        borderRadius: 1, marginBottom: 32, animation: "panelSlide .9s .25s ease both"
                    }} />

                    <h1 style={{
                        fontFamily: "'Playfair Display',serif", fontSize: 42, fontWeight: 800,
                        color: C.white, lineHeight: 1.15, marginBottom: 20, letterSpacing: -.5,
                        animation: "panelSlide .9s .3s cubic-bezier(.22,1,.36,1) both"
                    }}>
                        Crime Management<br />
                        <span style={{ color: C.goldL }}>&</span> Complaint<br />System
                    </h1>

                    <p style={{
                        color: C.textM, fontSize: 12, lineHeight: 1.9, maxWidth: 340,
                        fontFamily: "'DM Mono',monospace",
                        animation: "panelSlide 1s .4s cubic-bezier(.22,1,.36,1) both"
                    }}>
                        Restricted terminal. Authorised officers only.<br />
                        All sessions are logged and audited under the<br />
                        Information Technology Act, 2000.
                    </p>
                </div>

                {/* Bottom info strip */}
                <div style={{
                    position: "relative", zIndex: 1,
                    animation: "panelSlide 1s .5s cubic-bezier(.22,1,.36,1) both"
                }}>
                    <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 24 }}>
                        {[
                            ["SYSTEM", "CMS v4.0 — RESTRICTED"],
                            ["JURISDICTION", "Faridabad District, Haryana"],
                            ["CLASSIFICATION", "CONFIDENTIAL"],
                            ["LAST UPDATED", "April 2026"],
                        ].map(([k, v], i) => (
                            <div key={k} style={{
                                display: "flex", justifyContent: "space-between",
                                padding: "7px 0", borderBottom: `1px solid ${C.border}20`
                            }}>
                                <span style={{
                                    color: C.textD, fontSize: 9, fontFamily: "'DM Mono',monospace",
                                    letterSpacing: 1.5
                                }}>{k}</span>
                                <span style={{
                                    color: k === "CLASSIFICATION" ? C.red : C.textM, fontSize: 9,
                                    fontFamily: "'DM Mono',monospace",
                                    fontWeight: k === "CLASSIFICATION" ? 500 : 400
                                }}>{v}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* RIGHT — Auth Form */}
            <div style={{
                flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
                padding: 40, background: C.bg, position: "relative"
            }}>

                {/* Radial glow */}
                <div style={{
                    position: "absolute", width: 400, height: 400, borderRadius: "50%",
                    background: `radial-gradient(circle,${C.red}08,transparent 70%)`,
                    top: "50%", left: "50%", transform: "translate(-50%,-50%)", pointerEvents: "none"
                }} />

                <div style={{
                    width: "100%", maxWidth: 420, animation: "formSlide .6s .3s cubic-bezier(.22,1,.36,1) both",
                    position: "relative"
                }}>

                    <div style={{ marginBottom: 36 }}>
                        <div style={{
                            fontFamily: "'DM Mono',monospace", fontSize: 9, letterSpacing: 2.5,
                            textTransform: "uppercase", color: C.textD, marginBottom: 12, display: "flex",
                            alignItems: "center", gap: 8
                        }}>
                            <div style={{
                                width: 6, height: 6, borderRadius: "50%", background: phase === 2 ? C.greenL : C.red,
                                animation: "pulseDot 1.5s ease-in-out infinite"
                            }} />
                            Officer Authentication Portal
                        </div>
                        <h2 style={{
                            fontFamily: "'Playfair Display',serif", fontSize: 34, fontWeight: 700,
                            color: C.white, margin: 0, letterSpacing: -.4
                        }}>Secure Login</h2>
                        <p style={{
                            color: C.textM, fontSize: 11, marginTop: 8, fontFamily: "'DM Mono',monospace",
                            letterSpacing: .3
                        }}>Enter your department badge and password</p>
                    </div>

                    {/* Form card */}
                    <div style={{
                        background: C.card,
                        border: `1.5px solid ${borderCol}40`,
                        borderTop: `2px solid ${borderCol}`,
                        borderRadius: 8, padding: 28,
                        transition: "border-color .4s ease",
                        boxShadow: `0 24px 60px rgba(0,0,0,.6),0 0 0 1px ${C.border}`
                    }}>

                        {/* Shimmer on success */}
                        {phase === 2 && <div style={{ position: "absolute", inset: 0, borderRadius: 8, overflow: "hidden", pointerEvents: "none" }}>
                            <div style={{
                                position: "absolute", top: 0, bottom: 0, width: "60%",
                                background: `linear-gradient(90deg,transparent,${C.greenL}08,transparent)`,
                                animation: "shimmer .8s ease both"
                            }} />
                        </div>}

                        {/* Badge input */}
                        <div style={{ marginBottom: 16 }}>
                            <label style={{
                                display: "block", fontFamily: "'DM Mono',monospace", fontSize: 9,
                                color: C.textD, letterSpacing: 1.8, textTransform: "uppercase", marginBottom: 8
                            }}>
                                Badge Number *
                            </label>
                            <div style={{ position: "relative" }}>
                                <input className="fi-f" type="text" value={badge}
                                    onChange={e => setBadge(e.target.value)}
                                    onKeyDown={e => e.key === "Enter" && attempt()}
                                    placeholder="e.g. MRP001"
                                    disabled={loading}
                                    style={{
                                        width: "100%", background: C.surface, border: `1px solid ${C.border}`,
                                        borderRadius: 5, padding: "11px 14px 11px 40px", color: C.white, fontSize: 14,
                                        fontFamily: "'DM Mono',monospace", letterSpacing: 2, textTransform: "uppercase"
                                    }} />
                                <div style={{
                                    position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)",
                                    width: 16, height: 16, border: `1.5px solid ${C.textD}`, borderRadius: "50%",
                                    display: "flex", alignItems: "center", justifyContent: "center"
                                }}>
                                    <div style={{ width: 4, height: 4, background: C.textD, borderRadius: "50%" }} />
                                </div>
                            </div>
                        </div>

                        {/* Password input */}
                        <div style={{ marginBottom: 22, position: "relative" }}>
                            <label style={{
                                display: "block", fontFamily: "'DM Mono',monospace", fontSize: 9,
                                color: C.textD, letterSpacing: 1.8, textTransform: "uppercase", marginBottom: 8
                            }}>
                                Password *
                            </label>
                            <input className="fi-f" type={showP ? "text" : "password"} value={pass}
                                onChange={e => setPass(e.target.value)}
                                onKeyDown={e => e.key === "Enter" && attempt()}
                                placeholder="Department password"
                                disabled={loading}
                                style={{
                                    width: "100%", background: C.surface, border: `1px solid ${C.border}`,
                                    borderRadius: 5, padding: "11px 46px 11px 14px", color: C.white, fontSize: 13
                                }} />
                            <button onClick={() => setShowP(s => !s)} tabIndex={-1}
                                style={{
                                    position: "absolute", right: 12, bottom: 11, background: "none", border: "none",
                                    color: C.textD, cursor: "pointer", fontFamily: "'DM Mono',monospace", fontSize: 9,
                                    letterSpacing: 1, textTransform: "uppercase", padding: "2px 4px",
                                    transition: "color .2s"
                                }}
                                onMouseEnter={e => e.target.style.color = C.goldL}
                                onMouseLeave={e => e.target.style.color = C.textD}>
                                {showP ? "HIDE" : "SHOW"}
                            </button>
                        </div>

                        {/* Error */}
                        {err && (
                            <div className="sc" style={{
                                background: `${C.red}10`, border: `1px solid ${C.red}40`,
                                borderRadius: 4, padding: "10px 14px", marginBottom: 18
                            }}>
                                <span style={{ color: C.redL, fontSize: 11, fontFamily: "'DM Mono',monospace" }}>{err}</span>
                            </div>
                        )}

                        {/* Submit */}
                        <button className="btn-h" onClick={attempt} disabled={loading}
                            style={{
                                width: "100%", background: phase === 2
                                    ? `linear-gradient(135deg,${C.green},${C.greenL})`
                                    : `linear-gradient(135deg,${C.red},${C.redD})`,
                                color: "#fff", border: "none", borderRadius: 5, padding: "13px",
                                fontSize: 12, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer",
                                letterSpacing: 1.5, textTransform: "uppercase", fontFamily: "'DM Mono',monospace",
                                boxShadow: `0 6px 24px ${C.red}35`, transition: "all .3s ease",
                                animation: phase === 2 ? "glow .6s ease" : phase === 1 ? "glow 1s ease-in-out infinite" : "none"
                            }}>
                            {phase === 1 ? "AUTHENTICATING..." : phase === 2 ? "ACCESS GRANTED" : "AUTHENTICATE"}
                        </button>
                    </div>

                    {/* Credentials hint */}
                    <div style={{
                        marginTop: 18, padding: 14, background: `${C.gold}07`,
                        border: `1px solid ${C.gold}18`, borderRadius: 5
                    }}>
                        <div style={{
                            fontFamily: "'DM Mono',monospace", fontSize: 9, color: C.textD,
                            letterSpacing: 1, marginBottom: 6, textTransform: "uppercase"
                        }}>Demo Credentials</div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4 }}>
                            {[["MRP003", "ayush@003"], ["MRP004", "chinmay@004"], ["MRP005", "sachin@005"], ["MRP006", "somye@006"]].map(([b, p]) => (
                                <div key={b} style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, color: C.textM }}>
                                    <span style={{ color: C.gold }}>{b}</span> / {p}
                                </div>
                            ))}
                        </div>
                    </div>

                    <p style={{
                        color: C.textD, fontSize: 9, textAlign: "center", marginTop: 18,
                        fontFamily: "'DM Mono',monospace", letterSpacing: .5, lineHeight: 1.8
                    }}>
                        Unauthorised access is a cognisable offence under IT Act 2000.<br />
                        Sessions are monitored. Misuse will be prosecuted.
                    </p>
                </div>
            </div>
        </div>
    );
}

/* ══════════════════════════════════════════════════════════════
   SHARED UI PRIMITIVES
══════════════════════════════════════════════════════════════ */
function Badge({ label, color = C.textD }) {
    return (
        <span style={{
            background: `${color}14`, color, border: `1px solid ${color}30`,
            padding: "2px 9px", borderRadius: 3, fontSize: 10, fontWeight: 500,
            letterSpacing: .6, fontFamily: "'DM Mono',monospace",
            textTransform: "uppercase", whiteSpace: "nowrap", display: "inline-block"
        }}>
            {label}
        </span>
    );
}

function StatusPill({ label, color }) {
    return (
        <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
            <span style={{
                width: 5, height: 5, borderRadius: "50%", background: color,
                boxShadow: `0 0 5px ${color}80`, animation: "pulseDot 2s ease-in-out infinite"
            }} />
            <span style={{
                color, fontSize: 10, fontWeight: 600, letterSpacing: .5,
                fontFamily: "'DM Mono',monospace", textTransform: "uppercase"
            }}>{label}</span>
        </span>
    );
}

function SectionHead({ title, sub, cta }) {
    return (
        <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "flex-end",
            marginBottom: 24, paddingBottom: 16, borderBottom: `1px solid ${C.border}`
        }}>
            <div>
                <h2 style={{
                    fontFamily: "'Playfair Display',serif", fontSize: 26, fontWeight: 700,
                    color: C.white, letterSpacing: -.2, margin: 0
                }}>{title}</h2>
                {sub && <p style={{
                    color: C.textM, fontSize: 10, marginTop: 5,
                    fontFamily: "'DM Mono',monospace", letterSpacing: .3
                }}>{sub}</p>}
            </div>
            {cta}
        </div>
    );
}

function Lbl({ children, required }) {
    return (
        <label style={{
            display: "block", color: C.textD, fontSize: 9, fontWeight: 500,
            letterSpacing: 1.6, textTransform: "uppercase", fontFamily: "'DM Mono',monospace", marginBottom: 6
        }}>
            {children}{required && <span style={{ color: C.red, marginLeft: 3 }}>*</span>}
        </label>
    );
}

const fieldStyle = {
    width: "100%", background: C.surface, border: `1px solid ${C.border}`,
    borderRadius: 5, padding: "10px 13px", color: C.text, fontSize: 13,
};

function Inp({ label, value, onChange, type = "text", placeholder = "", required }) {
    return (
        <div style={{ marginBottom: 14 }}>
            <Lbl required={required}>{label}</Lbl>
            <input className="fi-f" type={type} value={value}
                onChange={e => onChange(e.target.value)} placeholder={placeholder}
                style={fieldStyle} />
        </div>
    );
}

function Sel({ label, value, onChange, opts, required }) {
    return (
        <div style={{ marginBottom: 14 }}>
            <Lbl required={required}>{label}</Lbl>
            <select className="fi-f" value={value} onChange={e => onChange(e.target.value)}
                style={{ ...fieldStyle, cursor: "pointer" }}>
                {opts.map(o => typeof o === "string"
                    ? <option key={o} value={o}>{o}</option>
                    : <option key={o.v} value={o.v}>{o.l}</option>)}
            </select>
        </div>
    );
}

function Txta({ label, value, onChange, placeholder = "", rows = 3 }) {
    return (
        <div style={{ marginBottom: 14 }}>
            <Lbl>{label}</Lbl>
            <textarea className="fi-f" value={value} onChange={e => onChange(e.target.value)}
                placeholder={placeholder} rows={rows}
                style={{ ...fieldStyle, resize: "vertical", lineHeight: 1.6 }} />
        </div>
    );
}

function Btn({ children, onClick, variant = "primary", size = "md", full, type = "button" }) {
    const V = {
        primary: { background: `linear-gradient(135deg,${C.red},${C.redD})`, color: "#fff", border: "none", boxShadow: `0 4px 16px ${C.red}30` },
        navy: { background: `linear-gradient(135deg,${C.panel},${C.deep})`, color: C.text, border: `1px solid ${C.borderM}` },
        ghost: { background: "transparent", color: C.textM, border: `1px solid ${C.border}` },
        danger: { background: `${C.red}12`, color: C.redL, border: `1px solid ${C.red}28` },
        success: { background: `${C.green}14`, color: C.greenL, border: `1px solid ${C.green}35` },
        gold: { background: `${C.gold}14`, color: C.goldL, border: `1px solid ${C.gold}35` },
    };
    const S = { sm: { padding: "5px 14px", fontSize: 10 }, md: { padding: "9px 20px", fontSize: 12 }, lg: { padding: "12px 28px", fontSize: 13 } };
    return (
        <button className="btn-h" type={type} onClick={onClick}
            style={{
                ...V[variant], ...S[size], borderRadius: 5, fontWeight: 600, cursor: "pointer",
                letterSpacing: .5, textTransform: "uppercase", fontFamily: "'DM Mono',monospace",
                width: full ? "100%" : "auto", transition: "all .18s ease"
            }}>
            {children}
        </button>
    );
}

function Modal({ title, sub, onClose, children, w = 580 }) {
    return (
        <div style={{
            position: "fixed", inset: 0, background: "rgba(3,5,8,.9)",
            backdropFilter: "blur(6px)", zIndex: 2000, display: "flex",
            alignItems: "center", justifyContent: "center", padding: 20,
            animation: "fadeIn .25s ease both"
        }}>
            <div className="sc" style={{
                background: C.card, border: `1px solid ${C.borderM}`,
                borderTop: `2px solid ${C.red}`, borderRadius: 8, padding: 32,
                width: "100%", maxWidth: w, maxHeight: "90vh", overflowY: "auto",
                boxShadow: "0 40px 100px rgba(0,0,0,.75)"
            }}>
                <div style={{
                    display: "flex", justifyContent: "space-between", alignItems: "flex-start",
                    marginBottom: 24, paddingBottom: 18, borderBottom: `1px solid ${C.border}`
                }}>
                    <div>
                        <h3 style={{
                            fontFamily: "'Playfair Display',serif", color: C.white, margin: 0,
                            fontSize: 20, fontWeight: 700
                        }}>{title}</h3>
                        {sub && <p style={{
                            color: C.textD, fontSize: 9, marginTop: 4,
                            fontFamily: "'DM Mono',monospace", letterSpacing: .5
                        }}>{sub}</p>}
                    </div>
                    <button onClick={onClose}
                        style={{
                            background: "none", border: `1px solid ${C.border}`, color: C.textM,
                            width: 30, height: 30, borderRadius: 4, cursor: "pointer", fontSize: 14,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            transition: "all .2s", flexShrink: 0, marginLeft: 16, lineHeight: 1
                        }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor = C.red; e.currentTarget.style.color = C.redL; }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.color = C.textM; }}>
                        ×
                    </button>
                </div>
                {children}
            </div>
        </div>
    );
}

function DataTable({ cols, rows, renderRow, empty = "No records found." }) {
    return (
        <div style={{ overflowX: "auto" }}>
            {!rows.length
                ? <div style={{
                    padding: "52px", textAlign: "center", color: C.textD, fontSize: 11,
                    fontFamily: "'DM Mono',monospace", letterSpacing: .5, borderTop: `1px solid ${C.border}`
                }}>
                    {empty}
                </div>
                : <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                        <tr style={{ background: `${C.surface}80` }}>
                            {cols.map(c => (
                                <th key={c} style={{
                                    padding: "10px 16px", color: C.textD, fontSize: 9, fontWeight: 500,
                                    letterSpacing: 1.5, textTransform: "uppercase", textAlign: "left",
                                    borderBottom: `1px solid ${C.border}`, fontFamily: "'DM Mono',monospace",
                                    whiteSpace: "nowrap"
                                }}>{c}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row, i) => (
                            <tr key={i} className="row-h"
                                style={{
                                    borderBottom: `1px solid ${C.border}15`,
                                    animation: `rowIn .3s ${i * .04}s both`, transition: "background .14s"
                                }}>
                                {renderRow(row)}
                            </tr>
                        ))}
                    </tbody>
                </table>
            }
        </div>
    );
}

const Td = ({ children, mono }) => (
    <td style={{
        padding: "12px 16px", color: C.text, fontSize: 12, verticalAlign: "middle",
        fontFamily: mono ? "'DM Mono',monospace" : undefined
    }}>
        {children}
    </td>
);

function ProgressBar({ pct, color }) {
    const [w, setW] = useState(0);
    useEffect(() => { const t = setTimeout(() => setW(pct), 80); return () => clearTimeout(t); }, [pct]);
    return (
        <div style={{ background: C.surface, borderRadius: 2, height: 4, overflow: "hidden" }}>
            <div style={{
                background: color, height: "100%", borderRadius: 2,
                width: `${w}%`, transition: "width 1.1s cubic-bezier(.22,1,.36,1)",
                boxShadow: `0 0 7px ${color}50`
            }} />
        </div>
    );
}

function LiveClock() {
    const [t, setT] = useState(new Date());
    useEffect(() => { const id = setInterval(() => setT(new Date()), 1000); return () => clearInterval(id); }, []);
    return (
        <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 13, color: C.gold, letterSpacing: 2 }}>
            {t.toLocaleTimeString("en-IN", { hour12: false })}
        </span>
    );
}

/* ══════════════════════════════════════════════════════════════
   COMPLAINT FORM  (4-step)
══════════════════════════════════════════════════════════════ */
function ComplaintForm({ officer, onClose, onSubmit }) {
    const [step, setStep] = useState(1);
    const blank = {
        cName: "", cPhone: "", cAddr: "",
        iDate: "", iTime: "", iLoc: "", crime: "Theft", desc: "",
        injury: "None", damage: "No",
        sKnown: "No", sDetails: "", witnesses: "",
    };
    const [f, setF] = useState(blank);
    const U = (k, v) => setF(x => ({ ...x, [k]: v }));

    const genNum = () => `MRP/${new Date().getFullYear()}/${String(Math.floor(Math.random() * 900) + 100)}`;

    const steps = ["Complainant", "Incident", "Suspect & Witness", "Review"];
    const done = () => {
        const num = genNum();
        onSubmit({ ...f, num, filedBy: officer.name, badge: officer.badge });
        onClose();
    };

    return (
        <Modal title="File Complaint" sub={`Filed by: ${officer.name}  |  Badge: ${officer.badge}`} onClose={onClose} w={640}>
            {/* Step tabs */}
            <div style={{
                display: "flex", gap: 0, marginBottom: 26, background: C.surface,
                borderRadius: 5, overflow: "hidden", border: `1px solid ${C.border}`
            }}>
                {steps.map((s, i) => (
                    <div key={i} onClick={() => i + 1 <= step && setStep(i + 1)}
                        style={{
                            flex: 1, padding: "10px 6px", textAlign: "center", cursor: i + 1 <= step ? "pointer" : "default",
                            background: step === i + 1 ? `linear-gradient(135deg,${C.red},${C.redD})` : "transparent",
                            color: step === i + 1 ? "#fff" : i + 1 < step ? C.gold : C.textD,
                            fontSize: 8, fontWeight: 600, letterSpacing: 1, fontFamily: "'DM Mono',monospace",
                            textTransform: "uppercase", borderRight: i < 3 ? `1px solid ${C.border}` : "none",
                            transition: "all .2s"
                        }}>
                        <div style={{ marginBottom: 2, opacity: .7 }}>{String(i + 1).padStart(2, "0")}</div>
                        {s}
                    </div>
                ))}
            </div>

            {step === 1 && (
                <div className="fu">
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                        <Inp label="Full Name" required value={f.cName} onChange={v => U("cName", v)} placeholder="Complainant's full name" />
                        <Inp label="Contact Number" required value={f.cPhone} onChange={v => U("cPhone", v)} placeholder="10-digit mobile" />
                    </div>
                    <Txta label="Residential Address" value={f.cAddr} onChange={v => U("cAddr", v)} placeholder="Full address with PIN code" rows={3} />
                    <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                        <Btn onClick={() => setStep(2)}>Next</Btn>
                        <Btn variant="ghost" onClick={onClose}>Cancel</Btn>
                    </div>
                </div>
            )}

            {step === 2 && (
                <div className="fu">
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                        <Inp label="Incident Date" type="date" required value={f.iDate} onChange={v => U("iDate", v)} />
                        <Inp label="Approximate Time" type="time" value={f.iTime} onChange={v => U("iTime", v)} />
                    </div>
                    <Inp label="Incident Location" required value={f.iLoc} onChange={v => U("iLoc", v)} placeholder="Area, street, landmark" />
                    <Sel label="Nature of Offence" required value={f.crime} onChange={v => U("crime", v)}
                        opts={["Theft", "Robbery", "Assault", "Cybercrime", "Fraud", "Narcotics", "Murder", "Kidnapping", "Sexual Offence", "Extortion", "Property Dispute", "Traffic Offence", "Other"]} />
                    <Txta label="Incident Description" value={f.desc} onChange={v => U("desc", v)}
                        placeholder="Describe events chronologically. Include what happened, who was involved, what was lost or damaged, and any other relevant details..." rows={5} />
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                        <Sel label="Injury Sustained" value={f.injury} onChange={v => U("injury", v)}
                            opts={["None", "Minor", "Moderate", "Serious", "Critical"]} />
                        <Sel label="Property Damage" value={f.damage} onChange={v => U("damage", v)}
                            opts={["No", "Minor", "Significant", "Total Loss"]} />
                    </div>
                    <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                        <Btn onClick={() => setStep(3)}>Next</Btn>
                        <Btn variant="ghost" onClick={() => setStep(1)}>Back</Btn>
                    </div>
                </div>
            )}

            {step === 3 && (
                <div className="fu">
                    <Sel label="Suspect Identity Known?" value={f.sKnown} onChange={v => U("sKnown", v)}
                        opts={["No", "Yes — Name known", "Yes — Seen but not identified", "Partial description available"]} />
                    {f.sKnown !== "No" && (
                        <Txta label="Suspect Details" value={f.sDetails} onChange={v => U("sDetails", v)}
                            placeholder="Name, physical description, last seen location, vehicle, etc." rows={3} />
                    )}
                    <Txta label="Witness Information (if any)" value={f.witnesses} onChange={v => U("witnesses", v)}
                        placeholder="Witness name, contact number, relationship to incident..." rows={3} />
                    <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                        <Btn onClick={() => setStep(4)}>Review</Btn>
                        <Btn variant="ghost" onClick={() => setStep(2)}>Back</Btn>
                    </div>
                </div>
            )}

            {step === 4 && (
                <div className="fu">
                    <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 5, padding: 20, marginBottom: 18 }}>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                            {[["Complainant", f.cName], ["Contact", f.cPhone], ["Date", f.iDate], ["Type", f.crime],
                            ["Location", f.iLoc], ["Injury", f.injury]].map(([k, v]) => (
                                <div key={k}>
                                    <div style={{
                                        color: C.textD, fontSize: 8, fontFamily: "'DM Mono',monospace",
                                        letterSpacing: 1.2, marginBottom: 3, textTransform: "uppercase"
                                    }}>{k}</div>
                                    <div style={{ color: C.text, fontSize: 12 }}>{v || "—"}</div>
                                </div>
                            ))}
                        </div>
                        <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 14 }}>
                            <div style={{
                                color: C.textD, fontSize: 8, fontFamily: "'DM Mono',monospace",
                                letterSpacing: 1.2, marginBottom: 5, textTransform: "uppercase"
                            }}>Description</div>
                            <div style={{ color: C.textM, fontSize: 12, lineHeight: 1.7 }}>{f.desc || "—"}</div>
                        </div>
                    </div>
                    <div style={{
                        background: `${C.gold}07`, border: `1px solid ${C.gold}20`, borderRadius: 5,
                        padding: 12, marginBottom: 20
                    }}>
                        <p style={{ color: C.textM, fontSize: 10, fontFamily: "'DM Mono',monospace", margin: 0, lineHeight: 1.8 }}>
                            By submitting, Officer {officer.name} ({officer.badge}) certifies this information is accurate. A unique case number will be generated.
                        </p>
                    </div>
                    <div style={{ display: "flex", gap: 12 }}>
                        <Btn onClick={done}>File Complaint Officially</Btn>
                        <Btn variant="ghost" onClick={() => setStep(3)}>Back</Btn>
                    </div>
                </div>
            )}
        </Modal>
    );
}

/* ══════════════════════════════════════════════════════════════
   DASHBOARD
══════════════════════════════════════════════════════════════ */
function Dashboard({ cases, officers, suspects, arrests, evidence, victims, witnesses, onComplaint }) {
    const open = cases.filter(c => c.status === "Open").length;
    const active = cases.filter(c => c.status === "Under Investigation").length;
    const closed = cases.filter(c => c.status === "Closed").length;
    const crit = cases.filter(c => c.priority === "Critical").length;
    const custody = suspects.filter(s => s.arrested).length;

    const byType = {};
    cases.forEach(c => { byType[c.type] = (byType[c.type] || 0) + 1; });
    const typeArr = Object.entries(byType).sort((a, b) => b[1] - a[1]);
    const maxT = Math.max(...typeArr.map(x => x[1]), 1);
    const COLS = [C.red, C.amberL, C.blueL, C.greenL, C.slateL, C.gold, C.textM];

    return (
        <div>
            {/* Header */}
            <div className="fu" style={{
                display: "flex", justifyContent: "space-between", alignItems: "flex-start",
                marginBottom: 28, paddingBottom: 20, borderBottom: `1px solid ${C.border}`
            }}>
                <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                        <div style={{
                            width: 6, height: 6, borderRadius: "50%", background: C.greenL,
                            animation: "pulseDot 1.8s ease-in-out infinite"
                        }} />
                        <span style={{
                            color: C.textD, fontSize: 9, fontFamily: "'DM Mono',monospace",
                            letterSpacing: 2, textTransform: "uppercase"
                        }}>
                            Live — Command Dashboard — Manav Rachna PD
                        </span>
                    </div>
                    <h2 style={{
                        fontFamily: "'Playfair Display',serif", fontSize: 30, fontWeight: 700,
                        color: C.white, letterSpacing: -.3, margin: 0
                    }}>Operations Overview</h2>
                    <p style={{ color: C.textM, fontSize: 11, marginTop: 5, fontFamily: "'DM Mono',monospace" }}>
                        Faridabad District, Haryana
                    </p>
                </div>
                <div style={{ textAlign: "right", display: "flex", flexDirection: "column", gap: 6, alignItems: "flex-end" }}>
                    <LiveClock />
                    <div style={{ color: C.textD, fontSize: 9, fontFamily: "'DM Mono',monospace" }}>
                        {new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
                    </div>
                    <Btn onClick={onComplaint}>File Complaint</Btn>
                </div>
            </div>

            {/* Stats — 6 cards */}
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 22 }}>
                {[
                    ["Total Cases", cases.length, C.blueL, `${open} open`],
                    ["Investigations", active, C.amberL, "active"],
                    ["Critical", crit, C.red, "urgent"],
                    ["Officers", officers.length, C.gold, "enrolled"],
                    ["Arrests", arrests.length, C.greenL, `${custody} in custody`],
                    ["Evidence", evidence.length, C.slateL, "items logged"],
                ].map(([label, val, col, sub], i) => (
                    <div key={label} className="card-h fu"
                        style={{
                            animationDelay: `${i * .06}s`, flex: 1, minWidth: 130,
                            background: `linear-gradient(140deg,${C.card},${C.cardB})`,
                            border: `1px solid ${C.border}`, borderLeft: `2px solid ${col}`,
                            borderRadius: 6, padding: "20px 22px", position: "relative", overflow: "hidden"
                        }}>
                        <div style={{
                            position: "absolute", top: 0, right: 0, bottom: 0, width: 60,
                            background: `linear-gradient(to left,${col}06,transparent)`, pointerEvents: "none"
                        }} />
                        <div style={{
                            color: C.textD, fontSize: 8, fontWeight: 500, letterSpacing: 2,
                            textTransform: "uppercase", fontFamily: "'DM Mono',monospace", marginBottom: 8
                        }}>{label}</div>
                        <div style={{ color: col, fontFamily: "'Playfair Display',serif", fontSize: 36, fontWeight: 700, lineHeight: 1 }}>
                            <AnimNum val={val} />
                        </div>
                        <div style={{ color: C.textD, fontSize: 9, marginTop: 6, fontFamily: "'DM Mono',monospace" }}>{sub}</div>
                    </div>
                ))}
            </div>

            {/* Three chart panels */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 18 }}>

                {/* Status */}
                <div className="card-h fu2" style={{
                    background: `linear-gradient(140deg,${C.card},${C.cardB})`,
                    border: `1px solid ${C.border}`, borderRadius: 6, padding: 22
                }}>
                    <div style={{
                        fontFamily: "'Playfair Display',serif", fontWeight: 600, fontSize: 15,
                        color: C.white, marginBottom: 18
                    }}>Case Status</div>
                    {[["Open", open, C.amberL], ["Investigating", active, C.blueL], ["Closed", closed, C.textD]].map(([s, n, col]) => (
                        <div key={s} style={{ marginBottom: 14 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                                <span style={{ color: C.textM, fontSize: 10, fontFamily: "'DM Mono',monospace" }}>{s}</span>
                                <span style={{ color: col, fontWeight: 600, fontSize: 11, fontFamily: "'DM Mono',monospace" }}>{n}</span>
                            </div>
                            <ProgressBar pct={cases.length ? n / cases.length * 100 : 0} color={col} />
                        </div>
                    ))}
                </div>

                {/* Crime Types */}
                <div className="card-h fu3" style={{
                    background: `linear-gradient(140deg,${C.card},${C.cardB})`,
                    border: `1px solid ${C.border}`, borderRadius: 6, padding: 22
                }}>
                    <div style={{
                        fontFamily: "'Playfair Display',serif", fontWeight: 600, fontSize: 15,
                        color: C.white, marginBottom: 18
                    }}>Crime Distribution</div>
                    {typeArr.slice(0, 6).map(([type, cnt], i) => (
                        <div key={type} style={{ marginBottom: 11 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                                <span style={{ color: C.textM, fontSize: 9, fontFamily: "'DM Mono',monospace" }}>{type}</span>
                                <span style={{ color: COLS[i], fontWeight: 600, fontSize: 9, fontFamily: "'DM Mono',monospace" }}>{cnt}</span>
                            </div>
                            <ProgressBar pct={cnt / maxT * 100} color={COLS[i]} />
                        </div>
                    ))}
                </div>

                {/* Quick Intel */}
                <div className="card-h fu4" style={{
                    background: `linear-gradient(140deg,${C.card},${C.cardB})`,
                    border: `1px solid ${C.border}`, borderRadius: 6, padding: 22
                }}>
                    <div style={{
                        fontFamily: "'Playfair Display',serif", fontWeight: 600, fontSize: 15,
                        color: C.white, marginBottom: 18
                    }}>Intelligence Summary</div>
                    {[
                        ["Suspects Registered", suspects.length, C.amberL],
                        ["In Custody", custody, C.greenL],
                        ["At Large", suspects.length - custody, C.red],
                        ["Victims Recorded", victims.length, C.blueL],
                        ["Witnesses Logged", witnesses.length, C.slateL],
                    ].map(([label, val, col]) => (
                        <div key={label} style={{
                            display: "flex", justifyContent: "space-between", alignItems: "center",
                            padding: "8px 0", borderBottom: `1px solid ${C.border}18`
                        }}>
                            <span style={{ color: C.textM, fontSize: 10, fontFamily: "'DM Mono',monospace" }}>{label}</span>
                            <span style={{ color: col, fontWeight: 600, fontFamily: "'DM Mono',monospace", fontSize: 14 }}>{val}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Recent Cases table */}
            <div className="fu5" style={{
                background: `linear-gradient(140deg,${C.card},${C.cardB})`,
                border: `1px solid ${C.border}`, borderRadius: 6, overflow: "hidden"
            }}>
                <div style={{
                    padding: "14px 22px", borderBottom: `1px solid ${C.border}`,
                    display: "flex", justifyContent: "space-between", alignItems: "center"
                }}>
                    <span style={{ fontFamily: "'Playfair Display',serif", fontWeight: 600, fontSize: 15, color: C.white }}>
                        Recent Cases
                    </span>
                    <span style={{ color: C.textD, fontSize: 8, fontFamily: "'DM Mono',monospace", letterSpacing: 1 }}>
                        SHOWING {Math.min(6, cases.length)}/{cases.length}
                    </span>
                </div>
                <DataTable cols={["Case Number", "Title", "Type", "Status", "Priority", "Lead Officer", "Date"]}
                    rows={cases.slice(0, 6)}
                    renderRow={c => [
                        <Td key="n" mono><span style={{ color: C.gold, fontWeight: 600 }}>{c.num}</span></Td>,
                        <Td key="t"><span style={{ fontWeight: 500, fontSize: 12 }}>{c.title}</span></Td>,
                        <Td key="ty"><span style={{ color: C.textM }}>{c.type}</span></Td>,
                        <Td key="s"><StatusPill label={c.status} color={STATUS_C[c.status]} /></Td>,
                        <Td key="p"><Badge label={c.priority} color={PRI_C[c.priority]} /></Td>,
                        <Td key="o"><span style={{ color: C.text, fontSize: 12 }}>{c.officer}</span></Td>,
                        <Td key="d" mono><span style={{ color: C.textD, fontSize: 10 }}>{c.date}</span></Td>,
                    ]} />
            </div>
        </div>
    );
}

/* ══════════════════════════════════════════════════════════════
   CASES
══════════════════════════════════════════════════════════════ */
function CasesModule({ cases, setCases }) {
    const [show, setShow] = useState(false);
    const [ed, setEd] = useState(null);
    const [filt, setFilt] = useState({ status: "", priority: "", q: "" });
    const blank = { num: "", title: "", status: "Open", priority: "Normal", date: "", type: "Theft", officer: "", loc: "" };
    const [f, setF] = useState(blank);
    const U = (k, v) => setF(x => ({ ...x, [k]: v }));

    const rows = cases.filter(c =>
        (!filt.status || c.status === filt.status) &&
        (!filt.priority || c.priority === filt.priority) &&
        (!filt.q || c.title.toLowerCase().includes(filt.q.toLowerCase()) ||
            c.num.toLowerCase().includes(filt.q.toLowerCase()))
    );

    const save = () => {
        if (ed) setCases(cs => cs.map(c => c.id === ed ? { ...c, ...f } : c));
        else setCases(cs => [...cs, { ...f, id: Date.now() }]);
        setShow(false); setEd(null); setF(blank);
    };
    const del = id => { if (confirm("Delete case record?")) setCases(cs => cs.filter(c => c.id !== id)); };
    const edit = c => { setF({ ...c }); setEd(c.id); setShow(true); };

    const OFFICERS_LIST = [{ v: "", l: "Select officer" }, { v: "Arjun Verma", l: "Arjun Verma — DSP" }, { v: "Ayush Bhushan", l: "Ayush Bhushan — Insp." }, { v: "Chinmay Bansal", l: "Chinmay Bansal — Insp." }, { v: "Priya Nair", l: "Priya Nair — SI" }, { v: "Meena Choudhary", l: "Meena Choudhary — Insp." }, { v: "Sachin Kumar", l: "Sachin Kumar — HC" }, { v: "Somye Taneja", l: "Somye Taneja — Cons." }];

    return (
        <div>
            <SectionHead title="Cases Registry" sub={`${rows.length} records matching filters`}
                cta={<Btn onClick={() => { setF(blank); setEd(null); setShow(true); }}>Register Case</Btn>} />
            <div style={{ display: "flex", gap: 10, marginBottom: 18, flexWrap: "wrap" }}>
                <input className="fi-f" placeholder="Search title or case number..."
                    value={filt.q} onChange={e => setFilt(f => ({ ...f, q: e.target.value }))}
                    style={{
                        flex: 1, minWidth: 200, background: C.surface, border: `1px solid ${C.border}`,
                        borderRadius: 5, padding: "9px 13px", color: C.text, fontSize: 12
                    }} />
                {[["status", ["", "Open", "Under Investigation", "Closed", "Cold", "Referred"]],
                ["priority", ["", "Low", "Normal", "High", "Critical"]]].map(([key, opts]) => (
                    <select key={key} className="fi-f" value={filt[key]}
                        onChange={e => setFilt(f => ({ ...f, [key]: e.target.value }))}
                        style={{
                            background: C.surface, border: `1px solid ${C.border}`, borderRadius: 5,
                            padding: "9px 13px", color: filt[key] ? C.text : C.textM, fontSize: 12
                        }}>
                        {opts.map(o => <option key={o} value={o}>{o || `All ${key}s`}</option>)}
                    </select>
                ))}
            </div>
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 6, overflow: "hidden" }}>
                <DataTable cols={["Case No.", "Title", "Type", "Status", "Priority", "Officer", "Actions"]} rows={rows}
                    renderRow={c => [
                        <Td key="n" mono><span style={{ color: C.gold, fontWeight: 600 }}>{c.num}</span></Td>,
                        <Td key="t"><span style={{ fontWeight: 500 }}>{c.title}</span></Td>,
                        <Td key="ty"><span style={{ color: C.textM }}>{c.type}</span></Td>,
                        <Td key="s"><StatusPill label={c.status} color={STATUS_C[c.status]} /></Td>,
                        <Td key="p"><Badge label={c.priority} color={PRI_C[c.priority]} /></Td>,
                        <Td key="o"><span style={{ color: C.text, fontSize: 12 }}>{c.officer}</span></Td>,
                        <Td key="a"><div style={{ display: "flex", gap: 8 }}>
                            <Btn size="sm" variant="navy" onClick={() => edit(c)}>Edit</Btn>
                            <Btn size="sm" variant="danger" onClick={() => del(c.id)}>Delete</Btn>
                        </div></Td>,
                    ]} />
            </div>
            {show && (
                <Modal title={ed ? "Edit Case" : "Register Case"} sub="Manav Rachna Police Department" onClose={() => { setShow(false); setEd(null); }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                        <Inp label="Case Number" required value={f.num} onChange={v => U("num", v)} placeholder="MRP/2024/XXX" />
                        <Inp label="Incident Date" type="date" value={f.date} onChange={v => U("date", v)} />
                    </div>
                    <Inp label="Case Title" required value={f.title} onChange={v => U("title", v)} placeholder="Descriptive title" />
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                        <Sel label="Offence Type" required value={f.type} onChange={v => U("type", v)}
                            opts={["Murder", "Robbery", "Cybercrime", "Narcotics", "Financial Fraud", "Theft", "Extortion", "Traffic Offence", "Assault", "Other"]} />
                        <Sel label="Status" value={f.status} onChange={v => U("status", v)}
                            opts={["Open", "Under Investigation", "Closed", "Cold", "Referred"]} />
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                        <Sel label="Priority" value={f.priority} onChange={v => U("priority", v)} opts={["Low", "Normal", "High", "Critical"]} />
                        <Sel label="Lead Officer" value={f.officer} onChange={v => U("officer", v)} opts={OFFICERS_LIST} />
                    </div>
                    <Inp label="Location" value={f.loc} onChange={v => U("loc", v)} placeholder="Incident address" />
                    <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                        <Btn onClick={save}>Save Record</Btn>
                        <Btn variant="ghost" onClick={() => { setShow(false); setEd(null); }}>Cancel</Btn>
                    </div>
                </Modal>
            )}
        </div>
    );
}

/* ══════════════════════════════════════════════════════════════
   OFFICERS
══════════════════════════════════════════════════════════════ */
function OfficersModule({ officers, setOfficers }) {
    const [show, setShow] = useState(false);
    const [ed, setEd] = useState(null);
    const blank = { badge: "", name: "", rank: "Inspector", status: "Active", email: "", phone: "", since: "", cases: 0 };
    const [f, setF] = useState(blank);
    const U = (k, v) => setF(x => ({ ...x, [k]: v }));

    const save = () => {
        if (ed) setOfficers(os => os.map(o => o.id === ed ? { ...o, ...f } : o));
        else setOfficers(os => [...os, { ...f, id: Date.now() }]);
        setShow(false); setEd(null); setF(blank);
    };
    const del = id => { if (confirm("Remove officer?")) setOfficers(os => os.filter(o => o.id !== id)); };
    const edit = o => { setF({ ...o }); setEd(o.id); setShow(true); };

    return (
        <div>
            <SectionHead title="Officers Roster"
                sub={`${officers.length} enrolled — ${officers.filter(o => o.status === "Active").length} on active duty`}
                cta={<Btn onClick={() => { setF(blank); setEd(null); setShow(true); }}>Enrol Officer</Btn>} />

            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 6, overflow: "hidden" }}>
                <DataTable cols={["Badge", "Officer", "Rank", "Status", "Email", "Phone", "Cases", "Actions"]} rows={officers}
                    renderRow={o => {
                        const meta = RANKS[o.rank] || RANKS["Constable"];
                        const init = o.name.split(" ").map(n => n[0]).join("").slice(0, 2);
                        return [
                            <Td key="b" mono><span style={{ color: C.gold, fontWeight: 600 }}>{o.badge}</span></Td>,
                            <Td key="n">
                                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                    <div style={{
                                        width: 30, height: 30, borderRadius: 4, background: `${meta.color}15`,
                                        border: `1px solid ${meta.color}35`, display: "flex", alignItems: "center",
                                        justifyContent: "center", fontSize: 10, fontWeight: 700, color: meta.color,
                                        fontFamily: "'DM Mono',monospace", flexShrink: 0
                                    }}>{init}</div>
                                    <span style={{ fontWeight: 500 }}>{o.name}</span>
                                </div>
                            </Td>,
                            <Td key="r"><Badge label={meta.short} color={meta.color} /></Td>,
                            <Td key="s"><StatusPill label={o.status} color={o.status === "Active" ? C.greenL : C.textD} /></Td>,
                            <Td key="e" mono><span style={{ color: C.textM, fontSize: 10 }}>{o.email}</span></Td>,
                            <Td key="p" mono><span style={{ color: C.textM, fontSize: 10 }}>{o.phone}</span></Td>,
                            <Td key="c"><span style={{ color: C.amberL, fontWeight: 600, fontFamily: "'DM Mono',monospace" }}>{o.cases}</span></Td>,
                            <Td key="a"><div style={{ display: "flex", gap: 8 }}>
                                <Btn size="sm" variant="navy" onClick={() => edit(o)}>Edit</Btn>
                                <Btn size="sm" variant="danger" onClick={() => del(o.id)}>Remove</Btn>
                            </div></Td>,
                        ];
                    }} />
            </div>

            {show && (
                <Modal title={ed ? "Edit Officer" : "Enrol Officer"} onClose={() => { setShow(false); setEd(null); }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                        <Inp label="Badge Number" required value={f.badge} onChange={v => U("badge", v)} placeholder="MRP00X" />
                        <Sel label="Status" value={f.status} onChange={v => U("status", v)} opts={["Active", "Suspended", "Retired", "Deceased"]} />
                    </div>
                    <Inp label="Full Name" required value={f.name} onChange={v => U("name", v)} placeholder="Full legal name" />
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                        <Sel label="Rank" value={f.rank} onChange={v => U("rank", v)}
                            opts={["Constable", "Head Constable", "Sub-Inspector", "Inspector", "Deputy Superintendent", "Superintendent", "Commissioner"]} />
                        <Inp label="Date of Enrolment" type="date" value={f.since} onChange={v => U("since", v)} />
                    </div>
                    <Inp label="Official Email" value={f.email} onChange={v => U("email", v)} placeholder="badge@mrp.gov.in" />
                    <Inp label="Contact Number" value={f.phone} onChange={v => U("phone", v)} placeholder="10-digit number" />
                    <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                        <Btn onClick={save}>Save</Btn>
                        <Btn variant="ghost" onClick={() => { setShow(false); setEd(null); }}>Cancel</Btn>
                    </div>
                </Modal>
            )}
        </div>
    );
}

/* ══════════════════════════════════════════════════════════════
   SUSPECTS
══════════════════════════════════════════════════════════════ */
function SuspectsModule({ suspects, setSuspects }) {
    const [show, setShow] = useState(false);
    const [ed, setEd] = useState(null);
    const blank = { name: "", alias: "", threat: "Medium", arrested: false, phone: "", desc: "", history: "" };
    const [f, setF] = useState(blank);
    const U = (k, v) => setF(x => ({ ...x, [k]: v }));

    const save = () => {
        if (ed) setSuspects(ss => ss.map(s => s.id === ed ? { ...s, ...f } : s));
        else setSuspects(ss => [...ss, { ...f, id: Date.now(), arrestDate: null }]);
        setShow(false); setEd(null); setF(blank);
    };
    const del = id => { if (confirm("Delete record?")) setSuspects(ss => ss.filter(s => s.id !== id)); };
    const edit = s => { setF({ ...s }); setEd(s.id); setShow(true); };

    return (
        <div>
            <SectionHead title="Suspects Database"
                sub={`${suspects.length} records — ${suspects.filter(s => s.arrested).length} in custody — ${suspects.filter(s => !s.arrested).length} at large`}
                cta={<Btn onClick={() => { setF(blank); setEd(null); setShow(true); }}>Add Suspect</Btn>} />
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 6, overflow: "hidden" }}>
                <DataTable cols={["Name", "Alias", "Threat", "Status", "Phone", "Description", "Actions"]} rows={suspects}
                    renderRow={s => [
                        <Td key="n"><span style={{ fontWeight: 500 }}>{s.name}</span></Td>,
                        <Td key="a"><span style={{ color: C.textD, fontStyle: "italic" }}>{s.alias}</span></Td>,
                        <Td key="t"><Badge label={s.threat} color={THREAT_C[s.threat]} /></Td>,
                        <Td key="s">
                            {s.arrested
                                ? <StatusPill label="In Custody" color={C.greenL} />
                                : <span className="at-large" style={{
                                    display: "inline-flex", alignItems: "center", gap: 5,
                                    border: "1px solid", borderRadius: 3, padding: "2px 9px", fontSize: 9, fontWeight: 600,
                                    fontFamily: "'DM Mono',monospace", letterSpacing: .6, color: C.redL, textTransform: "uppercase"
                                }}>
                                    At Large
                                </span>}
                        </Td>,
                        <Td key="p" mono><span style={{ color: C.textM, fontSize: 11 }}>{s.phone}</span></Td>,
                        <Td key="d"><span style={{ color: C.textM, fontSize: 12 }}>{s.desc}</span></Td>,
                        <Td key="a"><div style={{ display: "flex", gap: 8 }}>
                            <Btn size="sm" variant="navy" onClick={() => edit(s)}>Edit</Btn>
                            <Btn size="sm" variant="danger" onClick={() => del(s.id)}>Delete</Btn>
                        </div></Td>,
                    ]} />
            </div>
            {show && (
                <Modal title={ed ? "Edit Suspect" : "Add Suspect"} onClose={() => { setShow(false); setEd(null); }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                        <Inp label="Full Name" required value={f.name} onChange={v => U("name", v)} placeholder="Legal full name" />
                        <Inp label="Alias" value={f.alias} onChange={v => U("alias", v)} placeholder="Known alias" />
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                        <Sel label="Threat Level" value={f.threat} onChange={v => U("threat", v)} opts={["Unknown", "Low", "Medium", "High", "Extreme"]} />
                        <Inp label="Phone" value={f.phone} onChange={v => U("phone", v)} placeholder="If known" />
                    </div>
                    <Txta label="Physical Description" value={f.desc} onChange={v => U("desc", v)} placeholder="Height, build, marks, scars..." rows={3} />
                    <Txta label="Criminal History" value={f.history} onChange={v => U("history", v)} placeholder="Prior offences and convictions" rows={3} />
                    <div style={{ marginBottom: 14 }}>
                        <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", color: C.text, fontSize: 12 }}>
                            <input type="checkbox" checked={f.arrested} onChange={e => U("arrested", e.target.checked)}
                                style={{ accentColor: C.gold, width: 14, height: 14 }} />
                            Currently in custody
                        </label>
                    </div>
                    <div style={{ display: "flex", gap: 12 }}>
                        <Btn onClick={save}>Save</Btn>
                        <Btn variant="ghost" onClick={() => { setShow(false); setEd(null); }}>Cancel</Btn>
                    </div>
                </Modal>
            )}
        </div>
    );
}

/* ══════════════════════════════════════════════════════════════
   EVIDENCE
══════════════════════════════════════════════════════════════ */
function EvidenceModule({ evidence, setEvidence }) {
    const [show, setShow] = useState(false);
    const [ed, setEd] = useState(null);
    const blank = { type: "Physical", desc: "", date: "", status: "Secured", storage: "", by: "" };
    const [f, setF] = useState(blank);
    const U = (k, v) => setF(x => ({ ...x, [k]: v }));
    const save = () => {
        if (ed) setEvidence(ev => ev.map(e => e.id === ed ? { ...e, ...f } : e));
        else setEvidence(ev => [...ev, { ...f, id: Date.now() }]);
        setShow(false); setEd(null); setF(blank);
    };
    const del = id => { if (confirm("Delete evidence?")) setEvidence(ev => ev.filter(e => e.id !== id)); };
    const edit = e => { setF({ ...e }); setEd(e.id); setShow(true); };
    return (
        <div>
            <SectionHead title="Evidence Locker"
                sub={`${evidence.length} items logged — chain-of-custody maintained`}
                cta={<Btn onClick={() => { setF(blank); setEd(null); setShow(true); }}>Log Evidence</Btn>} />
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 6, overflow: "hidden" }}>
                <DataTable cols={["Type", "Description", "Collected", "Status", "Storage", "By", "Actions"]} rows={evidence}
                    renderRow={e => [
                        <Td key="t"><Badge label={e.type} color={C.slateL} /></Td>,
                        <Td key="d"><span style={{ fontWeight: 500 }}>{e.desc}</span></Td>,
                        <Td key="c" mono><span style={{ color: C.textD, fontSize: 10 }}>{e.date}</span></Td>,
                        <Td key="s"><StatusPill label={e.status} color={EVID_SC[e.status] || C.textD} /></Td>,
                        <Td key="st"><span style={{ color: C.textM, fontSize: 11 }}>{e.storage}</span></Td>,
                        <Td key="by"><span style={{ color: C.text, fontSize: 12 }}>{e.by}</span></Td>,
                        <Td key="a"><div style={{ display: "flex", gap: 8 }}>
                            <Btn size="sm" variant="navy" onClick={() => edit(e)}>Edit</Btn>
                            <Btn size="sm" variant="danger" onClick={() => del(e.id)}>Delete</Btn>
                        </div></Td>,
                    ]} />
            </div>
            {show && (
                <Modal title={ed ? "Update Evidence" : "Log Evidence"} onClose={() => { setShow(false); setEd(null); }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                        <Sel label="Type" value={f.type} onChange={v => U("type", v)} opts={["Physical", "Digital", "Documentary", "Biological", "Forensic"]} />
                        <Sel label="Status" value={f.status} onChange={v => U("status", v)} opts={["Secured", "Analyzed", "Submitted", "Released", "Destroyed"]} />
                    </div>
                    <Txta label="Description" value={f.desc} onChange={v => U("desc", v)} placeholder="Describe the item in detail" rows={3} />
                    <Inp label="Date Collected" type="date" value={f.date} onChange={v => U("date", v)} />
                    <Inp label="Storage Location" value={f.storage} onChange={v => U("storage", v)} placeholder="Room / vault / server" />
                    <Inp label="Collected By" value={f.by} onChange={v => U("by", v)} placeholder="Officer name and badge" />
                    <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                        <Btn onClick={save}>Save</Btn>
                        <Btn variant="ghost" onClick={() => { setShow(false); setEd(null); }}>Cancel</Btn>
                    </div>
                </Modal>
            )}
        </div>
    );
}

/* ══════════════════════════════════════════════════════════════
   ARRESTS
══════════════════════════════════════════════════════════════ */
function ArrestsModule({ arrests, setArrests }) {
    const [show, setShow] = useState(false);
    const blank = { suspect: "", caseNum: "", date: "", charges: "", bail: "Pending", officer: "" };
    const [f, setF] = useState(blank);
    const U = (k, v) => setF(x => ({ ...x, [k]: v }));
    const save = () => { setArrests(ar => [...ar, { ...f, id: Date.now() }]); setShow(false); setF(blank); };
    const del = id => { if (confirm("Delete arrest record?")) setArrests(ar => ar.filter(a => a.id !== id)); };
    return (
        <div>
            <SectionHead title="Arrests & Bail"
                sub={`${arrests.length} arrest records on file`}
                cta={<Btn onClick={() => { setF(blank); setShow(true); }}>Log Arrest</Btn>} />
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 6, overflow: "hidden" }}>
                <DataTable cols={["Suspect", "Case No.", "Date", "Charges", "Bail", "Officer", "Actions"]} rows={arrests}
                    renderRow={a => [
                        <Td key="s"><span style={{ fontWeight: 500 }}>{a.suspect}</span></Td>,
                        <Td key="c" mono><span style={{ color: C.gold, fontSize: 11 }}>{a.caseNum}</span></Td>,
                        <Td key="d" mono><span style={{ color: C.textD, fontSize: 10 }}>{a.date}</span></Td>,
                        <Td key="ch"><span style={{ fontSize: 11, color: C.textM }}>{a.charges}</span></Td>,
                        <Td key="b"><Badge label={a.bail} color={BAIL_C[a.bail] || C.textD} /></Td>,
                        <Td key="o"><span style={{ color: C.text, fontSize: 12 }}>{a.officer}</span></Td>,
                        <Td key="a"><Btn size="sm" variant="danger" onClick={() => del(a.id)}>Delete</Btn></Td>,
                    ]} />
            </div>
            {show && (
                <Modal title="Log Arrest Record" onClose={() => setShow(false)}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                        <Inp label="Suspect Name" required value={f.suspect} onChange={v => U("suspect", v)} placeholder="Full name" />
                        <Inp label="Case Number" required value={f.caseNum} onChange={v => U("caseNum", v)} placeholder="MRP/2024/XXX" />
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                        <Inp label="Arrest Date" type="date" value={f.date} onChange={v => U("date", v)} />
                        <Sel label="Bail Status" value={f.bail} onChange={v => U("bail", v)} opts={["Pending", "Granted", "Denied", "Revoked"]} />
                    </div>
                    <Inp label="Charges" value={f.charges} onChange={v => U("charges", v)} placeholder="IPC sections and charges" />
                    <Inp label="Arresting Officer" value={f.officer} onChange={v => U("officer", v)} placeholder="Officer name and badge" />
                    <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                        <Btn onClick={save}>Save</Btn>
                        <Btn variant="ghost" onClick={() => setShow(false)}>Cancel</Btn>
                    </div>
                </Modal>
            )}
        </div>
    );
}

/* ══════════════════════════════════════════════════════════════
   VICTIMS
══════════════════════════════════════════════════════════════ */
function VictimsModule({ victims, setVictims }) {
    const [show, setShow] = useState(false);
    const blank = { name: "", caseNum: "", injury: "None", type: "Individual", phone: "" };
    const [f, setF] = useState(blank);
    const U = (k, v) => setF(x => ({ ...x, [k]: v }));
    const save = () => { setVictims(vs => [...vs, { ...f, id: Date.now() }]); setShow(false); setF(blank); };
    const del = id => { if (confirm("Delete record?")) setVictims(vs => vs.filter(v => v.id !== id)); };
    const INJ = { None: C.textD, Minor: C.amberL, Moderate: C.amberL, Serious: C.red, Critical: C.red, Fatal: C.red };
    return (
        <div>
            <SectionHead title="Victims Register"
                sub={`${victims.length} victim records on file`}
                cta={<Btn onClick={() => { setF(blank); setShow(true); }}>Add Victim</Btn>} />
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 6, overflow: "hidden" }}>
                <DataTable cols={["Name", "Case No.", "Injury Level", "Type", "Phone", "Actions"]} rows={victims}
                    renderRow={v => [
                        <Td key="n"><span style={{ fontWeight: 500 }}>{v.name}</span></Td>,
                        <Td key="c" mono><span style={{ color: C.gold, fontSize: 11 }}>{v.caseNum}</span></Td>,
                        <Td key="i"><Badge label={v.injury} color={INJ[v.injury] || C.textD} /></Td>,
                        <Td key="t"><Badge label={v.type} color={C.slateL} /></Td>,
                        <Td key="p" mono><span style={{ color: C.textM, fontSize: 11 }}>{v.phone}</span></Td>,
                        <Td key="a"><Btn size="sm" variant="danger" onClick={() => del(v.id)}>Delete</Btn></Td>,
                    ]} />
            </div>
            {show && (
                <Modal title="Add Victim Record" onClose={() => setShow(false)}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                        <Inp label="Full Name" required value={f.name} onChange={v => U("name", v)} placeholder="Victim's full name" />
                        <Inp label="Case Number" required value={f.caseNum} onChange={v => U("caseNum", v)} placeholder="MRP/2024/XXX" />
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                        <Sel label="Injury Level" value={f.injury} onChange={v => U("injury", v)} opts={["None", "Minor", "Moderate", "Serious", "Critical", "Fatal"]} />
                        <Sel label="Victim Type" value={f.type} onChange={v => U("type", v)} opts={["Individual", "Organisation", "Government", "Property"]} />
                    </div>
                    <Inp label="Contact Number" value={f.phone} onChange={v => U("phone", v)} placeholder="Phone if available" />
                    <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                        <Btn onClick={save}>Save</Btn>
                        <Btn variant="ghost" onClick={() => setShow(false)}>Cancel</Btn>
                    </div>
                </Modal>
            )}
        </div>
    );
}

/* ══════════════════════════════════════════════════════════════
   WITNESSES
══════════════════════════════════════════════════════════════ */
function WitnessesModule({ witnesses, setWitnesses }) {
    const [show, setShow] = useState(false);
    const blank = { name: "", caseNum: "", statement: "", date: "", credibility: 5, anonymous: false };
    const [f, setF] = useState(blank);
    const U = (k, v) => setF(x => ({ ...x, [k]: v }));
    const save = () => { setWitnesses(ws => [...ws, { ...f, id: Date.now() }]); setShow(false); setF(blank); };
    const del = id => { if (confirm("Delete record?")) setWitnesses(ws => ws.filter(w => w.id !== id)); };
    return (
        <div>
            <SectionHead title="Witness Records"
                sub={`${witnesses.length} witness statements logged`}
                cta={<Btn onClick={() => { setF(blank); setShow(true); }}>Add Witness</Btn>} />
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 6, overflow: "hidden" }}>
                <DataTable cols={["Name", "Case No.", "Statement", "Date", "Credibility", "Anonymous", "Actions"]} rows={witnesses}
                    renderRow={w => [
                        <Td key="n"><span style={{ fontWeight: 500 }}>{w.name}</span></Td>,
                        <Td key="c" mono><span style={{ color: C.gold, fontSize: 11 }}>{w.caseNum}</span></Td>,
                        <Td key="s"><span style={{ color: C.textM, fontSize: 11 }}>{w.statement.slice(0, 40)}{w.statement.length > 40 ? "..." : ""}</span></Td>,
                        <Td key="d" mono><span style={{ color: C.textD, fontSize: 10 }}>{w.date}</span></Td>,
                        <Td key="cr">
                            <div style={{ display: "flex", gap: 2 }}>
                                {Array.from({ length: 10 }).map((_, i) => (
                                    <div key={i} style={{
                                        width: 6, height: 10, borderRadius: 1,
                                        background: i < w.credibility ? C.blueL : C.border
                                    }} />
                                ))}
                            </div>
                        </Td>,
                        <Td key="an"><Badge label={w.anonymous ? "Yes" : "No"} color={w.anonymous ? C.amberL : C.textD} /></Td>,
                        <Td key="a"><Btn size="sm" variant="danger" onClick={() => del(w.id)}>Delete</Btn></Td>,
                    ]} />
            </div>
            {show && (
                <Modal title="Add Witness Record" onClose={() => setShow(false)}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                        <Inp label="Witness Name" required value={f.name} onChange={v => U("name", v)} placeholder="Full name or ANONYMOUS" />
                        <Inp label="Case Number" required value={f.caseNum} onChange={v => U("caseNum", v)} placeholder="MRP/2024/XXX" />
                    </div>
                    <Txta label="Statement Summary" value={f.statement} onChange={v => U("statement", v)} placeholder="Summary of testimony..." rows={3} />
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                        <Inp label="Statement Date" type="date" value={f.date} onChange={v => U("date", v)} />
                        <Inp label="Credibility (1-10)" type="number" value={String(f.credibility)} onChange={v => U("credibility", Math.min(10, Math.max(1, parseInt(v) || 1)))} placeholder="1-10" />
                    </div>
                    <div style={{ marginBottom: 14 }}>
                        <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", color: C.text, fontSize: 12 }}>
                            <input type="checkbox" checked={f.anonymous} onChange={e => U("anonymous", e.target.checked)}
                                style={{ accentColor: C.gold, width: 14, height: 14 }} />
                            Identity protected — anonymous witness
                        </label>
                    </div>
                    <div style={{ display: "flex", gap: 12 }}>
                        <Btn onClick={save}>Save</Btn>
                        <Btn variant="ghost" onClick={() => setShow(false)}>Cancel</Btn>
                    </div>
                </Modal>
            )}
        </div>
    );
}

/* ══════════════════════════════════════════════════════════════
   ROOT APP
══════════════════════════════════════════════════════════════ */
export default function App() {
    useEffect(() => {
        const el = document.createElement("style");
        el.innerHTML = CSS;
        document.head.appendChild(el);
        return () => document.head.removeChild(el);
    }, []);

    const [officer, setOfficer] = useState(null);
    const [tab, setTab] = useState("dashboard");
    const [collapsed, setCollapsed] = useState(false);
    const [cases, setCases] = useState(INIT_CASES);
    const [officers, setOfficers] = useState(INIT_OFFICERS);
    const [suspects, setSuspects] = useState(INIT_SUSPECTS);
    const [evidence, setEvidence] = useState(INIT_EVIDENCE);
    const [arrests, setArrests] = useState(INIT_ARRESTS);
    const [victims, setVictims] = useState(INIT_VICTIMS);
    const [witnesses, setWitnesses] = useState(INIT_WITNESSES);
    const [showComplaint, setShowComplaint] = useState(false);
    const [toast, setToast] = useState(null);

    const notify = (msg, type = "ok") => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 3500);
    };

    const handleComplaint = (data) => {
        setCases(cs => [...cs, {
            id: Date.now(), num: data.num,
            title: `Complaint — ${data.crime}: ${data.cName}`,
            status: "Open", priority: "Normal", date: data.iDate || new Date().toISOString().split("T")[0],
            type: data.crime, officer: data.filedBy, loc: data.iLoc,
        }]);
        notify(`Complaint filed. Case number: ${data.num}`);
        setTab("cases");
    };

    if (!officer) return <LoginPage onLogin={setOfficer} />;

    const NAV = [
        { id: "dashboard", label: "Dashboard" },
        { id: "cases", label: "Cases" },
        { id: "officers", label: "Officers" },
        { id: "suspects", label: "Suspects" },
        { id: "evidence", label: "Evidence" },
        { id: "arrests", label: "Arrests" },
        { id: "victims", label: "Victims" },
        { id: "witnesses", label: "Witnesses" },
    ];

    const rankMeta = RANKS[officer.rank] || RANKS["Constable"];

    return (
        <div style={{ height: "100vh", display: "flex", background: C.bg, overflow: "hidden" }}>

            {/* Toast */}
            {toast && (
                <div className="sc" style={{
                    position: "fixed", top: 20, right: 20, zIndex: 3000,
                    background: C.card, border: `1px solid ${toast.type === "ok" ? C.green : C.red}50`,
                    borderLeft: `3px solid ${toast.type === "ok" ? C.greenL : C.red}`,
                    borderRadius: 5, padding: "12px 20px", maxWidth: 380,
                    boxShadow: "0 8px 32px rgba(0,0,0,.5)", animation: "toastIn .35s ease both"
                }}>
                    <span style={{
                        color: toast.type === "ok" ? C.greenL : C.redL, fontSize: 11,
                        fontFamily: "'DM Mono',monospace"
                    }}>{toast.msg}</span>
                </div>
            )}

            {/* SIDEBAR */}
            <aside style={{
                width: collapsed ? 52 : 210,
                background: `linear-gradient(180deg,${C.panel} 0%,${C.bg} 100%)`,
                borderRight: `1px solid ${C.border}`, display: "flex", flexDirection: "column",
                transition: "width .26s cubic-bezier(.22,1,.36,1)", flexShrink: 0,
                position: "relative", zIndex: 10, overflow: "hidden"
            }}>

                {/* Logo */}
                <div style={{
                    padding: collapsed ? "14px 10px" : "18px 18px",
                    borderBottom: `1px solid ${C.border}`, flexShrink: 0, overflow: "hidden"
                }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{
                            width: 28, height: 28, border: `1.5px solid ${C.gold}60`, borderRadius: 4,
                            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                            background: `${C.gold}08`
                        }}>
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                <circle cx="7" cy="7" r="5.5" stroke={C.gold} strokeWidth="1.2" strokeDasharray="2 1.5" />
                                <polygon points="7,2.5 8.5,5.5 12,6 9.5,8.5 10,12 7,10.5 4,12 4.5,8.5 2,6 5.5,5.5"
                                    fill="none" stroke={C.goldL} strokeWidth=".8" />
                                <circle cx="7" cy="7" r="1.2" fill={C.gold} />
                            </svg>
                        </div>
                        {!collapsed && (
                            <div style={{ animation: "slideRight .3s ease both", overflow: "hidden" }}>
                                <div style={{
                                    fontFamily: "'Playfair Display',serif", fontSize: 11, color: C.gold,
                                    fontWeight: 600, whiteSpace: "nowrap"
                                }}>Manav Rachna</div>
                                <div style={{
                                    fontFamily: "'DM Mono',monospace", fontSize: 8, color: C.textD,
                                    letterSpacing: 1, whiteSpace: "nowrap"
                                }}>POLICE DEPT.</div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Nav */}
                <nav style={{ padding: "10px 6px", flex: 1, overflowY: "auto", overflowX: "hidden" }}>
                    {NAV.map((n, i) => {
                        const active = tab === n.id;
                        return (
                            <button key={n.id} className="nav-li"
                                onClick={() => setTab(n.id)}
                                title={collapsed ? n.label : undefined}
                                style={{
                                    animationDelay: `${i * .04}s`, animation: `slideRight .35s ${i * .04}s both`,
                                    width: "100%", display: "flex", alignItems: "center",
                                    gap: collapsed ? 0 : 10, padding: collapsed ? "9px 10px" : "9px 12px",
                                    justifyContent: collapsed ? "center" : "flex-start",
                                    borderRadius: 4,
                                    background: active ? `${C.red}10` : "transparent",
                                    borderLeft: active ? `2px solid ${C.red}` : "2px solid transparent",
                                    color: active ? C.redL : C.textM,
                                    fontWeight: active ? 600 : 400, fontSize: 11, cursor: "pointer",
                                    marginBottom: 2, overflow: "hidden", whiteSpace: "nowrap",
                                    transition: "all .2s", letterSpacing: .4,
                                    fontFamily: "'DM Mono',monospace", textTransform: "uppercase"
                                }}>
                                {!collapsed && <span>{n.label}</span>}
                                {collapsed && <span style={{
                                    fontFamily: "'DM Mono',monospace", fontSize: 8,
                                    color: active ? C.redL : C.textD
                                }}>{n.label.slice(0, 3).toUpperCase()}</span>}
                            </button>
                        );
                    })}
                </nav>

                {/* Collapse toggle */}
                <button onClick={() => setCollapsed(c => !c)}
                    style={{
                        margin: "0 6px 6px", padding: "7px", borderRadius: 4,
                        background: "transparent", border: `1px solid ${C.border}`, color: C.textD,
                        cursor: "pointer", fontSize: 9, transition: "all .2s",
                        fontFamily: "'DM Mono',monospace", letterSpacing: 1
                    }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = C.gold; e.currentTarget.style.color = C.gold; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.color = C.textD; }}>
                    {collapsed ? ">>" : "<<"}
                </button>

                {/* Officer chip */}
                {!collapsed && (
                    <div style={{
                        padding: "12px 16px", borderTop: `1px solid ${C.border}`, flexShrink: 0,
                        animation: "slideRight .4s ease both"
                    }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                            <div style={{
                                width: 28, height: 28, borderRadius: 4, flexShrink: 0,
                                background: `${rankMeta.color}15`, border: `1px solid ${rankMeta.color}35`,
                                display: "flex", alignItems: "center", justifyContent: "center",
                                fontSize: 9, fontWeight: 700, color: rankMeta.color, fontFamily: "'DM Mono',monospace"
                            }}>
                                {officer.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                            </div>
                            <div style={{ overflow: "hidden" }}>
                                <div style={{
                                    color: C.text, fontWeight: 600, fontSize: 11, whiteSpace: "nowrap",
                                    overflow: "hidden", textOverflow: "ellipsis"
                                }}>{officer.name}</div>
                                <div style={{
                                    color: rankMeta.color, fontSize: 8, fontFamily: "'DM Mono',monospace",
                                    letterSpacing: .5
                                }}>{rankMeta.short} — {officer.badge}</div>
                            </div>
                        </div>
                        <button onClick={() => { setOfficer(null); setTab("dashboard"); }} className="btn-h"
                            style={{
                                width: "100%", background: "transparent", border: `1px solid ${C.border}`,
                                borderRadius: 4, padding: "6px", color: C.textD, cursor: "pointer",
                                fontSize: 8, fontFamily: "'DM Mono',monospace", letterSpacing: 1.5,
                                textTransform: "uppercase", transition: "all .2s"
                            }}
                            onMouseEnter={e => { e.currentTarget.style.borderColor = C.red; e.currentTarget.style.color = C.redL; }}
                            onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.color = C.textD; }}>
                            Sign Out
                        </button>
                    </div>
                )}
            </aside>

            {/* MAIN */}
            <main style={{ flex: 1, overflowY: "auto", padding: "28px 32px", position: "relative" }}>
                {/* Top bar */}
                <div style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    marginBottom: 26, paddingBottom: 14, borderBottom: `1px solid ${C.border}`
                }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <span style={{
                            color: C.textD, fontSize: 8, fontFamily: "'DM Mono',monospace",
                            letterSpacing: 2, textTransform: "uppercase"
                        }}>
                            {NAV.find(n => n.id === tab)?.label}
                        </span>
                        <span style={{ color: C.border, fontSize: 10 }}>|</span>
                        <span style={{ color: C.textD, fontSize: 8, fontFamily: "'DM Mono',monospace" }}>
                            {officer.name} — {officer.badge}
                        </span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                        <LiveClock />
                        <button className="btn-h" onClick={() => setShowComplaint(true)}
                            style={{
                                background: `linear-gradient(135deg,${C.red},${C.redD})`,
                                color: "#fff", border: "none", borderRadius: 4, padding: "7px 16px",
                                fontSize: 9, fontWeight: 600, cursor: "pointer", letterSpacing: 1.5,
                                fontFamily: "'DM Mono',monospace", textTransform: "uppercase",
                                boxShadow: `0 4px 14px ${C.red}30`
                            }}>
                            File Complaint
                        </button>
                    </div>
                </div>

                {/* Page content */}
                {tab === "dashboard" && <Dashboard cases={cases} officers={officers} suspects={suspects} arrests={arrests} evidence={evidence} victims={victims} witnesses={witnesses} onComplaint={() => setShowComplaint(true)} />}
                {tab === "cases" && <CasesModule cases={cases} setCases={setCases} />}
                {tab === "officers" && <OfficersModule officers={officers} setOfficers={setOfficers} />}
                {tab === "suspects" && <SuspectsModule suspects={suspects} setSuspects={setSuspects} />}
                {tab === "evidence" && <EvidenceModule evidence={evidence} setEvidence={setEvidence} />}
                {tab === "arrests" && <ArrestsModule arrests={arrests} setArrests={setArrests} />}
                {tab === "victims" && <VictimsModule victims={victims} setVictims={setVictims} />}
                {tab === "witnesses" && <WitnessesModule witnesses={witnesses} setWitnesses={setWitnesses} />}
            </main>

            {showComplaint && (
                <ComplaintForm officer={officer} onClose={() => setShowComplaint(false)} onSubmit={handleComplaintSubmit => { handleComplaint(handleComplaintSubmit); }} />
            )}
        </div>
    );
}
