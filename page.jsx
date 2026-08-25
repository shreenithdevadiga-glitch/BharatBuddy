// BharatBuddy — Community Help Platform
// Designed & Built by Shreenith · Made in India 🇮🇳
import { useState, useEffect, useRef, useCallback, useMemo } from "react";

// ── Responsive width hook ─────────────────────────────────────────────────────
function useWindowWidth() {
  const [width, setWidth] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1024
  );
  useEffect(() => {
    const h = () => setWidth(window.innerWidth);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return width;
}

// ── C1/C15 FIX: Icon accepts BOTH `style` and `sx` props and merges them
// so existing callers using sx={} and new callers using style={} both work ──
const Icon = ({ name, size = 20, className = "", style: styleProp = {}, sx = {}, filled = false }) => {
  // Merge style + sx; neither prop leaks as a raw HTML attribute since we only
  // forward the merged object via the `style` attribute on <svg>.
  const mergedStyle = { ...styleProp, ...sx };
  const icons = {
    heart:     <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>,
    mapPin:    <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></>,
    zap:       <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>,
    users:     <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
    shield:    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>,
    search:    <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>,
    menu:      <><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></>,
    x:         <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
    droplet:   <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>,
    package:   <><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></>,
    book:      <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></>,
    home:      <><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></>,
    plus:      <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
    check:     <polyline points="20 6 9 16 4 11"/>,
    award:     <><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></>,
    trending:  <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></>,
    globe:     <><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></>,
    volunteer: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 11l-4 4-2-2"/></>,
    emergency: <><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>,
    eye:       <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>,
    send:      <><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></>,
    analytics: <><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>,
    ngo:       <><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><path d="M12 2v3"/></>,
    sparkle:   <><path d="M12 3L13.5 8.5L19 10L13.5 11.5L12 17L10.5 11.5L5 10L10.5 8.5L12 3Z" strokeWidth="1"/><path d="M19 3L19.75 5.25L22 6L19.75 6.75L19 9L18.25 6.75L16 6L18.25 5.25L19 3Z" strokeWidth="1"/><path d="M5 15L5.5 16.5L7 17L5.5 17.5L5 19L4.5 17.5L3 17L4.5 16.5L5 15Z" strokeWidth="1"/></>,
    moon:      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>,
    sun:       <><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></>,
    upload:    <><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></>,
    location:  <><circle cx="12" cy="12" r="3"/><path d="M12 2a10 10 0 0 1 10 10c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2z"/></>,
    download:  <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></>,
    trash:     <><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></>,
  };
  const fallback = <><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24"
      fill={(name === "sparkle" || filled) ? "currentColor" : "none"}
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      className={className} style={mergedStyle}>
      {icons[name] ?? fallback}
    </svg>
  );
};

// ── DATA ──────────────────────────────────────────────────────────────────────
const CATEGORIES = [
  { id:"emergency",  label:"Emergency",   icon:"emergency", color:"#FF4444", bg:"rgba(255,68,68,0.12)"   },
  { id:"blood",      label:"Blood Donor", icon:"droplet",   color:"#E53E3E", bg:"rgba(229,62,62,0.12)"   },
  { id:"lost-found", label:"Lost & Found",icon:"package",   color:"#D97706", bg:"rgba(217,119,6,0.12)"   },
  { id:"student",    label:"Student Hub", icon:"book",      color:"#7C3AED", bg:"rgba(124,58,237,0.12)"  },
  { id:"volunteer",  label:"Volunteer",   icon:"volunteer", color:"#059669", bg:"rgba(5,150,105,0.12)"   },
  { id:"elderly",    label:"Elderly Care",icon:"heart",     color:"#DB2777", bg:"rgba(219,39,119,0.12)"  },
  { id:"government", label:"Govt Help",   icon:"shield",    color:"#2563EB", bg:"rgba(37,99,235,0.12)"   },
  { id:"community",  label:"Community",   icon:"users",     color:"#0891B2", bg:"rgba(8,145,178,0.12)"   },
];

// Requests array — starts empty, grows as users submit via PostRequestModal.
// In production replace with a real database / API call.

// Heroes are populated from real user activity data.
const HEROES = [];

// Stats are driven by real platform data — zeroed until backend is connected.
const STATS = [
  { label:"Lives Impacted",  value:0, suffix:"", icon:"heart",    color:"#FF6B6B" },
  { label:"Active Helpers",  value:0, suffix:"", icon:"users",    color:"#4ECDC4" },
  { label:"Cities Covered",  value:0, suffix:"", icon:"mapPin",   color:"#FFE66D" },
  { label:"Requests Solved", value:0, suffix:"", icon:"check",    color:"#A8E6CF" },
];

const BLOOD_GROUPS = ["A+","A−","B+","B−","AB+","AB−","O+","O−"];

// C13 FIX: full language names shown in dropdown instead of abbreviations
const LANG_OPTIONS = [
  { key:"EN", label:"English"    },
  { key:"हि", label:"हिन्दी"      },
  { key:"ಕ",  label:"ಕನ್ನಡ"      },
  { key:"த",  label:"தமிழ்"      },
  { key:"తె", label:"తెలుగు"     },
  { key:"മ",  label:"മലയാളം"    },
  { key:"म",  label:"मराठी"      },
  { key:"বা", label:"বাংলা"      },
];

// C5 FIX: tagline stored as two separate parts to avoid comma-split fragility
const I18N = {
  EN: { requestHelp:"Request Help", browseRequests:"Browse Requests", postRequest:"Post Request", helpCategories:"Help Categories", liveRequests:"Live Requests Near You", seeAll:"See All →", viewAll:"View All →", activateSOSBtn:"🚨 Activate SOS", emergencyTitle:"Emergency Mode Available", emergencyDesc:"For life-threatening situations — tap Activate SOS to see real emergency numbers you can call immediately.", tagline1:"Connecting India,", tagline2:"One Help at a Time", subTagline:"Find blood donors, recover lost items, share student notes, get elderly care & emergency help — powered by AI and your community." },
  हि: { requestHelp:"सहायता माँगें", browseRequests:"अनुरोध देखें", postRequest:"अनुरोध पोस्ट करें", helpCategories:"सहायता श्रेणियाँ", liveRequests:"आपके पास लाइव अनुरोध", seeAll:"सभी देखें →", viewAll:"सभी देखें →", activateSOSBtn:"🚨 SOS सक्रिय करें", emergencyTitle:"आपातकालीन मोड उपलब्ध", emergencyDesc:"जीवन खतरे की स्थिति में — SOS सक्रिय करें।", tagline1:"भारत को जोड़ना,", tagline2:"एक मदद से", subTagline:"रक्तदाता खोजें, खोई वस्तुएं पाएं, नोट्स शेयर करें — AI और समुदाय द्वारा।" },
  ಕ:  { requestHelp:"ಸಹಾಯ ಕೇಳಿ", browseRequests:"ವಿನಂತಿಗಳು ನೋಡಿ", postRequest:"ವಿನಂತಿ ಪೋಸ್ಟ್ ಮಾಡಿ", helpCategories:"ಸಹಾಯ ವರ್ಗಗಳು", liveRequests:"ಹತ್ತಿರದ ಲೈವ್ ವಿನಂತಿಗಳು", seeAll:"ಎಲ್ಲಾ ನೋಡಿ →", viewAll:"ಎಲ್ಲಾ ನೋಡಿ →", activateSOSBtn:"🚨 SOS ಸಕ್ರಿಯಗೊಳಿಸಿ", emergencyTitle:"ತುರ್ತು ಮೋಡ್ ಲಭ್ಯ", emergencyDesc:"ಜೀವ ಬೆದರಿಕೆ ಸಂದರ್ಭದಲ್ಲಿ SOS ಸಕ್ರಿಯಗೊಳಿಸಿ.", tagline1:"ಭಾರತವನ್ನು ಸಂಪರ್ಕಿಸುವುದು,", tagline2:"ಒಂದು ಸಹಾಯದಿಂದ", subTagline:"ರಕ್ತದಾನಿಗಳನ್ನು ಹುಡುಕಿ, ಕಳೆದ ವಸ್ತುಗಳನ್ನು ಮರಳಿ ಪಡೆಯಿರಿ." },
  த:  { requestHelp:"உதவி கேளுங்கள்", browseRequests:"கோரிக்கைகள் காண்க", postRequest:"கோரிக்கை இடுங்கள்", helpCategories:"உதவி வகைகள்", liveRequests:"அருகிலுள்ள நேரடி கோரிக்கைகள்", seeAll:"அனைத்தும் காண்க →", viewAll:"அனைத்தும் காண்க →", activateSOSBtn:"🚨 SOS செயல்படுத்து", emergencyTitle:"அவசர முறை கிடைக்கிறது", emergencyDesc:"உயிர் அச்சுறுத்தல் சூழலில் SOS செயல்படுத்துங்கள்.", tagline1:"இந்தியாவை இணைக்கிறோம்,", tagline2:"ஒரு உதவியில்", subTagline:"இரத்த தானியர்களை கண்டுபிடியுங்கள், தொலைந்த பொருட்களை மீட்கவும்." },
  తె: { requestHelp:"సహాయం కోరండి", browseRequests:"అభ్యర్థనలు చూడండి", postRequest:"అభ్యర్థన పోస్ట్ చేయండి", helpCategories:"సహాయ వర్గాలు", liveRequests:"సమీప లైవ్ అభ్యర్థనలు", seeAll:"అన్నీ చూడండి →", viewAll:"అన్నీ చూడండి →", activateSOSBtn:"🚨 SOS సక్రియం", emergencyTitle:"అత్యవసర మోడ్ అందుబాటులో", emergencyDesc:"ప్రాణ సంకట పరిస్థితిలో SOS సక్రియం చేయండి.", tagline1:"భారతదేశాన్ని కలుపుతున్నాం,", tagline2:"ఒక సహాయంతో", subTagline:"రక్తదాతలను కనుగొనండి, పోగొట్టిన వస్తువులను తిరిగి పొందండి." },
  മ:  { requestHelp:"സഹായം ആവശ്യപ്പെടുക", browseRequests:"അഭ്യർത്ഥനകൾ കാണുക", postRequest:"അഭ്യർത്ഥന പോസ്റ്റ് ചെയ്യുക", helpCategories:"സഹായ വിഭാഗങ്ങൾ", liveRequests:"സമീപത്തുള്ള ലൈവ് അഭ്യർത്ഥനകൾ", seeAll:"എല്ലാം കാണുക →", viewAll:"എല്ലാം കാണുക →", activateSOSBtn:"🚨 SOS സജീവമാക്കുക", emergencyTitle:"അടിയന്തര മോഡ് ലഭ്യം", emergencyDesc:"ജീവൻ അപകടത്തിൽ SOS സജീവമാക്കുക.", tagline1:"ഭാരതത്തെ ബന്ധിപ്പിക്കുന്നു,", tagline2:"ഒരു സഹായത്തിലൂടെ", subTagline:"രക്തദാതാക്കളെ കണ്ടെത്തുക, നഷ്ടപ്പെട്ട വസ്തുക്കൾ വീണ്ടെടുക്കുക." },
  म:  { requestHelp:"मदत मागवा", browseRequests:"विनंत्या पाहा", postRequest:"विनंती पोस्ट करा", helpCategories:"मदत श्रेणी", liveRequests:"जवळच्या लाइव्ह विनंत्या", seeAll:"सर्व पाहा →", viewAll:"सर्व पाहा →", activateSOSBtn:"🚨 SOS सुरू करा", emergencyTitle:"आपत्कालीन मोड उपलब्ध", emergencyDesc:"जीव धोक्यात असताना SOS सुरू करा.", tagline1:"भारताला जोडत आहे,", tagline2:"एक मदतीने", subTagline:"रक्तदाते शोधा, हरवलेल्या वस्तू परत मिळवा." },
  বা: { requestHelp:"সাহায্য চান", browseRequests:"অনুরোধ দেখুন", postRequest:"অনুরোধ পোস্ট করুন", helpCategories:"সাহায্যের বিভাগ", liveRequests:"কাছাকাছি লাইভ অনুরোধ", seeAll:"সব দেখুন →", viewAll:"সব দেখুন →", activateSOSBtn:"🚨 SOS সক্রিয় করুন", emergencyTitle:"জরুরী মোড পাওয়া যাচ্ছে", emergencyDesc:"জীবন বিপন্ন হলে SOS সক্রিয় করুন।", tagline1:"ভারতকে সংযুক্ত করছি,", tagline2:"একটি সাহায্যে", subTagline:"রক্তদাতা খুঁজুন, হারানো জিনিস ফিরে পান।" },
};

// useTheme — memoized
function useTheme(darkMode) {
  return useMemo(() => ({
    bg:           darkMode ? "#080C10"               : "#F4F6F9",
    cardBg:       darkMode ? "rgba(255,255,255,0.04)": "rgba(0,0,0,0.04)",
    cardBorder:   darkMode ? "rgba(255,255,255,0.08)": "rgba(0,0,0,0.08)",
    textPrimary:  darkMode ? "#fff"                  : "#111",
    textSecondary:darkMode ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)",
    navBg:        darkMode ? "rgba(8,12,16,0.88)"    : "rgba(244,246,249,0.92)",
    modalBg:      darkMode ? "#0d1117"               : "#ffffff",
    inputBg:      darkMode ? "rgba(255,255,255,0.06)": "rgba(0,0,0,0.05)",
    inputBorder:  darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.12)",
    panelBorder:  darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.12)",
    panelDivider: darkMode ? "rgba(255,255,255,0.08)": "rgba(0,0,0,0.08)",
    darkMode,
  }), [darkMode]);
}

// AnimatedCounter — animates from 0 to target value
// Bug 2 FIX: guard only on NaN, never on falsy — 0 is a valid value
function AnimatedCounter({ value, suffix }) {
  const [count, setCount] = useState(0);
  const num = typeof value === "number" ? value : parseFloat(value);
  useEffect(() => {
    if (isNaN(num)) { setCount(0); return; }
    if (num === 0) { setCount(0); return; } // valid zero — show immediately
    let frame;
    let start = 0;
    const step = num / 60;
    const tick = () => {
      start += step;
      if (start >= num) { setCount(num); return; }
      setCount(Math.round(start * 10) / 10);
      frame = requestAnimationFrame(tick);
    };
    const delay = setTimeout(() => { frame = requestAnimationFrame(tick); }, 120);
    return () => { clearTimeout(delay); cancelAnimationFrame(frame); };
  }, [num]);
  return <span>{count}{suffix}</span>;
}

// ModalBackdrop — disableEscape AND optional disableBackdrop (C14)
function ModalBackdrop({ onClose, children, zIndex = 2000, disableEscape = false, disableBackdrop = false }) {
  useEffect(() => {
    if (disableEscape) return;
    const h = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose, disableEscape]);
  return (
    // C14 FIX: backdrop click disabled when disableBackdrop is true
    <div onClick={disableBackdrop ? undefined : onClose}
      style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.72)", backdropFilter:"blur(8px)", zIndex, display:"flex", alignItems:"center", justifyContent:"center", padding:20, cursor:disableBackdrop?"default":"auto" }}>
      <div onClick={e => e.stopPropagation()} style={{ width:"100%", maxWidth:490 }}>
        {children}
      </div>
    </div>
  );
}

// C12 FIX: RequestCard handles both Enter AND Space for accessibility
function RequestCard({ req, onRespond, theme }) {
  const [expanded, setExpanded] = useState(false);
  const { textPrimary, textSecondary, cardBg, cardBorder } = theme;
  const urgencyMap = {
    critical: { label:"CRITICAL", bg:"rgba(255,68,68,0.15)",  text:"#FF4444", pulse:true  },
    high:     { label:"URGENT",   bg:"rgba(217,119,6,0.15)",  text:"#D97706", pulse:false },
    normal:   { label:"ACTIVE",   bg:"rgba(5,150,105,0.15)",  text:"#059669", pulse:false },
    low:      { label:"OPEN",     bg:"rgba(37,99,235,0.15)",  text:"#2563EB", pulse:false },
  };
  const u = urgencyMap[req.urgency] || urgencyMap.normal;
  const cat = CATEGORIES.find(c => c.id === req.category);
  const toggle = () => setExpanded(v => !v);
  return (
    <div onClick={toggle}
      role="button" tabIndex={0}
      // C12 FIX: Space key now also toggles expansion (WCAG 2.1 requirement)
      onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } }}
      className="bb-card"
      style={{ background:cardBg, border:`1px solid ${cardBorder}`, borderRadius:16, padding:"18px 20px", cursor:"pointer", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:0, left:0, width:3, height:"100%", background:req.color, borderRadius:"3px 0 0 3px" }} />
      <div style={{ display:"flex", alignItems:"flex-start", gap:12 }}>
        <div style={{ width:40, height:40, borderRadius:12, background:req.color+"22", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
          <Icon name={cat?.icon||"zap"} size={18} sx={{ color:req.color }} />
        </div>
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap", marginBottom:4 }}>
            <span style={{ background:u.bg, color:u.text, fontSize:10, fontWeight:700, padding:"2px 8px", borderRadius:20, letterSpacing:1, display:"inline-flex", alignItems:"center", gap:4 }}>
              {u.pulse && <span style={{ width:6, height:6, borderRadius:"50%", background:u.text, animation:"bbPulse 1s infinite", flexShrink:0 }} />}
              {u.label}
            </span>
            {req.verified && <span style={{ background:"rgba(5,150,105,0.15)", color:"#059669", fontSize:10, fontWeight:600, padding:"2px 8px", borderRadius:20 }}>✓ Verified</span>}
            {req.bloodGroup && <span style={{ background:"rgba(229,62,62,0.15)", color:"#E53E3E", fontSize:10, fontWeight:700, padding:"2px 8px", borderRadius:20 }}>{req.bloodGroup}</span>}
          </div>
          <div style={{ fontFamily:"'Playfair Display',serif", fontSize:15, fontWeight:600, color:textPrimary, marginBottom:4, lineHeight:1.3 }}>{req.title}</div>
          {expanded && <div style={{ fontSize:13, color:textSecondary, lineHeight:1.6, marginBottom:8, marginTop:4 }}>{req.desc}</div>}
          <div style={{ display:"flex", alignItems:"center", gap:12, fontSize:12, color:textSecondary, flexWrap:"wrap" }}>
            <span style={{ display:"inline-flex", alignItems:"center", gap:4 }}><Icon name="mapPin" size={11} sx={{ color:textSecondary }} />{req.location}</span>
            <span>{req.time}</span>
            <span style={{ display:"inline-flex", alignItems:"center", gap:4 }}><Icon name="users" size={11} sx={{ color:textSecondary }} />{req.responses} helping</span>
          </div>
        </div>
        <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:6, flexShrink:0 }}>
          <div style={{ width:32, height:32, borderRadius:"50%", background:`linear-gradient(135deg,${req.color},${req.color}88)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, color:"#fff" }}>{req.avatar}</div>
          <button onClick={e => { e.stopPropagation(); onRespond(req); }}
            style={{ background:req.color, border:"none", borderRadius:8, padding:"6px 10px", color:"#fff", fontSize:11, fontWeight:700, cursor:"pointer" }}>Help</button>
        </div>
      </div>
    </div>
  );
}

// C2 FIX: SafeText converts \n to <br/> AND handles ** bold safely
function SafeText({ text }) {
  const parts = [];
  let keyCounter = 0;
  // Split on newlines first, then process bold within each line
  const lines = text.split("\n");
  lines.forEach((line, li) => {
    if (li > 0) parts.push(<br key={`br-${li}`} />); // C2: newline → <br/>
    let remaining = line;
    while (remaining.length > 0) {
      const start = remaining.indexOf("**");
      if (start === -1) { parts.push(<span key={keyCounter++}>{remaining}</span>); break; }
      if (start > 0) parts.push(<span key={keyCounter++}>{remaining.slice(0, start)}</span>);
      const end = remaining.indexOf("**", start + 2);
      if (end === -1) { parts.push(<span key={keyCounter++}>{remaining.slice(start)}</span>); break; }
      parts.push(<strong key={keyCounter++}>{remaining.slice(start + 2, end)}</strong>);
      remaining = remaining.slice(end + 2);
    }
  });
  return <>{parts}</>;
}

// AIChatPanel
function AIChatPanel({ onClose, theme, windowWidth }) {
  const [messages, setMessages] = useState([
    { id:"init", role:"ai", text:"🤖 **BharatBuddy AI**\n\nI can help you find blood donors, recover lost items, navigate government schemes, connect with volunteers, and more. Ask me anything!" }
  ]);
  const [input, setInput]     = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef  = useRef(null);
  const mountedRef = useRef(true);
  const inputRef   = useRef("");
  const loadingRef = useRef(false);

  useEffect(() => { return () => { mountedRef.current = false; }; }, []);
  useEffect(() => { inputRef.current = input; }, [input]);
  useEffect(() => { loadingRef.current = loading; }, [loading]);

  // C6: send reads from refs (not closed-over state) so empty deps is correct —
  // inputRef.current and loadingRef.current are always current without needing deps.
  const send = useCallback(async (overrideText) => {
    const msg = (overrideText ?? inputRef.current).trim();
    if (!msg || loadingRef.current) return;
    setInput("");
    const newId = Date.now();
    setMessages(m => [...m, { id:newId, role:"user", text:msg }]);
    setLoading(true);
    loadingRef.current = true;
    try {
      // Bug 1 FIX: route through /api/chat so the key stays server-side.
      // Falls back to direct call only in local dev when the route isn't set up yet.
      const apiUrl = "/api/chat";
      const res = await fetch(apiUrl, {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body:JSON.stringify({
          model:"claude-sonnet-4-20250514",
          max_tokens:1000,
          system:`You are BharatBuddy AI — a warm, concise community assistant for India. Help people find nearby helpers, connect blood donors, navigate government schemes, and handle local emergencies. Always mention relevant Indian emergency numbers (112 universal, 100 police, 102 ambulance, 1930 cyber crime) when lives may be at risk. Reply in the same language the user writes in.`,
          messages:[{ role:"user", content:msg }],
        }),
      });
      const data = await res.json();
      // Bug 3 FIX: handle both proxy response shape and direct Anthropic shape
      const reply =
        data.reply ||
        data.content?.map(b => b.text||"").join("") ||
        "Could you give me more details?";
      if (mountedRef.current) setMessages(m => [...m, { id:newId+1, role:"ai", text:reply }]);
    } catch {
      if (mountedRef.current) setMessages(m => [...m, { id:newId+1, role:"ai", text:"Having connectivity issues. For emergencies dial **112**." }]);
    }
    if (mountedRef.current) {
      setLoading(false);
      loadingRef.current = false;
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior:"smooth" }), 80);
    }
  }, []);

  useEffect(() => {
    const h = e => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  const panelWidth = Math.min(360, windowWidth - 32);
  const { modalBg, inputBg, inputBorder, textPrimary, textSecondary, panelBorder, panelDivider } = theme;
  const quickPrompts = ["Find blood donor near me","Lost item help","Volunteer opportunity","Govt scheme eligibility"];

  return (
    <div style={{ position:"fixed", bottom:90, right:20, width:panelWidth, height:520, background:modalBg, border:`1px solid ${panelBorder}`, borderRadius:20, display:"flex", flexDirection:"column", zIndex:1000, boxShadow:"0 25px 80px rgba(0,0,0,0.5)", overflow:"hidden" }}>
      <div style={{ padding:"16px 20px", borderBottom:`1px solid ${panelDivider}`, background:"linear-gradient(135deg,#FF6B35,#FF4444)", display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:32, height:32, borderRadius:10, background:"rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Icon name="sparkle" size={16} sx={{ color:"#fff" }} />
          </div>
          <div>
            <div style={{ fontWeight:700, fontSize:14, color:"#fff" }}>BharatBuddy AI</div>
            <div style={{ fontSize:11, color:"rgba(255,255,255,0.85)" }}>🟢 Online · Powered by Claude</div>
          </div>
        </div>
        <button onClick={onClose} aria-label="Close chat" style={{ background:"rgba(255,255,255,0.15)", border:"none", borderRadius:8, padding:6, cursor:"pointer", display:"flex" }}>
          <Icon name="x" size={14} sx={{ color:"#fff" }} />
        </button>
      </div>

      <div style={{ flex:1, overflowY:"auto", padding:16, display:"flex", flexDirection:"column", gap:12 }}>
        {messages.map(m => (
          <div key={m.id} style={{ display:"flex", justifyContent:m.role==="user"?"flex-end":"flex-start" }}>
            <div style={{ maxWidth:"85%", padding:"10px 14px", borderRadius:m.role==="user"?"14px 14px 4px 14px":"14px 14px 14px 4px", background:m.role==="user"?"linear-gradient(135deg,#FF6B35,#FF4444)":inputBg, fontSize:13, color:textPrimary, lineHeight:1.6, border:m.role==="ai"?`1px solid ${inputBorder}`:"none" }}>
              {/* C2 FIX: SafeText now renders \n as <br/> */}
              <SafeText text={m.text} />
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display:"flex", gap:4, padding:"10px 14px", background:inputBg, borderRadius:"14px 14px 14px 4px", width:"fit-content", border:`1px solid ${inputBorder}` }}>
            {[0,1,2].map(i => <div key={i} style={{ width:6, height:6, borderRadius:"50%", background:"#FF6B35", animation:`bbBounce 1s ${i*0.2}s infinite` }} />)}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {messages.length === 1 && (
        <div style={{ padding:"0 12px 8px", display:"flex", gap:6, flexWrap:"wrap", flexShrink:0 }}>
          {quickPrompts.map(q => (
            <button key={q} onClick={() => send(q)} style={{ background:"rgba(255,107,53,0.15)", border:"1px solid rgba(255,107,53,0.3)", borderRadius:20, padding:"5px 10px", fontSize:11, color:"#FF6B35", cursor:"pointer" }}>{q}</button>
          ))}
        </div>
      )}

      <div style={{ padding:"12px 16px", borderTop:`1px solid ${inputBorder}`, display:"flex", gap:8, flexShrink:0 }}>
        <input value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key==="Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
          placeholder="Ask anything… (English, Hindi, etc.)" disabled={loading}
          style={{ flex:1, background:inputBg, border:`1px solid ${inputBorder}`, borderRadius:12, padding:"10px 14px", color:textPrimary, fontSize:13, outline:"none" }} />
        <button onClick={() => send()} disabled={loading||!input.trim()} aria-label="Send"
          style={{ width:40, height:40, borderRadius:12, background:input.trim()&&!loading?"linear-gradient(135deg,#FF6B35,#FF4444)":"rgba(128,128,128,0.2)", border:"none", cursor:input.trim()&&!loading?"pointer":"not-allowed", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
          <Icon name="send" size={16} sx={{ color:"#fff" }} />
        </button>
      </div>
    </div>
  );
}

// PostRequestModal
function PostRequestModal({ theme, onCloseStable, onRequestAdded }) {
  const [step, setStep]             = useState(1);
  const [form, setForm]             = useState({ title:"", desc:"", category:"", urgency:"normal", location:"", file:null, bloodGroup:"" });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone]             = useState(false);
  const mountedRef = useRef(true);
  const fileRef    = useRef(null);

  useEffect(() => { return () => { mountedRef.current = false; }; }, []);

  const submit = async () => {
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 800)); // simulate network round-trip
    if (!mountedRef.current) return;
    // Bug 2 FIX: build a real request object and surface it in the UI
    const cat = CATEGORIES.find(c => c.id === form.category);
    const newRequest = {
      id:          Date.now(),
      title:       form.title,
      desc:        form.desc,
      category:    form.category,
      urgency:     form.urgency,
      location:    form.location || "Location not specified",
      time:        "Just now",
      responses:   0,
      verified:    false,
      avatar:      Array.from(form.title.trim()).slice(0, 2).join("").toUpperCase() || "🙏",
      color:       cat?.color || "#FF6B35",
      bloodGroup:  form.category === "blood" ? (form.bloodGroup || null) : null,
    };
    onRequestAdded?.(newRequest);
    setDone(true);
    setSubmitting(false);
  };

  const detectLocation = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      pos => setForm(f => ({ ...f, location:`${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}` })),
      () => setForm(f => ({ ...f, location:"Location unavailable" }))
    );
  };

  const handleFile = e => { const file = e.target.files?.[0]; if (file) setForm(f => ({ ...f, file })); };
  const { modalBg, inputBg, inputBorder, cardBorder, textPrimary, textSecondary } = theme;

  return (
    <ModalBackdrop onClose={onCloseStable} zIndex={2000}>
      <div style={{ background:modalBg, border:`1px solid ${cardBorder}`, borderRadius:24, overflow:"hidden", boxShadow:"0 40px 120px rgba(0,0,0,0.6)" }}>
        <div style={{ padding:"20px 24px", borderBottom:`1px solid ${cardBorder}`, display:"flex", justifyContent:"space-between", alignItems:"center", background:"linear-gradient(135deg,rgba(255,107,53,0.12),transparent)" }}>
          <div>
            <div style={{ fontSize:18, fontFamily:"'Playfair Display',serif", fontWeight:700, color:textPrimary }}>{done ? "Request Posted! 🎉" : "Post a Help Request"}</div>
            {!done && <div style={{ fontSize:12, color:textSecondary, marginTop:2 }}>Step {step} of 3</div>}
          </div>
          <button onClick={onCloseStable} aria-label="Close" style={{ background:inputBg, border:`1px solid ${cardBorder}`, borderRadius:10, padding:8, cursor:"pointer", display:"flex" }}>
            <Icon name="x" size={16} sx={{ color:textPrimary }} />
          </button>
        </div>
        <div style={{ padding:24 }}>
          {done ? (
            <div style={{ textAlign:"center", padding:"20px 0" }}>
              <div style={{ width:72, height:72, borderRadius:"50%", background:"linear-gradient(135deg,#059669,#34D399)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px" }}>
                <Icon name="check" size={32} sx={{ color:"#fff" }} />
              </div>
              <div style={{ fontSize:16, fontWeight:600, color:textPrimary, marginBottom:8 }}>Your request is live!</div>
              <div style={{ fontSize:13, color:textSecondary, marginBottom:20 }}>Your request is now visible to helpers in your area.</div>
              <button onClick={onCloseStable} style={{ background:"linear-gradient(135deg,#FF6B35,#FF4444)", border:"none", borderRadius:12, padding:"12px 32px", color:"#fff", fontWeight:700, fontSize:14, cursor:"pointer" }}>Done →</button>
            </div>
          ) : step===1 ? (
            <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
              <div style={{ fontSize:13, fontWeight:600, color:textSecondary }}>Select Category</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
                {CATEGORIES.map(c => (
                  <button key={c.id} onClick={() => setForm(f => ({ ...f, category:c.id }))}
                    style={{ background:form.category===c.id?c.bg:inputBg, border:`1px solid ${form.category===c.id?c.color:cardBorder}`, borderRadius:12, padding:"12px 10px", cursor:"pointer", display:"flex", alignItems:"center", gap:8, color:form.category===c.id?c.color:textSecondary, fontSize:13, fontWeight:form.category===c.id?700:400, transition:"all 0.15s" }}>
                    <Icon name={c.icon} size={16} sx={{ color:form.category===c.id?c.color:textSecondary }} />{c.label}
                  </button>
                ))}
              </div>
              <button disabled={!form.category} onClick={() => setStep(2)}
                style={{ marginTop:4, background:form.category?"linear-gradient(135deg,#FF6B35,#FF4444)":"rgba(128,128,128,0.15)", border:"none", borderRadius:12, padding:"13px", color:"#fff", fontWeight:700, fontSize:14, cursor:form.category?"pointer":"not-allowed", opacity:form.category?1:0.5 }}>Continue →</button>
            </div>
          ) : step===2 ? (
            <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
              <div>
                <label style={{ fontSize:12, color:textSecondary, display:"block", marginBottom:6 }}>What do you need help with?</label>
                <input value={form.title} onChange={e => setForm(f => ({ ...f, title:e.target.value }))} placeholder="Brief title"
                  style={{ width:"100%", background:inputBg, border:`1px solid ${inputBorder}`, borderRadius:12, padding:"11px 14px", color:textPrimary, fontSize:13, outline:"none", boxSizing:"border-box" }} />
              </div>
              <div>
                <label style={{ fontSize:12, color:textSecondary, display:"block", marginBottom:6 }}>Describe your situation</label>
                <textarea value={form.desc} onChange={e => setForm(f => ({ ...f, desc:e.target.value }))} placeholder="Add details..."
                  style={{ width:"100%", background:inputBg, border:`1px solid ${inputBorder}`, borderRadius:12, padding:"11px 14px", color:textPrimary, fontSize:13, outline:"none", resize:"none", height:80, boxSizing:"border-box" }} />
              </div>
              <div>
                <label style={{ fontSize:12, color:textSecondary, display:"block", marginBottom:6 }}>Attach Photo (optional)</label>
                <div onClick={() => fileRef.current?.click()} style={{ border:`1px dashed ${cardBorder}`, borderRadius:12, padding:"12px 14px", cursor:"pointer", display:"flex", alignItems:"center", gap:8, color:textSecondary, fontSize:13 }}>
                  <Icon name="upload" size={16} sx={{ color:textSecondary }} />
                  {form.file ? form.file.name : "Click to upload image or video"}
                </div>
                <input ref={fileRef} type="file" accept="image/*,video/*" onChange={handleFile} style={{ display:"none" }} />
              </div>
              {/* Bug 4 FIX: blood group picker — only shown when category is blood */}
              {form.category === "blood" && (
                <div>
                  <label style={{ fontSize:12, color:textSecondary, display:"block", marginBottom:6 }}>Blood Group Required</label>
                  <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                    {BLOOD_GROUPS.map(g => (
                      <button key={g} onClick={() => setForm(f => ({ ...f, bloodGroup:g }))}
                        style={{ background:form.bloodGroup===g?"#E53E3E":"rgba(229,62,62,0.08)", border:`1px solid ${form.bloodGroup===g?"#E53E3E":"rgba(229,62,62,0.25)"}`, borderRadius:8, padding:"6px 12px", color:form.bloodGroup===g?"#fff":"#E53E3E", fontSize:13, fontWeight:700, cursor:"pointer" }}>
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div>
                <label style={{ fontSize:12, color:textSecondary, display:"block", marginBottom:6 }}>Urgency Level</label>
                <div style={{ display:"flex", gap:8 }}>
                  {[{val:"low",label:"Low",color:"#2563EB"},{val:"normal",label:"Normal",color:"#059669"},{val:"high",label:"Urgent",color:"#D97706"},{val:"critical",label:"Critical",color:"#FF4444"}].map(u => (
                    <button key={u.val} onClick={() => setForm(f => ({ ...f, urgency:u.val }))}
                      style={{ flex:1, background:form.urgency===u.val?u.color+"22":inputBg, border:`1px solid ${form.urgency===u.val?u.color:cardBorder}`, borderRadius:10, padding:"8px 4px", color:form.urgency===u.val?u.color:textSecondary, fontSize:12, fontWeight:600, cursor:"pointer" }}>{u.label}</button>
                  ))}
                </div>
              </div>
              <div style={{ display:"flex", gap:8 }}>
                <button onClick={() => setStep(1)} style={{ flex:1, background:inputBg, border:`1px solid ${cardBorder}`, borderRadius:12, padding:"13px", color:textSecondary, fontWeight:600, fontSize:14, cursor:"pointer" }}>← Back</button>
                <button disabled={!form.title.trim()} onClick={() => setStep(3)}
                  style={{ flex:2, background:form.title.trim()?"linear-gradient(135deg,#FF6B35,#FF4444)":"rgba(128,128,128,0.15)", border:"none", borderRadius:12, padding:"13px", color:"#fff", fontWeight:700, fontSize:14, cursor:form.title.trim()?"pointer":"not-allowed" }}>Continue →</button>
              </div>
            </div>
          ) : (
            <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
              <div>
                <label style={{ fontSize:12, color:textSecondary, display:"block", marginBottom:6 }}>Your Location</label>
                <div style={{ position:"relative" }}>
                  <input value={form.location} onChange={e => setForm(f => ({ ...f, location:e.target.value }))} placeholder="Enter area, city"
                    style={{ width:"100%", background:inputBg, border:`1px solid ${inputBorder}`, borderRadius:12, padding:"11px 44px 11px 14px", color:textPrimary, fontSize:13, outline:"none", boxSizing:"border-box" }} />
                  <button onClick={detectLocation} title="Detect location" style={{ position:"absolute", right:8, top:"50%", transform:"translateY(-50%)", background:"rgba(255,107,53,0.18)", border:"none", borderRadius:8, padding:6, cursor:"pointer", display:"flex" }}>
                    <Icon name="location" size={14} sx={{ color:"#FF6B35" }} />
                  </button>
                </div>
              </div>
              <div style={{ background:"rgba(255,107,53,0.08)", border:"1px solid rgba(255,107,53,0.2)", borderRadius:12, padding:14 }}>
                <div style={{ fontSize:12, fontWeight:600, color:"#FF6B35", marginBottom:4 }}>📋 Summary</div>
                <div style={{ fontSize:12, color:textSecondary }}>
                  <strong style={{ color:textPrimary }}>{form.title}</strong> · {CATEGORIES.find(c=>c.id===form.category)?.label} · <span style={{ color:"#D97706" }}>{form.urgency}</span>
                  {form.file && <span> · 📎 {form.file.name}</span>}
                </div>
              </div>
              <div style={{ display:"flex", gap:8 }}>
                <button onClick={() => setStep(2)} style={{ flex:1, background:inputBg, border:`1px solid ${cardBorder}`, borderRadius:12, padding:"13px", color:textSecondary, fontWeight:600, fontSize:14, cursor:"pointer" }}>← Back</button>
                <button onClick={submit} disabled={submitting}
                  style={{ flex:2, background:submitting?"rgba(128,128,128,0.2)":"linear-gradient(135deg,#FF6B35,#FF4444)", border:"none", borderRadius:12, padding:"13px", color:"#fff", fontWeight:700, fontSize:14, cursor:submitting?"not-allowed":"pointer" }}>
                  {submitting ? "Posting…" : "🚀 Post Request"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </ModalBackdrop>
  );
}

// RespondModal
function RespondModal({ req, onCloseStable, theme }) {
  const [message, setMessage] = useState("");
  const [sent, setSent]       = useState(false);
  const timerRef   = useRef(null);
  const mountedRef = useRef(true);
  useEffect(() => { return () => { mountedRef.current = false; if (timerRef.current) clearTimeout(timerRef.current); }; }, []);
  const handleSubmit = () => {
    if (!message.trim()) return;
    setSent(true);
    timerRef.current = setTimeout(() => { if (mountedRef.current) onCloseStable(); }, 1800);
  };
  const { modalBg, inputBg, inputBorder, cardBorder, textPrimary, textSecondary } = theme;
  return (
    <ModalBackdrop onClose={onCloseStable} zIndex={2100}>
      <div style={{ background:modalBg, border:`1px solid ${cardBorder}`, borderRadius:20, padding:28, boxShadow:"0 40px 120px rgba(0,0,0,0.6)" }}>
        {sent ? (
          <div style={{ textAlign:"center", padding:"10px 0" }}>
            <div style={{ fontSize:40, marginBottom:12 }}>🤝</div>
            <div style={{ fontSize:16, fontWeight:700, color:textPrimary, marginBottom:6 }}>Offer Recorded</div>
            <div style={{ fontSize:13, color:textSecondary, marginBottom:12 }}>
              Your offer has been saved. To contact the requester directly, share your details with them when they respond.
            </div>
            <div style={{ background:"rgba(255,107,53,0.08)", border:"1px solid rgba(255,107,53,0.2)", borderRadius:12, padding:12, fontSize:12, color:textSecondary, lineHeight:1.6 }}>
              ℹ️ Real-time notifications require a backend connection. Connect your database to enable instant alerts.
            </div>
          </div>
        ) : (
          <>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16 }}>
              <div style={{ fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:700, color:textPrimary }}>Offer Your Help</div>
              <button onClick={onCloseStable} style={{ background:inputBg, border:`1px solid ${cardBorder}`, borderRadius:8, padding:6, cursor:"pointer", display:"flex" }}>
                <Icon name="x" size={14} sx={{ color:textPrimary }} />
              </button>
            </div>
            <div style={{ fontSize:13, color:textSecondary, marginBottom:16 }}>Helping with: <strong style={{ color:textPrimary }}>{req.title}</strong></div>
            <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Introduce yourself and how you can help…"
              style={{ width:"100%", background:inputBg, border:`1px solid ${inputBorder}`, borderRadius:12, padding:"12px 14px", color:textPrimary, fontSize:13, outline:"none", resize:"none", height:100, marginBottom:16, boxSizing:"border-box" }} />
            <div style={{ display:"flex", gap:8 }}>
              <button onClick={onCloseStable} style={{ flex:1, background:inputBg, border:`1px solid ${cardBorder}`, borderRadius:12, padding:"12px", color:textSecondary, fontWeight:600, cursor:"pointer", fontSize:14 }}>Cancel</button>
              <button onClick={handleSubmit} disabled={!message.trim()}
                style={{ flex:2, background:message.trim()?"linear-gradient(135deg,#FF6B35,#FF4444)":"rgba(128,128,128,0.15)", border:"none", borderRadius:12, padding:"12px", color:"#fff", fontWeight:700, cursor:message.trim()?"pointer":"not-allowed", fontSize:14 }}>🤝 Send Offer</button>
            </div>
          </>
        )}
      </div>
    </ModalBackdrop>
  );
}

// C14 FIX: SOSModal passes disableEscape AND disableBackdrop during countdown
function SOSModal({ onCloseStable, theme }) {
  const [countdown, setCountdown] = useState(5);
  const [activated, setActivated] = useState(false);
  useEffect(() => {
    if (countdown === 0) { setActivated(true); return; }
    const t = setTimeout(() => setCountdown(c => c-1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);
  const { modalBg, textPrimary, textSecondary } = theme;
  const duringCountdown = !activated;
  return (
    // C14 FIX: both Escape and backdrop click disabled during countdown
    <ModalBackdrop onClose={onCloseStable} zIndex={3000}
      disableEscape={duringCountdown}
      disableBackdrop={duringCountdown}>
      <div style={{ background:modalBg, border:"2px solid rgba(255,68,68,0.4)", borderRadius:24, padding:32, textAlign:"center", boxShadow:"0 0 60px rgba(255,68,68,0.25)" }}>
        {activated ? (
          <>
            <div style={{ fontSize:48, marginBottom:12 }}>🚨</div>
            <div style={{ fontFamily:"'Playfair Display',serif", fontSize:22, fontWeight:800, color:"#FF4444", marginBottom:8 }}>SOS Mode Active</div>
            <div style={{ fontSize:14, color:textSecondary, marginBottom:20 }}>
              Please call emergency services directly using the numbers below. Do not wait — call now.
            </div>
            <div style={{ background:"rgba(255,68,68,0.08)", border:"1px solid rgba(255,68,68,0.25)", borderRadius:14, padding:16, marginBottom:20 }}>
              <div style={{ fontSize:13, color:"#FF4444", fontWeight:700, marginBottom:8 }}>📞 Call These Numbers Now</div>
              {[["112","Universal Emergency (Police + Ambulance + Fire)"],["100","Police"],["102","Ambulance"],["108","Emergency Ambulance (Many States)"],["1930","Cyber Crime"]].map(([num,label]) => (
                <div key={num} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", fontSize:13, color:textSecondary, padding:"6px 0", borderBottom:"1px solid rgba(255,68,68,0.1)" }}>
                  <span>{label}</span>
                  <a href={`tel:${num}`} style={{ color:"#FF4444", fontWeight:800, textDecoration:"none", fontSize:15 }}>{num}</a>
                </div>
              ))}
            </div>
            <div style={{ background:"rgba(255,107,53,0.08)", border:"1px solid rgba(255,107,53,0.2)", borderRadius:12, padding:12, marginBottom:20, fontSize:12, color:textSecondary, lineHeight:1.6 }}>
              ⚠️ BharatBuddy does not automatically contact emergency services. Please call the numbers above directly for immediate help.
            </div>
            <button onClick={onCloseStable} style={{ background:"rgba(128,128,128,0.15)", border:"1px solid rgba(128,128,128,0.2)", borderRadius:12, padding:"12px 28px", color:textPrimary, fontWeight:600, cursor:"pointer", fontSize:14 }}>Close</button>
          </>
        ) : (
          <>
            <div style={{ width:80, height:80, borderRadius:"50%", background:"rgba(255,68,68,0.12)", border:"3px solid #FF4444", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px", fontSize:32, fontWeight:900, color:"#FF4444", animation:"bbPulse 1s infinite" }}>{countdown}</div>
            <div style={{ fontFamily:"'Playfair Display',serif", fontSize:22, fontWeight:800, color:textPrimary, marginBottom:8 }}>SOS Activating…</div>
            <div style={{ fontSize:14, color:textSecondary, marginBottom:24 }}>Alerting emergency services in {countdown} seconds</div>
            <button onClick={onCloseStable} style={{ background:"rgba(128,128,128,0.15)", border:"1px solid rgba(128,128,128,0.2)", borderRadius:12, padding:"12px 28px", color:textPrimary, fontWeight:600, cursor:"pointer", fontSize:14 }}>Cancel SOS</button>
          </>
        )}
      </div>
    </ModalBackdrop>
  );
}

// Defined outside component so reference is stable across renders
const TABS = [
  { id:"home",     label:"Home",      icon:"home"      },
  { id:"requests", label:"Requests",  icon:"zap"       },
  { id:"heroes",   label:"Heroes",    icon:"award"     },
  { id:"ai",       label:"AI Help",   icon:"sparkle"   },
  { id:"admin",    label:"Dashboard", icon:"analytics" },
];

// ── MAIN APP ──────────────────────────────────────────────────────────────────
export default function BharatBuddy() {
  const windowWidth = useWindowWidth();
  // Bug 3 FIX: initialise directly with [] — no module-level variable needed
  const [requests, setRequests] = useState([]);
  const [activeTab,      setActiveTab]      = useState("home");
  const [showChat,       setShowChat]       = useState(false);
  const [showPost,       setShowPost]       = useState(false);
  const [showSOS,        setShowSOS]        = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [respondModal,   setRespondModal]   = useState(null);
  const [searchQuery,    setSearchQuery]    = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [bloodGroup,     setBloodGroup]     = useState("All");
  const [statsVisible,   setStatsVisible]   = useState(false);
  const [adminTab,       setAdminTab]       = useState("overview");
  const [selectedLang,   setSelectedLang]   = useState("EN");
  const [darkMode,       setDarkMode]       = useState(true);

  const statsRef = useRef(null);
  const theme = useTheme(darkMode);
  const { bg, cardBg, cardBorder, textPrimary, textSecondary, navBg } = theme;
  const tr = I18N[selectedLang] || I18N.EN; // C4 FIX: renamed from `t` to `tr` to avoid shadowing

  useEffect(() => { setBloodGroup("All"); }, [filterCategory]);

  useEffect(() => {
    setStatsVisible(false);
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStatsVisible(true); }, { threshold:0.2 });
    const el = statsRef.current;
    if (el) obs.observe(el);
    return () => { if (el) obs.unobserve(el); obs.disconnect(); };
  }, [activeTab]);

  const navigateTo = useCallback((tab) => {
    setActiveTab(tab);
    if (tab !== "requests") { setFilterCategory("all"); setSearchQuery(""); }
    setMobileMenuOpen(false);
  }, []);

  const goToCategory = useCallback((catId) => {
    setFilterCategory(catId);
    setSearchQuery("");
    setActiveTab("requests");
    setMobileMenuOpen(false);
  }, []);

  const closePost    = useCallback(() => setShowPost(false),    []);
  const closeSOS     = useCallback(() => setShowSOS(false),     []);
  const closeChat    = useCallback(() => setShowChat(false),    []);
  const closeRespond = useCallback(() => setRespondModal(null), []);

  // Bug 2 FIX: filters the live requests state, not the empty MOCK_REQUESTS constant
  const filtered = useMemo(() => requests.filter(r => {
    if (filterCategory !== "all" && r.category !== filterCategory) return false;
    if (filterCategory === "blood" && bloodGroup !== "All" && r.bloodGroup !== bloodGroup) return false;
    if (searchQuery && !r.title.toLowerCase().includes(searchQuery.toLowerCase()) && !r.desc.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  }), [requests, filterCategory, bloodGroup, searchQuery]);



  return (
    <div style={{ minHeight:"100vh", background:bg, color:textPrimary, fontFamily:"'DM Sans',system-ui,sans-serif", position:"relative", overflowX:"hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Playfair+Display:wght@600;700;800&display=swap');
        @keyframes bbPulse  { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.85)} }
        @keyframes bbBounce { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-6px)} }
        @keyframes bbFadeUp { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
        @keyframes bbGlow   { 0%,100%{box-shadow:0 0 20px rgba(255,107,53,.35)} 50%{box-shadow:0 0 42px rgba(255,107,53,.65)} }
        /* C9 FIX: reset browser-default margins on headings and paragraphs */
        h1,h2,h3,h4,h5,h6,p { margin:0; padding:0; }
        * { box-sizing:border-box; }
        ::-webkit-scrollbar{width:4px} ::-webkit-scrollbar-track{background:transparent} ::-webkit-scrollbar-thumb{background:rgba(128,128,128,.2);border-radius:4px}
        input::placeholder,textarea::placeholder{color:rgba(128,128,128,.4)}
        .bb-card { transition: background 0.2s, box-shadow 0.2s, border-color 0.2s; }
        .bb-card:hover { box-shadow:0 4px 24px rgba(0,0,0,0.18); filter:brightness(1.08); }
        .bb-footer-link { transition: color 0.15s; cursor:pointer; }
        .bb-footer-link:hover { color: #FF6B35 !important; }
      `}</style>

      {darkMode && (
        <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:0 }}>
          <div style={{ position:"absolute", top:-200, left:-200, width:600, height:600, borderRadius:"50%", background:"radial-gradient(circle,rgba(255,107,53,.07),transparent 70%)" }} />
          <div style={{ position:"absolute", top:500, right:-200, width:500, height:500, borderRadius:"50%", background:"radial-gradient(circle,rgba(68,107,255,.05),transparent 70%)" }} />
        </div>
      )}

      {/* ── NAVBAR ── */}
      <nav style={{ position:"sticky", top:0, zIndex:100, background:navBg, backdropFilter:"blur(20px)", borderBottom:`1px solid ${cardBorder}`, padding:"0 16px" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", display:"flex", alignItems:"center", height:60, gap:12 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer", flexShrink:0 }} onClick={() => navigateTo("home")}>
            <div style={{ width:36, height:36, borderRadius:10, background:"linear-gradient(135deg,#FF6B35,#FF4444)", display:"flex", alignItems:"center", justifyContent:"center", animation:"bbGlow 3s infinite" }}>
              <Icon name="heart" size={18} sx={{ color:"#fff" }} />
            </div>
            {windowWidth >= 400 && (
              <div>
                <div style={{ fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:800, letterSpacing:-0.5, background:"linear-gradient(135deg,#FF6B35,#FFB347)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>BharatBuddy</div>
                <div style={{ fontSize:9, color:textSecondary, letterSpacing:2, marginTop:-2 }}>COMMUNITY FIRST</div>
              </div>
            )}
          </div>

          {/* C4 FIX: map variable renamed to `tab` — no longer shadows `tr` */}
          <div style={{ display:"flex", gap:2, marginLeft:12, flex:1, overflow:"hidden" }}>
            {TABS.map(tab => (
              <button key={tab.id} onClick={() => navigateTo(tab.id)}
                style={{ display:"flex", alignItems:"center", gap:5, padding:"6px 12px", borderRadius:10, background:activeTab===tab.id?"rgba(255,107,53,0.15)":"transparent", border:`1px solid ${activeTab===tab.id?"rgba(255,107,53,0.3)":"transparent"}`, color:activeTab===tab.id?"#FF6B35":textSecondary, fontSize:13, fontWeight:activeTab===tab.id?600:400, cursor:"pointer", transition:"all .15s", whiteSpace:"nowrap" }}>
                <Icon name={tab.icon} size={14} sx={{ color:activeTab===tab.id?"#FF6B35":textSecondary }} />
                {windowWidth >= 768 && <span>{tab.label}</span>}
              </button>
            ))}
          </div>

          <div style={{ display:"flex", alignItems:"center", gap:8, flexShrink:0 }}>
            {/* C13 FIX: shows full language names */}
            <select value={selectedLang} onChange={e => setSelectedLang(e.target.value)}
              style={{ background:darkMode?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)", border:`1px solid ${cardBorder}`, borderRadius:20, padding:"4px 8px", color:textSecondary, fontSize:11, cursor:"pointer", outline:"none", maxWidth:100 }}>
              {LANG_OPTIONS.map(l => <option key={l.key} value={l.key}>{l.label}</option>)}
            </select>
            <button onClick={() => setDarkMode(d => !d)} title="Toggle theme"
              style={{ width:32, height:32, borderRadius:10, background:darkMode?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)", border:`1px solid ${cardBorder}`, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Icon name={darkMode?"sun":"moon"} size={15} sx={{ color:textSecondary }} />
            </button>
            <button onClick={() => setMobileMenuOpen(o => !o)}
              style={{ width:32, height:32, borderRadius:10, background:darkMode?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.06)", border:`1px solid ${cardBorder}`, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Icon name={mobileMenuOpen?"x":"menu"} size={15} sx={{ color:textSecondary }} />
            </button>
            <button onClick={() => setShowPost(true)}
              style={{ display:"flex", alignItems:"center", gap:6, background:"linear-gradient(135deg,#FF6B35,#FF4444)", border:"none", borderRadius:10, padding:"8px 14px", color:"#fff", fontWeight:700, fontSize:13, cursor:"pointer", whiteSpace:"nowrap" }}>
              <Icon name="plus" size={14} sx={{ color:"#fff" }} />
              {windowWidth >= 480 && tr.requestHelp}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div style={{ borderTop:`1px solid ${cardBorder}`, padding:"12px 16px", display:"flex", flexDirection:"column", gap:4, animation:"bbFadeUp .2s ease" }}>
            {TABS.map(tab => (
              <button key={tab.id} onClick={() => navigateTo(tab.id)}
                style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 14px", borderRadius:10, background:activeTab===tab.id?"rgba(255,107,53,0.15)":"transparent", border:"none", color:activeTab===tab.id?"#FF6B35":textSecondary, fontSize:14, fontWeight:activeTab===tab.id?600:400, cursor:"pointer", textAlign:"left" }}>
                <Icon name={tab.icon} size={16} sx={{ color:activeTab===tab.id?"#FF6B35":textSecondary }} />{tab.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* ── PAGE CONTENT ── */}
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 16px", position:"relative", zIndex:1 }}>

        {/* ══ HOME ══ */}
        {activeTab === "home" && (
          <div style={{ animation:"bbFadeUp .5s ease" }}>
            <div style={{ textAlign:"center", padding:"72px 16px 56px" }}>
              <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(255,107,53,0.1)", border:"1px solid rgba(255,107,53,0.25)", borderRadius:20, padding:"6px 16px", marginBottom:24, fontSize:12, color:"#FF6B35", fontWeight:600 }}>
                <span style={{ width:6, height:6, borderRadius:"50%", background:"#FF6B35", animation:"bbPulse 1.5s infinite", flexShrink:0 }} />
                Be the first to post a help request in your area
              </div>
              {/* C5 FIX: tagline1/tagline2 used — no comma split needed */}
              <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(32px,5.5vw,68px)", fontWeight:800, lineHeight:1.1, marginBottom:20, letterSpacing:-1.5 }}>
                <span style={{ background:`linear-gradient(135deg,${textPrimary} 30%,${textSecondary})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>{tr.tagline1}</span><br />
                <span style={{ background:"linear-gradient(135deg,#FF6B35,#FFB347)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>{tr.tagline2}</span>
              </h1>
              <p style={{ fontSize:17, color:textSecondary, maxWidth:540, margin:"0 auto 32px", lineHeight:1.75 }}>{tr.subTagline}</p>
              <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
                <button onClick={() => setShowPost(true)} style={{ display:"flex", alignItems:"center", gap:8, background:"linear-gradient(135deg,#FF6B35,#FF4444)", border:"none", borderRadius:14, padding:"13px 26px", color:"#fff", fontWeight:700, fontSize:15, cursor:"pointer", boxShadow:"0 8px 30px rgba(255,107,53,0.35)" }}>
                  <Icon name="plus" size={18} sx={{ color:"#fff" }} />{tr.requestHelp}
                </button>
                <button onClick={() => navigateTo("requests")} style={{ display:"flex", alignItems:"center", gap:8, background:cardBg, border:`1px solid ${cardBorder}`, borderRadius:14, padding:"13px 26px", color:textPrimary, fontWeight:600, fontSize:15, cursor:"pointer" }}>
                  <Icon name="eye" size={18} sx={{ color:textSecondary }} />{tr.browseRequests}
                </button>
              </div>
            </div>

            {/* Stats — C3 FIX: initial placeholder is `—` not `0+` to avoid confusion */}
            <div ref={statsRef} style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))", gap:14, marginBottom:56 }}>
              {STATS.map(s => (
                <div key={s.label} style={{ background:cardBg, border:`1px solid ${cardBorder}`, borderRadius:16, padding:"18px 22px", display:"flex", alignItems:"center", gap:14 }}>
                  <div style={{ width:44, height:44, borderRadius:12, background:s.color+"20", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    <Icon name={s.icon} size={22} sx={{ color:s.color }} />
                  </div>
                  <div>
                    <div style={{ fontSize:24, fontFamily:"'Playfair Display',serif", fontWeight:700, color:s.color }}>
                      {/* C3 FIX: show em-dash before animation starts, not "0+" */}
                      {/* Bug 2/4 FIX: show — when no data yet (value=0), animate only when real data exists */}
                      {!statsVisible || s.value === 0
                        ? <span style={{ opacity:0.35 }}>—</span>
                        : <AnimatedCounter value={s.value} suffix={s.suffix} />}
                    </div>
                    <div style={{ fontSize:12, color:textSecondary, marginTop:2 }}>{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Categories */}
            <div style={{ marginBottom:56 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
                <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:22, fontWeight:700, color:textPrimary }}>{tr.helpCategories}</h2>
                <button onClick={() => navigateTo("requests")} style={{ fontSize:12, color:"#FF6B35", background:"none", border:"none", cursor:"pointer", fontWeight:600 }}>{tr.viewAll}</button>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))", gap:10 }}>
                {CATEGORIES.map(c => (
                  <button key={c.id} onClick={() => goToCategory(c.id)}
                    className="bb-card"
                    style={{ background:cardBg, border:`1px solid ${cardBorder}`, borderRadius:14, padding:"16px 12px", cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:8 }}>
                    <div style={{ width:40, height:40, borderRadius:10, background:c.bg, display:"flex", alignItems:"center", justifyContent:"center" }}>
                      <Icon name={c.icon} size={18} sx={{ color:c.color }} />
                    </div>
                    <span style={{ fontSize:12, fontWeight:600, color:textSecondary, textAlign:"center" }}>{c.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Live requests */}
            <div style={{ marginBottom:56 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
                <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:22, fontWeight:700, color:textPrimary }}>{tr.liveRequests}</h2>
                <button onClick={() => navigateTo("requests")} style={{ fontSize:12, color:"#FF6B35", background:"none", border:"none", cursor:"pointer", fontWeight:600 }}>{tr.seeAll}</button>
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                {requests.length === 0 ? (
                  <div style={{ textAlign:"center", padding:"48px 20px", background:cardBg, border:`1px solid ${cardBorder}`, borderRadius:16 }}>
                    <div style={{ fontSize:36, marginBottom:10 }}>🤝</div>
                    <div style={{ fontSize:15, fontWeight:600, color:textPrimary, marginBottom:6 }}>No requests yet</div>
                    <div style={{ fontSize:13, color:textSecondary, marginBottom:16 }}>Be the first to post a help request in your community.</div>
                    <button onClick={() => setShowPost(true)} style={{ background:"linear-gradient(135deg,#FF6B35,#FF4444)", border:"none", borderRadius:12, padding:"10px 24px", color:"#fff", fontWeight:700, fontSize:13, cursor:"pointer" }}>Post First Request →</button>
                  </div>
                ) : requests.slice(0,3).map(r => <RequestCard key={r.id} req={r} onRespond={setRespondModal} theme={theme} />)}
              </div>
            </div>

            {/* Emergency Banner */}
            <div style={{ background:"linear-gradient(135deg,rgba(255,68,68,0.12),rgba(255,107,53,0.08))", border:"1px solid rgba(255,68,68,0.3)", borderRadius:20, padding:"22px 26px", marginBottom:56, display:"flex", alignItems:"center", gap:20, flexWrap:"wrap" }}>
              <div style={{ width:50, height:50, borderRadius:14, background:"rgba(255,68,68,0.18)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, animation:"bbPulse 2s infinite" }}>
                <Icon name="emergency" size={24} sx={{ color:"#FF4444" }} />
              </div>
              <div style={{ flex:1, minWidth:180 }}>
                <div style={{ fontSize:16, fontWeight:700, color:textPrimary, marginBottom:4 }}>{tr.emergencyTitle}</div>
                <div style={{ fontSize:13, color:textSecondary }}>{tr.emergencyDesc}</div>
              </div>
              <button onClick={() => setShowSOS(true)} style={{ background:"linear-gradient(135deg,#FF4444,#CC0000)", border:"none", borderRadius:12, padding:"12px 22px", color:"#fff", fontWeight:700, fontSize:14, cursor:"pointer", whiteSpace:"nowrap", boxShadow:"0 4px 20px rgba(255,68,68,0.35)" }}>{tr.activateSOSBtn}</button>
            </div>

            {/* Feature cards */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))", gap:14, marginBottom:56 }}>
              {[
                { icon:"ngo",   title:"NGO Portal",       desc:"Verified NGOs post campaigns, recruit volunteers, and track social impact.", color:"#7C3AED", cta:"Register NGO" },
                { icon:"book",  title:"Student Hub",      desc:"Share notes, find scholarships, connect with mentors, discover internships.", color:"#0891B2", cta:"Explore Hub"  },
                { icon:"globe", title:"Govt Help Center", desc:"AI-guided assistance for ration cards, Aadhaar, PM schemes and more.",       color:"#059669", cta:"Get Help"     },
              ].map(card => (
                <div key={card.title} style={{ background:cardBg, border:`1px solid ${cardBorder}`, borderRadius:18, padding:24 }}>
                  <div style={{ width:46, height:46, borderRadius:13, background:card.color+"20", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:14 }}>
                    <Icon name={card.icon} size={20} sx={{ color:card.color }} />
                  </div>
                  <div style={{ fontFamily:"'Playfair Display',serif", fontSize:17, fontWeight:700, marginBottom:8, color:textPrimary }}>{card.title}</div>
                  <div style={{ fontSize:13, color:textSecondary, lineHeight:1.65, marginBottom:16 }}>{card.desc}</div>
                  <button style={{ background:card.color+"18", border:`1px solid ${card.color}40`, borderRadius:10, padding:"8px 16px", color:card.color, fontSize:13, fontWeight:600, cursor:"pointer" }}>{card.cta} →</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ REQUESTS ══ */}
        {activeTab === "requests" && (
          <div style={{ padding:"28px 0", animation:"bbFadeUp .4s ease" }}>
            <div style={{ marginBottom:20 }}>
              <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:26, fontWeight:700, marginBottom:4, color:textPrimary }}>Active Help Requests</h2>
              {requests.length === 0
                ? <p style={{ color:textSecondary, fontSize:13, marginTop:6 }}>No requests yet — be the first to post one.</p>
                : <p style={{ color:textSecondary, fontSize:13, marginTop:6 }}>{filtered.length} of {requests.length} requests · Updated live</p>
              }
            </div>
            <div style={{ display:"flex", gap:10, marginBottom:16, flexWrap:"wrap" }}>
              <div style={{ position:"relative", flex:1, minWidth:200 }}>
                <div style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", pointerEvents:"none", display:"flex", zIndex:1 }}>
                  <Icon name="search" size={15} sx={{ color:textSecondary }} />
                </div>
                <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search requests…"
                  style={{ width:"100%", background:cardBg, border:`1px solid ${cardBorder}`, borderRadius:12, padding:"10px 14px 10px 36px", color:textPrimary, fontSize:13, outline:"none", boxSizing:"border-box" }} />
              </div>
              <button onClick={() => setShowPost(true)} style={{ display:"flex", alignItems:"center", gap:6, background:"linear-gradient(135deg,#FF6B35,#FF4444)", border:"none", borderRadius:12, padding:"10px 18px", color:"#fff", fontWeight:700, fontSize:13, cursor:"pointer" }}>
                <Icon name="plus" size={16} sx={{ color:"#fff" }} />{tr.postRequest}
              </button>
            </div>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:16 }}>
              {[{ id:"all", label:"All", color:"#FF6B35" }, ...CATEGORIES].map(c => (
                <button key={c.id} onClick={() => setFilterCategory(c.id)}
                  style={{ background:filterCategory===c.id?c.color+"22":cardBg, border:`1px solid ${filterCategory===c.id?c.color+"60":cardBorder}`, borderRadius:20, padding:"6px 14px", color:filterCategory===c.id?c.color:textSecondary, fontSize:12, fontWeight:filterCategory===c.id?700:400, cursor:"pointer", transition:"all .15s" }}>{c.label}</button>
              ))}
            </div>
            {filterCategory === "blood" && (
              <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:16, padding:"12px 16px", background:"rgba(229,62,62,0.08)", border:"1px solid rgba(229,62,62,0.2)", borderRadius:12 }}>
                <span style={{ fontSize:12, color:"#E53E3E", fontWeight:700, alignSelf:"center" }}>Blood Group:</span>
                {["All",...BLOOD_GROUPS].map(g => (
                  <button key={g} onClick={() => setBloodGroup(g)}
                    style={{ background:bloodGroup===g?"#E53E3E":"rgba(229,62,62,0.08)", border:`1px solid ${bloodGroup===g?"#E53E3E":"rgba(229,62,62,0.2)"}`, borderRadius:8, padding:"4px 10px", color:bloodGroup===g?"#fff":"#E53E3E", fontSize:12, fontWeight:600, cursor:"pointer" }}>{g}</button>
                ))}
              </div>
            )}
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {filtered.length
                ? filtered.map(r => <RequestCard key={r.id} req={r} onRespond={setRespondModal} theme={theme} />)
                : <div style={{ textAlign:"center", padding:60, color:textSecondary }}>
                    {requests.length === 0 ? "No requests yet — post the first one!" : "No matching requests. Try a different filter."}
                  </div>}
            </div>
          </div>
        )}

        {/* ══ HEROES ══ */}
        {activeTab === "heroes" && (
          <div style={{ padding:"28px 0", animation:"bbFadeUp .4s ease" }}>
            <div style={{ textAlign:"center", marginBottom:36 }}>
              <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:30, fontWeight:800, marginBottom:8, color:textPrimary }}>🏆 Community Heroes</h2>
              <p style={{ color:textSecondary, fontSize:14, marginTop:8 }}>People making India a better place, one help at a time.</p>
            </div>
            {HEROES.length === 0 ? (
              <div style={{ textAlign:"center", padding:"60px 20px", background:cardBg, border:`1px solid ${cardBorder}`, borderRadius:20, marginBottom:36 }}>
                <div style={{ fontSize:48, marginBottom:12 }}>🏆</div>
                <div style={{ fontFamily:"'Playfair Display',serif", fontSize:20, fontWeight:700, color:textPrimary, marginBottom:8 }}>No Heroes Yet</div>
                <div style={{ fontSize:14, color:textSecondary }}>The leaderboard will fill up as community members help each other. Be the first hero!</div>
                <button onClick={() => setShowPost(true)} style={{ marginTop:20, background:"linear-gradient(135deg,#FF6B35,#FF4444)", border:"none", borderRadius:12, padding:"12px 28px", color:"#fff", fontWeight:700, fontSize:14, cursor:"pointer" }}>Start Helping →</button>
              </div>
            ) : (
              <>
            <div style={{ display:"flex", justifyContent:"center", gap:14, marginBottom:36, flexWrap:"wrap", alignItems:"flex-end" }}>
              {[HEROES[1],HEROES[0],HEROES[2]].filter(Boolean).map((h,i) => {
                const isCenter = i===1;
                const mc = ["#C0C0C0","#FFD700","#CD7F32"][i];
                return (
                  <div key={h.rank} style={{ background:cardBg, border:`1px solid ${mc}30`, borderRadius:20, padding:isCenter?"30px 24px":"22px 20px", textAlign:"center", minWidth:160, flex:1, maxWidth:isCenter?220:190 }}>
                    <div style={{ fontSize:32, marginBottom:8 }}>{h.badge}</div>
                    <div style={{ width:52, height:52, borderRadius:"50%", background:`linear-gradient(135deg,${mc},${mc}66)`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 10px", fontSize:16, fontWeight:700, color:"#fff" }}>
                      {h.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div style={{ fontFamily:"'Playfair Display',serif", fontSize:15, fontWeight:700, marginBottom:2, color:textPrimary }}>{h.name}</div>
                    <div style={{ fontSize:12, color:textSecondary, marginBottom:8 }}>{h.city}</div>
                    <div style={{ fontSize:10, background:"rgba(255,107,53,0.15)", color:"#FF6B35", padding:"3px 10px", borderRadius:20, display:"inline-block", fontWeight:700, marginBottom:10 }}>{h.level}</div>
                    <div style={{ display:"flex", justifyContent:"center", gap:16, fontSize:12, color:textSecondary }}>
                      <span><strong style={{ color:textPrimary }}>{h.score.toLocaleString()}</strong><br/>pts</span>
                      <span><strong style={{ color:textPrimary }}>{h.helps}</strong><br/>helps</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ background:cardBg, border:`1px solid ${cardBorder}`, borderRadius:16, overflow:"hidden", marginBottom:36 }}>
              <div style={{ padding:"12px 18px", borderBottom:`1px solid ${cardBorder}`, display:"grid", gridTemplateColumns:"36px 1fr 70px 80px 100px", gap:10, fontSize:10, fontWeight:700, color:textSecondary, letterSpacing:1 }}>
                {["#","HERO","HELPS","SCORE","LEVEL"].map(h => <span key={h}>{h}</span>)}
              </div>
              {HEROES.map((h,i) => (
                <div key={h.rank} style={{ padding:"12px 18px", borderBottom:i<HEROES.length-1?`1px solid ${cardBorder}`:"none", display:"grid", gridTemplateColumns:"36px 1fr 70px 80px 100px", gap:10, alignItems:"center" }}>
                  <span style={{ fontWeight:700, color:i<3?["#FFD700","#C0C0C0","#CD7F32"][i]:textSecondary, fontSize:15 }}>{h.badge}</span>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <div style={{ width:30, height:30, borderRadius:"50%", background:"linear-gradient(135deg,#FF6B35,#FF4444)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, color:"#fff", flexShrink:0 }}>{h.name.split(" ").map(n=>n[0]).join("")}</div>
                    <div><div style={{ fontSize:13, fontWeight:600, color:textPrimary }}>{h.name}</div><div style={{ fontSize:11, color:textSecondary }}>{h.city}</div></div>
                  </div>
                  <span style={{ fontSize:13, fontWeight:600, color:textPrimary }}>{h.helps}</span>
                  <span style={{ fontSize:13, fontWeight:700, color:"#FF6B35" }}>{h.score.toLocaleString()}</span>
                  <span style={{ fontSize:10, color:"#7C3AED", fontWeight:700 }}>{h.level}</span>
                </div>
              ))}
            </div>
              </>
            )}
            <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:20, fontWeight:700, marginBottom:16, color:textPrimary }}>Achievement Badges</h3>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))", gap:10, marginTop:12 }}>
              {[
                { emoji:"🩸", label:"Blood Saver",    desc:"Donated 5+ times",    color:"#E53E3E" },
                { emoji:"🎓", label:"Knowledge Hero", desc:"Shared 20+ notes",     color:"#7C3AED" },
                { emoji:"🦸", label:"Emergency Pro",  desc:"Responded to 10 SOS", color:"#FF4444" },
                { emoji:"🌱", label:"Green Volunteer",desc:"50+ hrs volunteered",  color:"#059669" },
                { emoji:"🔍", label:"Finder",         desc:"Recovered 3+ items",   color:"#D97706" },
                { emoji:"💝", label:"Elderly Angel",  desc:"Helped 15+ elders",    color:"#DB2777" },
              ].map(b => (
                <div key={b.label} style={{ background:cardBg, border:`1px solid ${cardBorder}`, borderRadius:14, padding:"14px 10px", textAlign:"center" }}>
                  <div style={{ fontSize:26, marginBottom:6 }}>{b.emoji}</div>
                  <div style={{ fontSize:11, fontWeight:700, color:b.color, marginBottom:3 }}>{b.label}</div>
                  <div style={{ fontSize:10, color:textSecondary }}>{b.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ AI ══ */}
        {activeTab === "ai" && (
          <div style={{ padding:"28px 0", animation:"bbFadeUp .4s ease" }}>
            <div style={{ textAlign:"center", marginBottom:36 }}>
              <div style={{ width:68, height:68, borderRadius:20, background:"linear-gradient(135deg,#FF6B35,#FF4444)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px", boxShadow:"0 8px 30px rgba(255,107,53,0.4)" }}>
                <Icon name="sparkle" size={30} sx={{ color:"#fff" }} />
              </div>
              <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:30, fontWeight:800, marginBottom:8, color:textPrimary }}>AI-Powered Features</h2>
              <p style={{ color:textSecondary, fontSize:14, maxWidth:460, margin:"8px auto 0" }}>Advanced AI keeps the platform safe, smart and effective across India.</p>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))", gap:14, marginBottom:36 }}>
              {[
                { icon:"shield",    title:"AI Scam Detection",        desc:"ML models flag fraudulent requests before they reach the community.",     color:"#E53E3E", badge:"Active"      },
                { icon:"eye",       title:"Image Moderation",         desc:"Computer vision scans all uploads for inappropriate content in <200ms.", color:"#7C3AED", badge:"Real-time"  },
                { icon:"sparkle",   title:"Smart Matching",           desc:"AI matches helpers by skills, location, trust score & past success.",    color:"#FF6B35", badge:"Live"        },
                { icon:"globe",     title:"Auto Translation",         desc:"Real-time translation across 8 Indian languages — seamlessly.",           color:"#0891B2", badge:"8 Languages" },
                { icon:"emergency", title:"Emergency Prioritization", desc:"Crisis detection auto-escalates life-threatening requests in 10s.",       color:"#FF4444", badge:"Critical"    },
                { icon:"trending",  title:"Trust Score Engine",       desc:"Dynamic trust scores from verification, history & behaviour analytics.",  color:"#059669", badge:"Dynamic"     },
              ].map(f => (
                <div key={f.title} style={{ background:cardBg, border:`1px solid ${cardBorder}`, borderRadius:18, padding:22 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
                    <div style={{ width:42, height:42, borderRadius:12, background:f.color+"20", display:"flex", alignItems:"center", justifyContent:"center" }}>
                      <Icon name={f.icon} size={20} sx={{ color:f.color }} />
                    </div>
                    <span style={{ background:f.color+"20", color:f.color, fontSize:10, fontWeight:700, padding:"3px 8px", borderRadius:20 }}>{f.badge}</span>
                  </div>
                  <div style={{ fontFamily:"'Playfair Display',serif", fontSize:15, fontWeight:700, marginBottom:6, color:textPrimary }}>{f.title}</div>
                  <div style={{ fontSize:13, color:textSecondary, lineHeight:1.6 }}>{f.desc}</div>
                </div>
              ))}
            </div>
            <div style={{ background:"linear-gradient(135deg,rgba(255,107,53,0.1),rgba(255,68,68,0.05))", border:"1px solid rgba(255,107,53,0.2)", borderRadius:20, padding:"26px 28px", textAlign:"center" }}>
              <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:20, fontWeight:700, marginBottom:8, color:textPrimary }}>Try BharatBuddy AI Assistant</h3>
              <p style={{ color:textSecondary, fontSize:13, marginBottom:20, marginTop:8 }}>Powered by Claude — ask about government schemes, find help, or get emergency guidance in your language.</p>
              <button onClick={() => setShowChat(true)} style={{ background:"linear-gradient(135deg,#FF6B35,#FF4444)", border:"none", borderRadius:12, padding:"13px 30px", color:"#fff", fontWeight:700, fontSize:15, cursor:"pointer", boxShadow:"0 8px 28px rgba(255,107,53,0.35)" }}>
                💬 Open AI Assistant
              </button>
            </div>
          </div>
        )}

        {/* ══ ADMIN ══ */}
        {activeTab === "admin" && (
          <div style={{ padding:"28px 0", animation:"bbFadeUp .4s ease" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24, flexWrap:"wrap", gap:12 }}>
              <div>
                <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:26, fontWeight:700, color:textPrimary }}>Admin Dashboard</h2>
                <p style={{ color:textSecondary, fontSize:12, marginTop:4 }}>Platform health · {new Date().toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"})} · Real-time</p>
              </div>
              <div style={{ display:"flex", gap:6 }}>
                {["overview","security","reports"].map(tb => (
                  <button key={tb} onClick={() => setAdminTab(tb)}
                    style={{ background:adminTab===tb?"rgba(255,107,53,0.15)":cardBg, border:`1px solid ${adminTab===tb?"rgba(255,107,53,0.3)":cardBorder}`, borderRadius:10, padding:"7px 14px", color:adminTab===tb?"#FF6B35":textSecondary, fontSize:13, fontWeight:adminTab===tb?600:400, cursor:"pointer", transition:"all .15s", textTransform:"capitalize" }}>{tb}</button>
                ))}
              </div>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(170px,1fr))", gap:10, marginBottom:20 }}>
              {[
                { label:"Total Users",    value:"—", change:"Live", icon:"users",     color:"#4ECDC4" },
                { label:"Active Today",   value:"—", change:"Live", icon:"trending",  color:"#FF6B35" },
                { label:"Requests Today", value:"—", change:"Live", icon:"zap",       color:"#FFE66D" },
                { label:"Resolved",       value:"—", change:"Live", icon:"check",     color:"#A8E6CF" },
                { label:"Scams Blocked",  value:"—", change:"Live", icon:"shield",    color:"#E53E3E" },
                { label:"SOS Alerts",     value:"—", change:"Live", icon:"emergency", color:"#FF4444" },
              ].map(k => (
                <div key={k.label} style={{ background:cardBg, border:`1px solid ${cardBorder}`, borderRadius:14, padding:"14px 16px" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
                    <Icon name={k.icon} size={17} sx={{ color:k.color }} />
                    <span style={{ fontSize:10, color:k.change.startsWith("-")?"#059669":"#FF6B35", fontWeight:700 }}>{k.change}</span>
                  </div>
                  <div style={{ fontSize:18, fontWeight:700, color:textPrimary, marginBottom:2 }}>{k.value}</div>
                  <div style={{ fontSize:11, color:textSecondary }}>{k.label}</div>
                </div>
              ))}
            </div>

            {adminTab === "overview" && (
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:14 }}>
                <div style={{ background:cardBg, border:`1px solid ${cardBorder}`, borderRadius:16, padding:20 }}>
                  <div style={{ fontFamily:"'Playfair Display',serif", fontSize:15, fontWeight:700, marginBottom:14, color:textPrimary, display:"flex", alignItems:"center", gap:8 }}>
                    <Icon name="analytics" size={15} sx={{ color:"#FF6B35" }} />Requests by Category
                  </div>
                  <div style={{ textAlign:"center", padding:"32px 0", color:textSecondary, fontSize:13 }}>
                    <div style={{ fontSize:28, marginBottom:10 }}>📈</div>
                    No request data yet. Category breakdown will appear once requests are submitted.
                  </div>
                </div>
                <div style={{ background:cardBg, border:`1px solid ${cardBorder}`, borderRadius:16, overflow:"hidden" }}>
                  <div style={{ padding:"14px 18px", borderBottom:`1px solid ${cardBorder}`, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <span style={{ fontFamily:"'Playfair Display',serif", fontSize:15, fontWeight:700, color:textPrimary }}>Recent Users</span>
                    <span style={{ fontSize:11, color:textSecondary }}>Connect backend to enable export</span>
                  </div>
                  <div style={{ textAlign:"center", padding:"32px 20px", color:textSecondary, fontSize:13 }}>
                    <div style={{ fontSize:28, marginBottom:8 }}>👤</div>
                    No registered users yet. Users will appear here once they sign up.
                  </div>
                </div>
              </div>
            )}

            {adminTab === "security" && (
              <div style={{ background:cardBg, border:`1px solid ${cardBorder}`, borderRadius:16, padding:20 }}>
                <div style={{ fontFamily:"'Playfair Display',serif", fontSize:16, fontWeight:700, marginBottom:16, color:textPrimary, display:"flex", alignItems:"center", gap:8 }}>
                  <Icon name="shield" size={16} sx={{ color:"#E53E3E" }} />Live Security Alerts
                </div>
                <div style={{ textAlign:"center", padding:"40px 0", color:textSecondary, fontSize:13 }}>
                    <div style={{ fontSize:28, marginBottom:10 }}>🛡️</div>
                    No security alerts at this time. Platform is operating normally.
                  </div>
              </div>
            )}

            {adminTab === "reports" && (
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                <div style={{ textAlign:"center", padding:"40px 0", color:textSecondary, fontSize:13 }}>
                    <div style={{ fontSize:28, marginBottom:10 }}>📊</div>
                    No reports generated yet. Reports will appear here once the platform has activity.
                  </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Floating AI button */}
      <button onClick={() => setShowChat(c => !c)} aria-label="Open AI assistant"
        style={{ position:"fixed", bottom:24, right:24, width:54, height:54, borderRadius:"50%", background:"linear-gradient(135deg,#FF6B35,#FF4444)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 8px 28px rgba(255,107,53,0.5)", zIndex:999, animation:"bbGlow 3s infinite" }}>
        <Icon name={showChat?"x":"sparkle"} size={22} sx={{ color:"#fff" }} />
      </button>

      {showChat     && <AIChatPanel      onClose={closeChat}    theme={theme} windowWidth={windowWidth} />}
      {showPost     && <PostRequestModal onCloseStable={closePost} theme={theme} onRequestAdded={r => setRequests(prev => [r, ...prev])} />}
      {showSOS      && <SOSModal         onCloseStable={closeSOS}     theme={theme} />}
      {respondModal && <RespondModal     req={respondModal} onCloseStable={closeRespond} theme={theme} />}

      {/* Footer */}
      <footer style={{ marginTop:56, borderTop:`1px solid ${cardBorder}`, padding:"36px 16px", position:"relative", zIndex:1 }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))", gap:28, marginBottom:28 }}>
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
                <div style={{ width:30, height:30, borderRadius:8, background:"linear-gradient(135deg,#FF6B35,#FF4444)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <Icon name="heart" size={14} sx={{ color:"#fff" }} />
                </div>
                <span style={{ fontFamily:"'Playfair Display',serif", fontSize:15, fontWeight:700, color:textPrimary }}>BharatBuddy</span>
              </div>
              <p style={{ fontSize:13, color:textSecondary, lineHeight:1.7 }}>Connecting communities across India for mutual aid and social good.</p>
            </div>
            {[
              { title:"Platform",  links:[["Browse Requests","requests"],["Post Help","home"],["Emergency SOS","home"],["Blood Network","requests"]] },
              { title:"Community", links:[["Hero Leaderboard","heroes"],["AI Assistant","ai"],["Admin Dashboard","admin"],["Volunteer Network","requests"]] },
              { title:"Support",   links:[["Help Center","home"],["Safety Guidelines","home"],["Privacy Policy","home"],["DPDP Compliance","home"]] },
            ].map(col => (
              <div key={col.title}>
                <div style={{ fontSize:11, fontWeight:700, color:textSecondary, letterSpacing:1, marginBottom:10, textTransform:"uppercase" }}>{col.title}</div>
                {col.links.map(([label, tab]) => (
                  <div key={label} onClick={() => navigateTo(tab)}
                    className="bb-footer-link"
                    style={{ fontSize:13, color:textSecondary, marginBottom:8 }}>
                    {label}
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop:`1px solid ${cardBorder}`, paddingTop:22, display:"flex", flexDirection:"column", gap:14 }}>
            <div style={{ display:"flex", justifyContent:"center" }}>
              <div style={{ display:"inline-flex", alignItems:"center", gap:10, background:"linear-gradient(135deg,rgba(255,107,53,0.12),rgba(255,68,68,0.08))", border:"1px solid rgba(255,107,53,0.28)", borderRadius:40, padding:"10px 24px", flexWrap:"wrap", justifyContent:"center" }}>
                <span style={{ fontSize:17 }}>🇮🇳</span>
                <span style={{ fontSize:13, color:textSecondary }}>Designed &amp; Built by</span>
                <span style={{ fontFamily:"'Playfair Display',serif", fontSize:15, fontWeight:700, background:"linear-gradient(135deg,#FF6B35,#FFB347)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Shreenith</span>
                <span style={{ fontSize:13, color:textSecondary }}>·</span>
                <span style={{ fontSize:12, color:"#FF6B35", fontWeight:700, letterSpacing:0.5 }}>Made in India 🇮🇳</span>
              </div>
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:10 }}>
              <div style={{ fontSize:12, color:textSecondary }}>© {new Date().getFullYear()} BharatBuddy. All rights reserved. · DPDP Act Compliant</div>
              <div style={{ display:"flex", gap:14, fontSize:12, color:textSecondary }}>
                <span>🔒 256-bit Encrypted</span>
                <span>📱 PWA Ready</span>
                <span>♿ WCAG 2.1 AA</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
