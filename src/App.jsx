import React, { useState, useEffect, useMemo } from 'react';
import {
  Home,
  BookOpen,
  AlertTriangle,
  Crown,
  Flame,
  ChevronRight,
  ChevronLeft,
  Check,
  X,
  Flag,
  Clock,
  SlidersHorizontal,
  Sparkles,
  ShieldCheck,
  Star,
  Sun,
  Moon,
  Layers,
  Copy,
  CheckCircle2,
  RotateCcw,
  Award,
  Car,
  Bike,
  Calendar,
  Target,
  Wifi,
  Battery,
  Signal,
  Info,
  Lock,
  ArrowRight,
  ChevronDown,
  Zap
} from 'lucide-react';

// ============================================================================
// BESPOKE CRISP VECTOR UK HIGHWAY CODE ROAD SIGNS (ZERO EXTERNAL IMAGES)
// ============================================================================
const UKRoadSignSVG = ({ type, className = 'w-16 h-16' }) => {
  switch (type) {
    // 1. Give Way: Inverted equilateral white triangle with thick UK red border (#DC2626)
    case 'give-way':
      return (
        <svg viewBox="0 0 120 110" className={className} fill="none" aria-label="UK Give Way Sign">
          <path
            d="M12 10 H108 L60 98 Z"
            fill="#FFFFFF"
            stroke="#DC2626"
            strokeWidth="12"
            strokeLinejoin="round"
          />
          <text
            x="60"
            y="36"
            textAnchor="middle"
            fill="#0F172A"
            fontFamily="system-ui, sans-serif"
            fontWeight="800"
            fontSize="11"
            letterSpacing="0.5"
          >
            GIVE
          </text>
          <text
            x="60"
            y="49"
            textAnchor="middle"
            fill="#0F172A"
            fontFamily="system-ui, sans-serif"
            fontWeight="800"
            fontSize="11"
            letterSpacing="0.5"
          >
            WAY
          </text>
        </svg>
      );

    // 2. National Speed Limit: White circular sign with dark border and diagonal black band
    case 'national-speed':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-label="UK National Speed Limit Sign">
          <defs>
            <clipPath id="nsl-clip">
              <circle cx="60" cy="60" r="50" />
            </clipPath>
          </defs>
          <circle cx="60" cy="60" r="52" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4" />
          <g clipPath="url(#nsl-clip)">
            <line x1="18" y1="102" x2="102" y2="18" stroke="#0F172A" strokeWidth="18" />
          </g>
        </svg>
      );

    // 3. Roundabout Ahead: Red-bordered warning triangle with three black clockwise arrows
    case 'roundabout':
      return (
        <svg viewBox="0 0 120 110" className={className} fill="none" aria-label="UK Roundabout Ahead Sign">
          <path
            d="M60 12 L108 98 H12 Z"
            fill="#FFFFFF"
            stroke="#DC2626"
            strokeWidth="11"
            strokeLinejoin="round"
          />
          {/* Three clockwise curved arrows */}
          <g stroke="#0F172A" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M53 50 A13 13 0 0 1 71 53" />
            <polyline points="67,48 72,54 65,56" />

            <path d="M73 62 A13 13 0 0 1 61 77" />
            <polyline points="66,78 60,77 63,71" />

            <path d="M52 74 A13 13 0 0 1 48 56" />
            <polyline points="44,60 48,55 52,60" />
          </g>
        </svg>
      );

    // 4. No Entry: Solid UK red circle (#DC2626) with crisp white horizontal bar
    case 'no-entry':
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-label="UK No Entry Sign">
          <circle cx="60" cy="60" r="52" fill="#DC2626" stroke="#FFFFFF" strokeWidth="3" />
          <rect x="20" y="50" width="80" height="20" rx="2" fill="#FFFFFF" />
        </svg>
      );

    // 5. Dual Carriageway Ends: Red-bordered warning triangle with converging road lines
    case 'dual-carriageway-ends':
      return (
        <svg viewBox="0 0 120 110" className={className} fill="none" aria-label="UK Dual Carriageway Ends Sign">
          <path
            d="M60 12 L108 98 H12 Z"
            fill="#FFFFFF"
            stroke="#DC2626"
            strokeWidth="11"
            strokeLinejoin="round"
          />
          {/* Central reservation + two converging carriageways */}
          <path d="M51 86 V68 L56 54 V40" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M69 86 V68 L64 54 V40" stroke="#0F172A" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="58.5" y="68" width="3" height="18" fill="#0F172A" />
        </svg>
      );

    // 6. No Stopping / Clearway: Circular blue sign (#005EB8) with red border & red diagonal cross
    case 'clearway':
    default:
      return (
        <svg viewBox="0 0 120 120" className={className} fill="none" aria-label="UK Clearway No Stopping Sign">
          <defs>
            <clipPath id="clearway-clip">
              <circle cx="60" cy="60" r="46" />
            </clipPath>
          </defs>
          <circle cx="60" cy="60" r="50" fill="#005EB8" stroke="#DC2626" strokeWidth="10" />
          <g clipPath="url(#clearway-clip)">
            <line x1="22" y1="22" x2="98" y2="98" stroke="#DC2626" strokeWidth="11" />
            <line x1="98" y1="22" x2="22" y2="98" stroke="#DC2626" strokeWidth="11" />
          </g>
        </svg>
      );
  }
};

// ============================================================================
// UK DVSA LICENSED QUESTION BANK & MISTAKE REVIEW DATA (6 QUESTIONS)
// ============================================================================
const UK_QUESTIONS = [
  {
    id: 'q1',
    category: 'Road Signs',
    signType: 'give-way',
    ruleRef: 'Highway Code • Rule 172',
    question: 'You are approaching a junction displaying this sign. What must you do?',
    options: [
      'Stop completely even if the main road is clear',
      'Give way to traffic on the major road ahead',
      'Sound your horn before emerging onto the junction',
      'Accelerate smoothly to merge ahead of oncoming cars'
    ],
    correctIndex: 1,
    wrongIndex: 0,
    explanation:
      'Under Rule 172, the inverted red-and-white Give Way triangle requires you to slow down and give priority to traffic on the main road. Unlike an octagonal STOP sign, you do not have to stop if the road is completely clear.',
    visualTip: 'Inverted Triangle = Give priority to main road traffic; only stop if needed.'
  },
  {
    id: 'q2',
    category: 'Rules',
    signType: 'national-speed',
    ruleRef: 'Highway Code • Rule 124',
    question:
      'You are driving a car on a single carriageway road where this sign is displayed. Unless signs show otherwise, what is the maximum speed limit?',
    options: ['50 mph', '60 mph', '70 mph', '40 mph'],
    correctIndex: 1,
    wrongIndex: 2,
    explanation:
      'Under Rule 124, the National Speed Limit for cars and motorcycles on a single carriageway is 60 mph (96 km/h). The 70 mph limit applies only to dual carriageways and motorways.',
    visualTip: 'Single carriageway = 60 mph • Dual carriageway & Motorway = 70 mph.'
  },
  {
    id: 'q3',
    category: 'Road Signs',
    signType: 'roundabout',
    ruleRef: 'Highway Code • Rule 185',
    question: 'You see this warning sign ahead. How should you approach the junction?',
    options: [
      'Give priority to traffic approaching from your right',
      'Give priority to traffic entering from your left',
      'Maintain speed as traffic on the roundabout will yield',
      'Always signal right when travelling straight ahead'
    ],
    correctIndex: 0,
    wrongIndex: 1,
    explanation:
      'Rule 185 states that on approaching a roundabout, you must give priority to traffic approaching from your right, unless road markings or traffic lights direct otherwise.',
    visualTip: 'Look right first on UK roundabouts — traffic already circulating has priority.'
  },
  {
    id: 'q4',
    category: 'Road Signs',
    signType: 'no-entry',
    ruleRef: 'Highway Code • Rule 143',
    question: 'Where are you most likely to encounter this circular red sign with a white bar?',
    options: [
      'At the exit slip road of a one-way street or dual carriageway',
      'At the entrance to a 20 mph residential school zone',
      'Before a low railway bridge with height restrictions',
      'At the start of a contraflow bus and cycle lane'
    ],
    correctIndex: 0,
    wrongIndex: 3,
    explanation:
      'A red circle with a white horizontal bar means No Entry for vehicular traffic. It is commonly placed at the exit end of one-way streets and motorway slip roads to prevent wrong-way driving.',
    visualTip: 'Solid Red Disc + White Bar = Strict No Entry for all vehicles.'
  },
  {
    id: 'q5',
    category: 'Road Signs',
    signType: 'dual-carriageway-ends',
    ruleRef: 'Highway Code • Rule 137',
    question: 'What hazard does this red-bordered warning triangle alert you to ahead?',
    options: [
      'Dual carriageway ends and becomes a two-way single road',
      'Road narrows on the right side only due to roadworks',
      'Traffic merging from a slip road on the left',
      'End of a motorway restriction zone ahead'
    ],
    correctIndex: 0,
    wrongIndex: 1,
    explanation:
      'This sign warns that the central reservation ends ahead and the dual carriageway becomes a single carriageway carrying two-way traffic. Watch out for oncoming vehicles in the lane beside you.',
    visualTip: 'Central island disappears at the top = Dual carriageway merges into two-way road.'
  },
  {
    id: 'q6',
    category: 'Rules',
    signType: 'clearway',
    ruleRef: 'Highway Code • Rule 240',
    question: 'What does this blue circular sign with a red border and red cross mean?',
    options: [
      'No stopping at any time (Clearway), even to drop off passengers',
      'No waiting during peak weekday commuter hours only',
      'National cycle route ends 100 yards ahead',
      'Free short-stay parking for up to 20 minutes'
    ],
    correctIndex: 0,
    wrongIndex: 1,
    explanation:
      'Rule 240 specifies that a Clearway (blue circle with red X) prohibits stopping at any time on the main carriageway for any reason, including picking up or setting down passengers.',
    visualTip: 'Red Cross (X) = No Stopping at all • Single Red Slash (/) = No Waiting.'
  }
];

const TOPIC_PROGRESS = [
  { id: 'signs', title: 'Road Signs', progress: 86, questions: '124 / 144', color: 'bg-[#005EB8]' },
  { id: 'motorway', title: 'Motorway Rules', progress: 74, questions: '68 / 92', color: 'bg-[#2563EB]' },
  { id: 'hazard', title: 'Hazard Awareness', progress: 81, questions: '94 / 116', color: 'bg-[#059669]' },
  { id: 'margins', title: 'Safety Margins', progress: 68, questions: '52 / 76', color: 'bg-[#D97706]' }
];

// ============================================================================
// DESIGN SYSTEM TOKENS DATA FOR DEVELOPER HANDOFF INSPECTOR
// ============================================================================
const COLOR_TOKENS = [
  { name: 'DVSA Royal Blue', token: '--color-brand-primary', hex: '#005EB8', contrast: 'AAA 7.1:1' },
  { name: 'Electric Cobalt', token: '--color-brand-accent', hex: '#2563EB', contrast: 'AA 5.2:1' },
  { name: 'Highway Emerald', token: '--color-semantic-pass', hex: '#059669', contrast: 'AA 4.6:1' },
  { name: 'Hazard Amber', token: '--color-semantic-warn', hex: '#D97706', contrast: 'AA 4.5:1' },
  { name: 'Alert Crimson', token: '--color-semantic-fail', hex: '#DC2626', contrast: 'AA 5.1:1' },
  { name: 'Light Surface', token: '--surface-light-bg', hex: '#F8FAFC', contrast: 'Base Canvas' },
  { name: 'Dark Obsidian', token: '--surface-dark-bg', hex: '#0B0F19', contrast: 'Dark Canvas' }
];

const TYPOGRAPHY_TOKENS = [
  { role: 'Display Hero', spec: '24px / 700 Bold • -0.02em', sample: '78% Pass Ready' },
  { role: 'Screen Title', spec: '18px / 700 Bold • -0.01em', sample: 'DVSA Mock Exam' },
  { role: 'Card Header', spec: '15px / 600 SemiBold • 1.35', sample: 'Mistake Review (6 Due)' },
  { role: 'Body Copy', spec: '14px / 400 Regular • 1.5', sample: 'Give way to traffic on the major road.' },
  { role: 'Micro Badge', spec: '11px / 700 Bold • +0.06em', sample: 'HIGHWAY CODE • RULE 172' }
];

const SPACING_TOKENS = [
  { name: 'space-1', px: '4px', rem: '0.25rem', use: 'Icon gap & micro badge padding' },
  { name: 'space-2', px: '8px', rem: '0.5rem', use: 'Compact stack & pill spacing' },
  { name: 'space-4', px: '16px', rem: '1.0rem', use: 'Card internal padding & gutter' },
  { name: 'space-6', px: '24px', rem: '1.5rem', use: 'Section rhythm & modal padding' },
  { name: 'space-8', px: '32px', rem: '2.0rem', use: 'Primary CTA clearance' }
];

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Studio & Theme Controls
  const [darkMode, setDarkMode] = useState(false);
  const [tokensDrawerOpen, setTokensDrawerOpen] = useState(false);
  const [copiedHex, setCopiedHex] = useState(null);
  const [demoStatePreview, setDemoStatePreview] = useState('selected');

  // Navigation & Active Flow State
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'practice' | 'mistakes' | 'pro'
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState(1);

  // Study Plan State (Configurable via Flow 1: Onboarding)
  const [licenceType, setLicenceType] = useState('Car'); // 'Car' | 'Motorcycle'
  const [testDate, setTestDate] = useState('2026-12-29');
  const [dailyGoalMins, setDailyGoalMins] = useState(15);
  const [inAppToast, setInAppToast] = useState(null);

  // Practice & DVSA Mock Exam State (Flow 3)
  const [practiceMode, setPracticeMode] = useState('quick'); // 'quick' | 'mock' | 'mistakes'
  const [currentQIdx, setCurrentQIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({}); // { [questionId]: optionIndex }
  const [flaggedQuestions, setFlaggedQuestions] = useState({ q2: true });
  const [mockSecondsLeft, setMockSecondsLeft] = useState(57 * 60); // 57:00 DVSA official clock
  const [mockSubmitted, setMockSubmitted] = useState(false);

  // Mistake Review Filter & Accordion State (Flow 4)
  const [mistakeFilter, setMistakeFilter] = useState('All'); // 'All' | 'Road Signs' | 'Rules'
  const [expandedMistakeId, setExpandedMistakeId] = useState('q1');

  // Pro Subscription Paywall State (Flow 5)
  const [selectedPlan, setSelectedPlan] = useState('lifetime'); // 'trial' | 'lifetime'
  const [isProUnlocked, setIsProUnlocked] = useState(false);
  const [isPurchasing, setIsPurchasing] = useState(false);

  // Calculate days left until selected UK DVSA Test Date
  const daysToTest = useMemo(() => {
    const base = new Date('2026-12-11T00:00:00');
    const target = new Date(`${testDate}T00:00:00`);
    const diff = Math.round((target - base) / (1000 * 60 * 60 * 24));
    return Math.max(1, isNaN(diff) ? 18 : diff);
  }, [testDate]);

  // Live Countdown Timer when in DVSA Mock Exam mode
  useEffect(() => {
    if (activeTab !== 'practice' || practiceMode !== 'mock' || mockSubmitted) return;
    const timer = setInterval(() => {
      setMockSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [activeTab, practiceMode, mockSubmitted]);

  const formatTimer = (totalSecs) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const triggerInAppToast = (msg) => {
    setInAppToast(msg);
    setTimeout(() => {
      setInAppToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const handleCopyHex = (hex) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1600);
  };

  // Launch Practice Tab in specific mode
  const startPracticeSession = (mode) => {
    setPracticeMode(mode);
    setCurrentQIdx(0);
    setSelectedAnswers({});
    setMockSubmitted(false);
    if (mode === 'mock') {
      setMockSecondsLeft(57 * 60);
    }
    setActiveTab('practice');
  };

  // Active question in Practice/Mock
  const currentQuestion = UK_QUESTIONS[currentQIdx] || UK_QUESTIONS[0];
  const chosenOptionIdx = selectedAnswers[currentQuestion.id];
  const hasAnsweredCurrent = chosenOptionIdx !== undefined;
  const flaggedCount = Object.values(flaggedQuestions).filter(Boolean).length;

  // Filtered Mistakes list
  const filteredMistakes =
    mistakeFilter === 'All'
      ? UK_QUESTIONS
      : UK_QUESTIONS.filter((q) => q.category === mistakeFilter);

  // Mobile App Surface Palette (Light #F8FAFC vs Dark #0B0F19)
  const appUI = darkMode
    ? {
        canvas: 'bg-[#0B0F19] text-[#F8FAFC]',
        card: 'bg-[#131A2A] border-[#1E293B]',
        cardSubtle: 'bg-[#172033] border-[#26334D]',
        header: 'bg-[#0B0F19]/90 border-[#1E293B]',
        tabBar: 'bg-[#0F1624]/95 border-[#1E293B]',
        muted: 'text-[#94A3B8]',
        faint: 'text-[#64748B]',
        border: 'border-[#1E293B]'
      }
    : {
        canvas: 'bg-[#F8FAFC] text-[#0F172A]',
        card: 'bg-white border-slate-200/90 shadow-[0_2px_12px_rgba(15,23,42,0.04)]',
        cardSubtle: 'bg-slate-100/85 border-slate-200',
        header: 'bg-[#F8FAFC]/90 border-slate-200/80',
        tabBar: 'bg-white/95 border-slate-200',
        muted: 'text-slate-600',
        faint: 'text-slate-400',
        border: 'border-slate-200'
      };

  // Simulated Pro Purchase Handler
  const handleUnlockPro = () => {
    setIsPurchasing(true);
    setTimeout(() => {
      setIsPurchasing(false);
      setIsProUnlocked(true);
    }, 750);
  };

  return (
    <div
      className={`min-h-[100dvh] w-full flex flex-col items-center justify-between transition-colors duration-300 ${
        darkMode
          ? 'bg-[#05070C] text-slate-100'
          : 'bg-[#EAEFF5] text-slate-900'
      }`}
    >
      {/* ====================================================================
          TOP STUDIO BAR (OUTSIDE THE PHONE FRAME)
      ==================================================================== */}
      <header
        className={`w-full border-b backdrop-blur-xl sticky top-0 z-40 transition-colors ${
          darkMode
            ? 'bg-[#080B12]/90 border-slate-800/80'
            : 'bg-white/85 border-slate-200/90'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          {/* Left: Studio Badge & Credit */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-[#005EB8] text-white flex items-center justify-center font-extrabold text-xs shrink-0 shadow-sm">
              UK
            </div>
            <div className="truncate">
              <div className="flex items-center gap-2">
                <span className="font-bold text-xs sm:text-sm tracking-tight">
                  PassTheory UK
                </span>
                <span className="hidden md:inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#005EB8]/15 text-[#005EB8] dark:text-sky-400 font-semibold">
                  iOS &amp; Android Interactive Prototype
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                Mobile Product UI/UX &amp; Design System by{' '}
                <span className="font-semibold text-[#005EB8] dark:text-sky-400">
                  Vikash
                </span>
              </p>
            </div>
          </div>

          {/* Right: App Light/Dark Toggle + Design System & Tokens Inspector Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label="Toggle Mobile App Light or Dark Mode"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer active:scale-95 ${
                darkMode
                  ? 'bg-slate-900 border-slate-700 text-amber-300 hover:border-slate-500'
                  : 'bg-slate-100 border-slate-200 text-slate-800 hover:border-slate-300'
              }`}
            >
              {darkMode ? (
                <>
                  <Sun className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#005EB8]" />
                  <span className="hidden sm:inline">Dark Mode</span>
                </>
              )}
            </button>

            <button
              onClick={() => setTokensDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#005EB8] hover:bg-[#004C97] text-white shadow-sm transition-all cursor-pointer active:scale-95"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Design System &amp; Tokens</span>
            </button>
          </div>
        </div>
      </header>

      {/* ====================================================================
          CENTER STAGE: SLEEK MODERN SMARTPHONE FRAME (390px x 844px ON DESKTOP)
      ==================================================================== */}
      <main className="flex-1 w-full flex flex-col items-center justify-center sm:py-6 px-0 sm:px-4">
        {/* Outer Metallic/Obsidian Bezel on Desktop, Full-Bleed on <480px */}
        <div className="w-full sm:w-[412px] sm:h-[866px] sm:rounded-[54px] sm:p-[11px] sm:bg-gradient-to-b sm:from-slate-700 sm:via-slate-900 sm:to-slate-800 sm:shadow-[0_32px_90px_-15px_rgba(15,23,42,0.45)] relative flex items-center justify-center">
          {/* Hardware Side Buttons (Desktop Decorative) */}
          <div className="hidden sm:block absolute -left-[3px] top-32 w-[3px] h-8 bg-slate-600 rounded-l" />
          <div className="hidden sm:block absolute -left-[3px] top-44 w-[3px] h-14 bg-slate-600 rounded-l" />
          <div className="hidden sm:block absolute -left-[3px] top-60 w-[3px] h-14 bg-slate-600 rounded-l" />
          <div className="hidden sm:block absolute -right-[3px] top-48 w-[3px] h-20 bg-slate-600 rounded-r" />

          {/* Inner Smartphone Screen Viewport (390px x 844px) */}
          <div
            className={`w-full min-h-[calc(100dvh-3.5rem)] sm:min-h-0 sm:w-[390px] sm:h-[844px] sm:rounded-[44px] overflow-hidden flex flex-col justify-between relative transition-colors duration-300 ${appUI.canvas}`}
          >
            {/* In-App Confirmation Toast */}
            {inAppToast && (
              <div className="absolute top-14 left-1/2 -translate-x-1/2 z-50 px-3.5 py-2 rounded-full bg-slate-900 text-white text-[11px] font-semibold shadow-xl border border-white/15 flex items-center gap-1.5 whitespace-nowrap">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{inAppToast}</span>
              </div>
            )}

            {/* ==============================================================
                iOS STATUS BAR & DYNAMIC ISLAND (DESKTOP PHONE CHROME)
            ============================================================== */}
            <div
              className={`hidden sm:flex items-center justify-between px-7 pt-3 pb-1.5 text-[12px] font-semibold select-none shrink-0 z-20 ${appUI.canvas}`}
            >
              <span className="tracking-tight font-bold">9:41</span>

              {/* Dynamic Island Pill with Camera Lens */}
              <div className="w-[114px] h-[30px] bg-black rounded-full flex items-center justify-end px-3 shadow-inner">
                <div className="w-3 h-3 rounded-full bg-[#111827] border border-slate-700/80 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-950" />
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <Signal className="w-3.5 h-3.5" />
                <Wifi className="w-3.5 h-3.5" />
                <Battery className="w-4 h-4" />
              </div>
            </div>

            {/* ==============================================================
                APP TOP NAVIGATION HEADER (WITH "SETUP" BUTTON)
            ============================================================== */}
            <div
              className={`px-4 py-2.5 border-b backdrop-blur-md flex items-center justify-between gap-2 shrink-0 z-20 ${appUI.header}`}
            >
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-xl bg-[#005EB8] text-white flex items-center justify-center font-extrabold text-[11px] shadow-sm">
                  PT
                </div>
                <div>
                  <div className="text-[13px] font-bold leading-none tracking-tight">
                    PassTheory UK
                  </div>
                  <div className={`text-[10px] font-medium mt-0.5 ${appUI.muted}`}>
                    {licenceType === 'Car' ? 'Car • Cat B' : 'Motorcycle • Cat A'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {isProUnlocked && (
                  <span className="px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30 flex items-center gap-1">
                    <Crown className="w-3 h-3" /> Pro
                  </span>
                )}

                <button
                  onClick={() => {
                    setOnboardingStep(1);
                    setShowOnboarding(true);
                  }}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold transition-all cursor-pointer active:scale-95 ${appUI.card}`}
                >
                  <SlidersHorizontal className="w-3 h-3 text-[#005EB8] dark:text-sky-400" />
                  <span>Setup</span>
                </button>
              </div>
            </div>

            {/* ==============================================================
                SCROLLABLE MOBILE APP VIEWPORT CONTENT
            ============================================================== */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              {/* ------------------------------------------------------------
                  FLOW 1: 2-STEP INTERACTIVE ONBOARDING OVERLAY SHEET
              ------------------------------------------------------------ */}
              {showOnboarding ? (
                <div className="space-y-4 pb-4">
                  {/* Step Progress Header */}
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#005EB8] dark:text-sky-400">
                        Step {onboardingStep} of 2 • Personalise Plan
                      </span>
                      <h2 className="text-[18px] font-bold tracking-tight">
                        {onboardingStep === 1
                          ? 'Choose UK Licence Type'
                          : 'Set DVSA Test Date & Goal'}
                      </h2>
                    </div>
                    <button
                      onClick={() => setShowOnboarding(false)}
                      aria-label="Close Setup"
                      className={`p-2 rounded-xl border cursor-pointer active:scale-95 ${appUI.card}`}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Step Progress Bar */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="h-1.5 rounded-full bg-[#005EB8]" />
                    <div
                      className={`h-1.5 rounded-full transition-colors ${
                        onboardingStep === 2
                          ? 'bg-[#005EB8]'
                          : 'bg-slate-200 dark:bg-slate-800'
                      }`}
                    />
                  </div>

                  {onboardingStep === 1 ? (
                    <div className="space-y-3 pt-1">
                      <p className={`text-[13px] leading-relaxed ${appUI.muted}`}>
                        Select the official DVSA category you are preparing for. All 2026 Highway Code questions &amp; hazard clips adapt automatically.
                      </p>

                      {/* Licence Option 1: Car */}
                      <button
                        onClick={() => setLicenceType('Car')}
                        className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer active:scale-[0.98] flex items-center justify-between gap-3 ${
                          licenceType === 'Car'
                            ? 'border-[#005EB8] bg-[#005EB8]/10 ring-1 ring-[#005EB8]'
                            : appUI.card
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="w-12 h-12 rounded-2xl bg-[#005EB8] text-white flex items-center justify-center shrink-0">
                            <Car className="w-6 h-6" />
                          </div>
                          <div>
                            <div className="font-bold text-[15px]">Car — Category B</div>
                            <div className={`text-xs mt-0.5 ${appUI.muted}`}>
                              742 Official DVSA Questions + 34 CGI Clips
                            </div>
                          </div>
                        </div>
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                            licenceType === 'Car'
                              ? 'bg-[#005EB8] border-[#005EB8] text-white'
                              : 'border-slate-300 dark:border-slate-700'
                          }`}
                        >
                          {licenceType === 'Car' && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                      </button>

                      {/* Licence Option 2: Motorcycle */}
                      <button
                        onClick={() => setLicenceType('Motorcycle')}
                        className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer active:scale-[0.98] flex items-center justify-between gap-3 ${
                          licenceType === 'Motorcycle'
                            ? 'border-[#005EB8] bg-[#005EB8]/10 ring-1 ring-[#005EB8]'
                            : appUI.card
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="w-12 h-12 rounded-2xl bg-[#2563EB] text-white flex items-center justify-center shrink-0">
                            <Bike className="w-6 h-6" />
                          </div>
                          <div>
                            <div className="font-bold text-[15px]">Motorcycle — Category A</div>
                            <div className={`text-xs mt-0.5 ${appUI.muted}`}>
                              688 Official DVSA Questions + Rider Modules
                            </div>
                          </div>
                        </div>
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                            licenceType === 'Motorcycle'
                              ? 'bg-[#005EB8] border-[#005EB8] text-white'
                              : 'border-slate-300 dark:border-slate-700'
                          }`}
                        >
                          {licenceType === 'Motorcycle' && (
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          )}
                        </div>
                      </button>

                      <button
                        onClick={() => setOnboardingStep(2)}
                        className="w-full mt-4 py-3.5 px-4 rounded-2xl font-bold text-sm bg-[#005EB8] hover:bg-[#004C97] text-white shadow-lg shadow-[#005EB8]/25 flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.98]"
                      >
                        <span>Continue to Test Date</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4 pt-1">
                      {/* UK DVSA Test Date Picker Card */}
                      <div className={`p-4 rounded-2xl border space-y-3 ${appUI.card}`}>
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-[#005EB8]" />
                            <span>UK DVSA Test Date</span>
                          </label>
                          <span className="text-[11px] font-bold text-[#059669] dark:text-emerald-400">
                            {daysToTest} days left
                          </span>
                        </div>

                        <input
                          type="date"
                          value={testDate}
                          onChange={(e) => setTestDate(e.target.value)}
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-semibold outline-none ${appUI.cardSubtle}`}
                        />

                        {/* Quick-Pick Date Chips */}
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { label: '2 Weeks', date: '2026-12-25' },
                            { label: '1 Month', date: '2027-01-11' },
                            { label: '6 Weeks', date: '2027-01-22' }
                          ].map((preset) => (
                            <button
                              key={preset.label}
                              type="button"
                              onClick={() => setTestDate(preset.date)}
                              className={`py-1.5 rounded-xl border text-xs font-semibold cursor-pointer active:scale-95 ${
                                testDate === preset.date
                                  ? 'bg-[#005EB8] text-white border-[#005EB8]'
                                  : appUI.cardSubtle
                              }`}
                            >
                              {preset.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Daily Study Goal Selector (10, 15, or 30 mins) */}
                      <div className={`p-4 rounded-2xl border space-y-3 ${appUI.card}`}>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                            <Target className="w-3.5 h-3.5 text-[#005EB8]" />
                            <span>Daily Study Goal</span>
                          </span>
                          <span className="text-[11px] font-semibold text-[#005EB8] dark:text-sky-400">
                            ~{dailyGoalMins * 2} Qs / day
                          </span>
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          {[10, 15, 30].map((mins) => {
                            const selected = dailyGoalMins === mins;
                            return (
                              <button
                                key={mins}
                                type="button"
                                onClick={() => setDailyGoalMins(mins)}
                                className={`p-3 rounded-xl border text-center transition-all cursor-pointer active:scale-95 ${
                                  selected
                                    ? 'border-[#005EB8] bg-[#005EB8]/15 text-[#005EB8] dark:text-sky-300 font-bold'
                                    : appUI.cardSubtle
                                }`}
                              >
                                <div className="text-base font-extrabold">{mins}m</div>
                                <div className="text-[10px] opacity-75">per day</div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Back + Generate Study Plan CTA */}
                      <div className="flex gap-2.5 pt-2">
                        <button
                          type="button"
                          onClick={() => setOnboardingStep(1)}
                          className={`px-4 py-3.5 rounded-2xl border text-xs font-bold cursor-pointer active:scale-95 ${appUI.card}`}
                        >
                          Back
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setShowOnboarding(false);
                            setActiveTab('home');
                            triggerInAppToast(
                              `Updated ${licenceType} Plan • ${dailyGoalMins}m/day`
                            );
                          }}
                          className="flex-1 py-3.5 px-4 rounded-2xl font-bold text-sm bg-[#005EB8] hover:bg-[#004C97] text-white shadow-lg shadow-[#005EB8]/25 flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.98]"
                        >
                          <Sparkles className="w-4 h-4" />
                          <span>Generate Study Plan</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  {/* --------------------------------------------------------
                      FLOW 2: HOME DASHBOARD (TAB 1 - "HOME")
                  -------------------------------------------------------- */}
                  {activeTab === 'home' && (
                    <div className="space-y-4 pb-2">
                      {/* Greeting + 12-Day Streak Pill */}
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h1 className="text-[20px] font-bold tracking-tight leading-snug">
                            Good afternoon, Alex
                          </h1>
                          <p className={`text-xs mt-0.5 ${appUI.muted}`}>
                            DVSA {licenceType} Test in{' '}
                            <strong className="text-[#005EB8] dark:text-sky-400">
                              {daysToTest} days
                            </strong>{' '}
                            • Goal: {dailyGoalMins}m/day
                          </p>
                        </div>

                        <div className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-[11px] font-bold shrink-0">
                          <Flame className="w-3.5 h-3.5 fill-current" />
                          <span>12-Day Streak</span>
                        </div>
                      </div>

                      {/* Exam Readiness Circular Progress Ring Card (78% Pass Ready) */}
                      <div className={`p-4 rounded-2xl border flex items-center gap-4 ${appUI.card}`}>
                        <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                          <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                            <circle
                              cx="50"
                              cy="50"
                              r="40"
                              fill="none"
                              stroke={darkMode ? '#1E293B' : '#E2E8F0'}
                              strokeWidth="10"
                            />
                            <circle
                              cx="50"
                              cy="50"
                              r="40"
                              fill="none"
                              stroke="#059669"
                              strokeWidth="10"
                              strokeLinecap="round"
                              strokeDasharray={2 * Math.PI * 40}
                              strokeDashoffset={2 * Math.PI * 40 * (1 - 0.78)}
                            />
                          </svg>
                          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                            <span className="text-xl font-extrabold leading-none">78%</span>
                            <span className="text-[9px] font-bold uppercase tracking-wider text-[#059669] dark:text-emerald-400 mt-1">
                              Pass Ready
                            </span>
                          </div>
                        </div>

                        <div className="flex-1 min-w-0 space-y-1.5">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-[#005EB8] dark:text-sky-400">
                            DVSA Readiness Index
                          </div>
                          <div className="text-[13px] font-semibold leading-snug">
                            8% away from DVSA Pass Mark (43/50)
                          </div>
                          <div className={`flex items-center gap-3 text-[11px] pt-1 ${appUI.muted}`}>
                            <span>548/700 Mastered</span>
                            <span>•</span>
                            <span>Avg: 41/50</span>
                          </div>
                        </div>
                      </div>

                      {/* Prominent "Mistake Review (6 Questions Due)" Action Card */}
                      <button
                        onClick={() => setActiveTab('mistakes')}
                        className="w-full p-4 rounded-2xl border border-amber-500/40 bg-gradient-to-r from-amber-500/15 via-rose-500/10 to-amber-500/10 text-left flex items-center justify-between gap-3 transition-all cursor-pointer active:scale-[0.98]"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                            <AlertTriangle className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="font-bold text-[14px]">
                              Mistake Review (6 Questions Due)
                            </div>
                            <div className={`text-xs mt-0.5 ${appUI.muted}`}>
                              Fix weak Highway Code signs to boost readiness +9%
                            </div>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
                      </button>

                      {/* Topic Progress Cards (Road Signs, Motorway Rules, Hazard Awareness, Safety Margins) */}
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between">
                          <h2 className="text-xs font-bold uppercase tracking-wider">
                            DVSA Syllabus Topics
                          </h2>
                          <button
                            onClick={() => startPracticeSession('quick')}
                            className="text-xs font-semibold text-[#005EB8] dark:text-sky-400 cursor-pointer"
                          >
                            Quick Drill →
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5">
                          {TOPIC_PROGRESS.map((topic) => (
                            <button
                              key={topic.id}
                              onClick={() => startPracticeSession('quick')}
                              className={`p-3.5 rounded-2xl border text-left space-y-2 transition-all cursor-pointer active:scale-[0.97] ${appUI.card}`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold leading-tight">
                                  {topic.title}
                                </span>
                                <span className="text-xs font-extrabold tabular-nums">
                                  {topic.progress}%
                                </span>
                              </div>
                              <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                                <div
                                  style={{ width: `${topic.progress}%` }}
                                  className={`h-full rounded-full ${topic.color}`}
                                />
                              </div>
                              <div className={`text-[10px] font-medium ${appUI.faint}`}>
                                {topic.questions} Qs
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Primary CTA: Start Official Mock Test */}
                      <button
                        onClick={() => startPracticeSession('mock')}
                        className="w-full py-3.5 px-5 rounded-2xl font-bold text-sm bg-[#005EB8] hover:bg-[#004C97] text-white shadow-lg shadow-[#005EB8]/25 flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.98]"
                      >
                        <ShieldCheck className="w-4 h-4" />
                        <span>Start Official Mock Test</span>
                      </button>
                    </div>
                  )}

                  {/* --------------------------------------------------------
                      FLOW 3: INTERACTIVE PRACTICE & MOCK EXAM (TAB 2)
                  -------------------------------------------------------- */}
                  {activeTab === 'practice' && (
                    <div className="space-y-3.5 pb-2">
                      {/* Top Mode Switcher: Quick Practice vs DVSA Mock Exam */}
                      <div className={`grid grid-cols-2 p-1 rounded-2xl border ${appUI.cardSubtle}`}>
                        <button
                          onClick={() => setPracticeMode('quick')}
                          className={`py-2 px-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${
                            practiceMode === 'quick' || practiceMode === 'mistakes'
                              ? 'bg-[#005EB8] text-white shadow-sm'
                              : appUI.muted
                          }`}
                        >
                          Quick Practice
                        </button>
                        <button
                          onClick={() => {
                            setPracticeMode('mock');
                            setMockSubmitted(false);
                          }}
                          className={`py-2 px-2 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${
                            practiceMode === 'mock'
                              ? 'bg-[#005EB8] text-white shadow-sm'
                              : appUI.muted
                          }`}
                        >
                          DVSA Mock (43/50)
                        </button>
                      </div>

                      {/* Mistake Trainer Active Banner */}
                      {practiceMode === 'mistakes' && (
                        <div className="px-3 py-2 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-between text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                          <span>Smart Mistake Trainer • 6 Due Questions</span>
                          <button
                            onClick={() => setPracticeMode('quick')}
                            className="underline cursor-pointer"
                          >
                            Exit
                          </button>
                        </div>
                      )}

                      {/* Live Timer & Question Flagging Strip (DVSA Mock Exam Mode) */}
                      {practiceMode === 'mock' && (
                        <div
                          className={`px-3.5 py-2 rounded-xl border flex items-center justify-between text-xs ${appUI.card}`}
                        >
                          <div className="flex items-center gap-1.5 font-mono font-bold text-[#005EB8] dark:text-sky-400">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{formatTimer(mockSecondsLeft)}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className={`text-[11px] ${appUI.muted}`}>
                              Flagged: {flaggedCount}
                            </span>
                            <button
                              onClick={() =>
                                setFlaggedQuestions((prev) => ({
                                  ...prev,
                                  [currentQuestion.id]: !prev[currentQuestion.id]
                                }))
                              }
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer active:scale-95 ${
                                flaggedQuestions[currentQuestion.id]
                                  ? 'bg-amber-500/15 border-amber-500 text-amber-600 dark:text-amber-400'
                                  : appUI.cardSubtle
                              }`}
                            >
                              <Flag className="w-3 h-3 fill-current" />
                              <span>
                                {flaggedQuestions[currentQuestion.id] ? 'Flagged' : 'Flag'}
                              </span>
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Question Progress & Category Pill */}
                      <div className="flex items-center justify-between text-[11px] font-semibold">
                        <span className={appUI.muted}>
                          Question {currentQIdx + 1} of {UK_QUESTIONS.length}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-[#005EB8]/15 text-[#005EB8] dark:text-sky-400 font-bold">
                          {currentQuestion.ruleRef}
                        </span>
                      </div>

                      {/* Question Card with Crisp Vector UK Road Sign */}
                      <div className={`p-4 rounded-2xl border space-y-3 ${appUI.card}`}>
                        <div className="flex justify-center py-2">
                          <div
                            className={`p-3 rounded-2xl border ${appUI.cardSubtle}`}
                          >
                            <UKRoadSignSVG
                              type={currentQuestion.signType}
                              className="w-20 h-20"
                            />
                          </div>
                        </div>

                        <p className="text-[14px] font-bold leading-snug">
                          {currentQuestion.question}
                        </p>
                      </div>

                      {/* 4 Thumb-Friendly Answer Options */}
                      <div className="space-y-2">
                        {currentQuestion.options.map((optionText, idx) => {
                          const letter = ['A', 'B', 'C', 'D'][idx];
                          const isChosen = chosenOptionIdx === idx;
                          const isCorrect = idx === currentQuestion.correctIndex;

                          let stateStyles = appUI.card;
                          if (hasAnsweredCurrent) {
                            if (isCorrect) {
                              stateStyles =
                                'border-[#059669] bg-[#059669]/15 text-[#059669] dark:text-emerald-300';
                            } else if (isChosen) {
                              stateStyles =
                                'border-[#DC2626] bg-[#DC2626]/15 text-[#DC2626] dark:text-rose-300';
                            } else {
                              stateStyles = `${appUI.card} opacity-60`;
                            }
                          }

                          return (
                            <button
                              key={letter}
                              onClick={() =>
                                setSelectedAnswers((prev) => ({
                                  ...prev,
                                  [currentQuestion.id]: idx
                                }))
                              }
                              className={`w-full p-3 rounded-2xl border text-left transition-all cursor-pointer active:scale-[0.98] flex items-center gap-3 ${stateStyles}`}
                            >
                              <span
                                className={`w-7 h-7 rounded-xl text-xs font-extrabold flex items-center justify-center shrink-0 ${
                                  hasAnsweredCurrent && isCorrect
                                    ? 'bg-[#059669] text-white'
                                    : hasAnsweredCurrent && isChosen
                                    ? 'bg-[#DC2626] text-white'
                                    : darkMode
                                    ? 'bg-slate-800 text-slate-200'
                                    : 'bg-slate-100 text-slate-700'
                                }`}
                              >
                                {hasAnsweredCurrent && isCorrect ? (
                                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                                ) : hasAnsweredCurrent && isChosen ? (
                                  <X className="w-3.5 h-3.5 stroke-[3]" />
                                ) : (
                                  letter
                                )}
                              </span>
                              <span className="text-[13px] font-medium leading-snug">
                                {optionText}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Instant Highway Code Explanation Box */}
                      {hasAnsweredCurrent && (
                        <div
                          className={`p-3.5 rounded-2xl border text-xs leading-relaxed space-y-1 ${
                            chosenOptionIdx === currentQuestion.correctIndex
                              ? 'border-[#059669]/40 bg-[#059669]/10'
                              : 'border-[#DC2626]/40 bg-[#DC2626]/10'
                          }`}
                        >
                          <div className="font-bold flex items-center gap-1.5">
                            <Info className="w-3.5 h-3.5 text-[#005EB8] dark:text-sky-400" />
                            <span>
                              {chosenOptionIdx === currentQuestion.correctIndex
                                ? 'Correct — Official DVSA Explanation'
                                : 'Incorrect — Highway Code Rule'}
                            </span>
                          </div>
                          <p className={appUI.muted}>{currentQuestion.explanation}</p>
                        </div>
                      )}

                      {/* Previous / Next Question Navigation */}
                      <div className="flex items-center gap-2.5 pt-1">
                        <button
                          onClick={() =>
                            setCurrentQIdx((prev) =>
                              prev > 0 ? prev - 1 : UK_QUESTIONS.length - 1
                            )
                          }
                          className={`py-3 px-4 rounded-2xl border text-xs font-bold flex items-center gap-1 cursor-pointer active:scale-95 ${appUI.card}`}
                        >
                          <ChevronLeft className="w-4 h-4" />
                          <span>Prev</span>
                        </button>

                        <button
                          onClick={() => {
                            if (currentQIdx < UK_QUESTIONS.length - 1) {
                              setCurrentQIdx((prev) => prev + 1);
                            } else {
                              setMockSubmitted(true);
                              triggerInAppToast('Session Complete • 5/6 Correct (83%)');
                            }
                          }}
                          className="flex-1 py-3 px-4 rounded-2xl text-xs font-bold bg-[#005EB8] hover:bg-[#004C97] text-white flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.98]"
                        >
                          <span>
                            {currentQIdx < UK_QUESTIONS.length - 1
                              ? 'Next Question'
                              : 'Finish & View Score'}
                          </span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>

                      {/* End-of-Session Scorecard Banner */}
                      {mockSubmitted && (
                        <div className={`p-4 rounded-2xl border space-y-2 ${appUI.card}`}>
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-sm text-[#059669] dark:text-emerald-400">
                              Session Summary
                            </span>
                            <button
                              onClick={() => startPracticeSession(practiceMode)}
                              className="text-xs font-semibold text-[#005EB8] dark:text-sky-400 inline-flex items-center gap-1 cursor-pointer"
                            >
                              <RotateCcw className="w-3 h-3" /> Retry
                            </button>
                          </div>
                          <p className={`text-xs ${appUI.muted}`}>
                            You answered{' '}
                            {
                              UK_QUESTIONS.filter(
                                (q) => selectedAnswers[q.id] === q.correctIndex
                              ).length
                            }{' '}
                            of {UK_QUESTIONS.length} questions correctly. Keep practising flagged signs to exceed the 43/50 DVSA pass threshold!
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* --------------------------------------------------------
                      FLOW 4: MISTAKE REVIEW SCREEN (TAB 3 - "MISTAKES")
                  -------------------------------------------------------- */}
                  {activeTab === 'mistakes' && (
                    <div className="space-y-3.5 pb-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <h1 className="text-[18px] font-bold tracking-tight">
                            Mistake Review
                          </h1>
                          <p className={`text-xs ${appUI.muted}`}>
                            6 flagged Highway Code questions due for spaced recall
                          </p>
                        </div>
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#DC2626]/15 text-[#DC2626] dark:text-rose-400">
                          6 Due
                        </span>
                      </div>

                      {/* Filter Pills: All (6), Road Signs, Rules */}
                      <div className="flex gap-2">
                        {[
                          { id: 'All', label: 'All (6)' },
                          { id: 'Road Signs', label: 'Road Signs (4)' },
                          { id: 'Rules', label: 'Rules (2)' }
                        ].map((pill) => {
                          const active = mistakeFilter === pill.id;
                          return (
                            <button
                              key={pill.id}
                              onClick={() => setMistakeFilter(pill.id)}
                              className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer active:scale-95 ${
                                active
                                  ? 'bg-[#005EB8] text-white border-[#005EB8]'
                                  : appUI.card
                              }`}
                            >
                              {pill.label}
                            </button>
                          );
                        })}
                      </div>

                      {/* Expandable Mistake Cards */}
                      <div className="space-y-2.5">
                        {filteredMistakes.map((item) => {
                          const isExpanded = expandedMistakeId === item.id;
                          return (
                            <div
                              key={item.id}
                              className={`rounded-2xl border overflow-hidden transition-all ${appUI.card}`}
                            >
                              <button
                                onClick={() =>
                                  setExpandedMistakeId(isExpanded ? null : item.id)
                                }
                                className="w-full p-3.5 text-left flex items-center gap-3 cursor-pointer"
                              >
                                <div
                                  className={`w-12 h-12 rounded-xl p-1.5 flex items-center justify-center shrink-0 border ${appUI.cardSubtle}`}
                                >
                                  <UKRoadSignSVG
                                    type={item.signType}
                                    className="w-9 h-9"
                                  />
                                </div>

                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#005EB8] dark:text-sky-400">
                                      {item.category}
                                    </span>
                                    <span className={`text-[10px] ${appUI.faint}`}>
                                      • {item.ruleRef}
                                    </span>
                                  </div>
                                  <div className="text-[13px] font-bold leading-snug line-clamp-2 mt-0.5">
                                    {item.question}
                                  </div>
                                </div>

                                <ChevronDown
                                  className={`w-4 h-4 shrink-0 transition-transform ${
                                    isExpanded ? 'rotate-180 text-[#005EB8]' : appUI.faint
                                  }`}
                                />
                              </button>

                              {isExpanded && (
                                <div
                                  className={`px-3.5 pb-3.5 pt-2 border-t space-y-2.5 text-xs ${appUI.border}`}
                                >
                                  {/* Wrong Answer vs Correct Highway Code Answer */}
                                  <div className="p-2.5 rounded-xl bg-[#DC2626]/10 border border-[#DC2626]/30 text-[#DC2626] dark:text-rose-300">
                                    <span className="font-bold block text-[10px] uppercase">
                                      ✕ Your Previous Answer:
                                    </span>
                                    <span>{item.options[item.wrongIndex]}</span>
                                  </div>

                                  <div className="p-2.5 rounded-xl bg-[#059669]/10 border border-[#059669]/30 text-[#059669] dark:text-emerald-300">
                                    <span className="font-bold block text-[10px] uppercase">
                                      ✓ Correct Highway Code Answer:
                                    </span>
                                    <span>{item.options[item.correctIndex]}</span>
                                  </div>

                                  {/* Visual Highway Code Tip */}
                                  <div
                                    className={`p-2.5 rounded-xl border flex items-start gap-2 ${appUI.cardSubtle}`}
                                  >
                                    <Zap className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                                    <span className={appUI.muted}>
                                      <strong>Memory Tip:</strong> {item.visualTip}
                                    </span>
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {/* Working "Practice These 6 Mistakes" Primary CTA */}
                      <button
                        onClick={() => startPracticeSession('mistakes')}
                        className="w-full py-3.5 px-5 rounded-2xl font-bold text-sm bg-[#005EB8] hover:bg-[#004C97] text-white shadow-lg shadow-[#005EB8]/25 flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.98]"
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>Practice These 6 Mistakes</span>
                      </button>
                    </div>
                  )}

                  {/* --------------------------------------------------------
                      FLOW 5: HIGH-CONVERSION SUBSCRIPTION PAYWALL (TAB 4 - "PRO")
                  -------------------------------------------------------- */}
                  {activeTab === 'pro' && (
                    <div className="space-y-4 pb-2">
                      {isProUnlocked ? (
                        <div className={`p-5 rounded-3xl border text-center space-y-4 ${appUI.card}`}>
                          <div className="w-14 h-14 rounded-2xl bg-[#059669]/15 text-[#059669] dark:text-emerald-400 flex items-center justify-center mx-auto">
                            <Award className="w-8 h-8" />
                          </div>
                          <div className="space-y-1">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-[#059669] dark:text-emerald-400">
                              PassTheory UK Pro Active
                            </span>
                            <h2 className="text-xl font-extrabold">
                              Full DVSA Access Unlocked!
                            </h2>
                            <p className={`text-xs leading-relaxed ${appUI.muted}`}>
                              You now have unlimited access to all 700+ official DVSA revision questions, 34 CGI hazard clips, and unlimited timed mock exams.
                            </p>
                          </div>
                          <button
                            onClick={() => startPracticeSession('mock')}
                            className="w-full py-3.5 rounded-2xl font-bold text-sm bg-[#005EB8] text-white shadow-lg cursor-pointer active:scale-[0.98]"
                          >
                            Launch Full DVSA Mock Exam
                          </button>
                        </div>
                      ) : (
                        <>
                          {/* Hero Header */}
                          <div className="p-4 rounded-3xl bg-gradient-to-br from-[#005EB8] via-[#1D4ED8] to-[#0F172A] text-white space-y-2.5 shadow-lg">
                            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-[10px] font-bold uppercase tracking-wider">
                              <Crown className="w-3 h-3 text-amber-300" />
                              <span>Official 2026 UK DVSA Revision</span>
                            </div>
                            <h1 className="text-[22px] font-extrabold leading-tight tracking-tight">
                              Pass Your UK Theory Test First Time
                            </h1>
                            <p className="text-xs text-sky-100 leading-relaxed">
                              97.4% of PassTheory Pro learners pass on their very first attempt at UK DVSA test centres.
                            </p>
                          </div>

                          {/* 3 Concise Value Bullets */}
                          <div className={`p-4 rounded-2xl border space-y-3 ${appUI.card}`}>
                            {[
                              {
                                title: '700+ DVSA Licensed Questions',
                                desc: 'Complete 2026 Car & Motorcycle bank + 34 CGI hazard clips'
                              },
                              {
                                title: 'Unlimited Mock Exams',
                                desc: 'Official 57-minute timed exams with 43/50 pass analytics'
                              },
                              {
                                title: 'Smart Mistake Trainer',
                                desc: 'Adaptive spaced-repetition drills for tricky road signs'
                              }
                            ].map((feat) => (
                              <div key={feat.title} className="flex items-start gap-2.5">
                                <div className="w-5 h-5 rounded-full bg-[#059669]/15 text-[#059669] dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                                </div>
                                <div>
                                  <div className="text-[13px] font-bold leading-none">
                                    {feat.title}
                                  </div>
                                  <div className={`text-[11px] mt-1 ${appUI.muted}`}>
                                    {feat.desc}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Interactive GBP (£) Plan Selector */}
                          <div className="space-y-2.5">
                            {/* Plan 1: 7-Day Free Trial */}
                            <button
                              onClick={() => setSelectedPlan('trial')}
                              className={`w-full p-3.5 rounded-2xl border text-left transition-all cursor-pointer active:scale-[0.98] flex items-center justify-between ${
                                selectedPlan === 'trial'
                                  ? 'border-[#005EB8] bg-[#005EB8]/10 ring-1 ring-[#005EB8]'
                                  : appUI.card
                              }`}
                            >
                              <div>
                                <div className="font-bold text-sm">7-Day Free Trial</div>
                                <div className={`text-xs mt-0.5 ${appUI.muted}`}>
                                  Then £6.99/mo • Cancel anytime in 1 tap
                                </div>
                              </div>
                              <div className="text-right">
                                <span className="font-extrabold text-base">£0.00</span>
                                <span className={`block text-[10px] ${appUI.faint}`}>today</span>
                              </div>
                            </button>

                            {/* Plan 2: Lifetime Pass — £14.99 one-time (Best Value) */}
                            <button
                              onClick={() => setSelectedPlan('lifetime')}
                              className={`w-full p-3.5 rounded-2xl border text-left transition-all cursor-pointer active:scale-[0.98] flex items-center justify-between relative ${
                                selectedPlan === 'lifetime'
                                  ? 'border-[#005EB8] bg-[#005EB8]/10 ring-1 ring-[#005EB8]'
                                  : appUI.card
                              }`}
                            >
                              <span className="absolute -top-2.5 right-3 px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider bg-[#059669] text-white shadow-sm">
                                Best Value
                              </span>
                              <div>
                                <div className="font-bold text-sm">Lifetime Pass</div>
                                <div className={`text-xs mt-0.5 ${appUI.muted}`}>
                                  One-time payment • No recurring bills
                                </div>
                              </div>
                              <div className="text-right">
                                <span className="font-extrabold text-base text-[#005EB8] dark:text-sky-400">
                                  £14.99
                                </span>
                                <span className={`block text-[10px] ${appUI.faint}`}>once</span>
                              </div>
                            </button>
                          </div>

                          {/* Purchase CTA */}
                          <button
                            onClick={handleUnlockPro}
                            disabled={isPurchasing}
                            className="w-full py-3.5 px-5 rounded-2xl font-bold text-sm bg-[#005EB8] hover:bg-[#004C97] text-white shadow-lg shadow-[#005EB8]/25 flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.98]"
                          >
                            <Lock className="w-4 h-4" />
                            <span>
                              {isPurchasing
                                ? 'Confirming with Apple Pay...'
                                : selectedPlan === 'lifetime'
                                ? 'Unlock Lifetime Pass — £14.99'
                                : 'Start 7-Day Free Trial'}
                            </span>
                          </button>

                          {/* 4.9★ UK App Store Social Proof */}
                          <div className={`p-3.5 rounded-2xl border space-y-1.5 ${appUI.cardSubtle}`}>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1 text-amber-500">
                                {[...Array(5)].map((_, i) => (
                                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                                ))}
                              </div>
                              <span className="text-[11px] font-bold">
                                4.9★ on UK App Store • 18,400+ Reviews
                              </span>
                            </div>
                            <p className={`text-[11px] italic ${appUI.muted}`}>
                              “Scored 49/50 at Manchester DVSA centre after 5 days with the Mistake Trainer!” — Chloe W., Verified UK Learner
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* ==============================================================
                STICKY 4-TAB MOBILE BOTTOM NAVIGATION BAR
            ============================================================== */}
            <nav
              aria-label="Mobile Bottom Navigation"
              className={`px-3 pt-2 pb-2 sm:pb-1 border-t backdrop-blur-xl grid grid-cols-4 gap-1 shrink-0 z-20 ${appUI.tabBar}`}
            >
              {[
                { id: 'home', label: 'Home', icon: Home },
                { id: 'practice', label: 'Practice', icon: BookOpen },
                { id: 'mistakes', label: 'Mistakes', icon: AlertTriangle, badge: '6' },
                { id: 'pro', label: 'Pro', icon: Crown }
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = !showOnboarding && activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setShowOnboarding(false);
                      setActiveTab(tab.id);
                    }}
                    className={`py-1.5 rounded-2xl flex flex-col items-center justify-center gap-1 relative transition-all cursor-pointer active:scale-95 ${
                      isActive
                        ? 'text-[#005EB8] dark:text-sky-400 font-bold'
                        : `${appUI.faint} font-medium hover:text-slate-600 dark:hover:text-slate-300`
                    }`}
                  >
                    <div className="relative">
                      <Icon className="w-5 h-5" />
                      {tab.badge && (
                        <span className="absolute -top-1.5 -right-2.5 px-1.5 py-0.2 rounded-full text-[9px] font-extrabold bg-[#DC2626] text-white leading-tight">
                          {tab.badge}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] tracking-tight">{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Bottom iOS Home Indicator Bar */}
            <div className={`hidden sm:flex justify-center pb-2 pt-1 shrink-0 ${appUI.tabBar}`}>
              <div
                className={`w-32 h-1 rounded-full ${
                  darkMode ? 'bg-slate-600' : 'bg-slate-900/80'
                }`}
              />
            </div>
          </div>
        </div>
      </main>

      {/* ====================================================================
          DEVELOPER HANDOFF: DESIGN SYSTEM & TOKENS DRAWER / MODAL
      ==================================================================== */}
      {tokensDrawerOpen && (
        <div
          onClick={() => setTokensDrawerOpen(false)}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex justify-end"
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-xl h-full overflow-y-auto border-l p-6 sm:p-8 space-y-8 shadow-2xl ${
              darkMode
                ? 'bg-[#0B0F19] border-slate-800 text-slate-100'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            {/* Drawer Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#005EB8] dark:text-sky-400">
                  Developer Handoff Specification
                </span>
                <h2 className="text-2xl font-extrabold tracking-tight mt-0.5">
                  PassTheory UK Design System
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Click any color token to copy hex code • WCAG AA/AAA verified contrast
                </p>
              </div>
              <button
                onClick={() => setTokensDrawerOpen(false)}
                aria-label="Close Design System Drawer"
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 1. Color Palette Swatches */}
            <section className="space-y-3">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                01. Color Palette &amp; Semantic Tokens
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {COLOR_TOKENS.map((swatch) => (
                  <button
                    key={swatch.token}
                    onClick={() => handleCopyHex(swatch.hex)}
                    className={`p-3 rounded-2xl border text-left flex items-center justify-between gap-3 transition-all cursor-pointer active:scale-[0.98] ${
                      darkMode
                        ? 'bg-[#131A2A] border-slate-800 hover:border-sky-500/50'
                        : 'bg-slate-50 border-slate-200 hover:border-[#005EB8]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        style={{ backgroundColor: swatch.hex }}
                        className="w-9 h-9 rounded-xl border border-black/15 shrink-0 shadow-sm"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-bold truncate">{swatch.name}</div>
                        <div className="text-[11px] font-mono text-slate-500 truncate">
                          {swatch.hex} • {swatch.contrast}
                        </div>
                      </div>
                    </div>
                    {copiedHex === swatch.hex ? (
                      <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </section>

            {/* 2. Typography Scale */}
            <section className="space-y-3">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                02. Typography Scale (Inter / SF Pro Display)
              </h3>
              <div
                className={`rounded-2xl border divide-y ${
                  darkMode
                    ? 'bg-[#131A2A] border-slate-800 divide-slate-800'
                    : 'bg-slate-50 border-slate-200 divide-slate-200'
                }`}
              >
                {TYPOGRAPHY_TOKENS.map((t) => (
                  <div key={t.role} className="p-3.5 flex items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-bold">{t.role}</div>
                      <div className="text-[11px] font-mono text-slate-500">{t.spec}</div>
                    </div>
                    <div className="text-sm font-bold text-right truncate max-w-[170px]">
                      {t.sample}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 3. 8pt Spacing & Radius Tokens */}
            <section className="space-y-3">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                03. 8pt Spatial Grid &amp; Corner Radii
              </h3>
              <div className="space-y-2">
                {SPACING_TOKENS.map((sp) => (
                  <div
                    key={sp.name}
                    className={`px-3.5 py-2.5 rounded-xl border flex items-center justify-between text-xs ${
                      darkMode
                        ? 'bg-[#131A2A] border-slate-800'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-[#005EB8] dark:text-sky-400 w-16">
                        {sp.px}
                      </span>
                      <span className="text-slate-500">{sp.use}</span>
                    </div>
                    <div
                      style={{ width: sp.px }}
                      className="h-3 rounded bg-[#005EB8]"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* 4. Interactive Component States Matrix */}
            <section className="space-y-3">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                04. Interactive Option &amp; Button States
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  {
                    id: 'default',
                    label: 'Default',
                    cls: darkMode
                      ? 'bg-[#131A2A] border-slate-700'
                      : 'bg-white border-slate-200'
                  },
                  {
                    id: 'pressed',
                    label: 'Pressed (0.98x)',
                    cls: 'scale-[0.97] border-[#005EB8] bg-[#005EB8]/5'
                  },
                  {
                    id: 'selected',
                    label: 'Selected',
                    cls: 'border-[#005EB8] bg-[#005EB8]/15 text-[#005EB8] dark:text-sky-300 font-bold'
                  },
                  {
                    id: 'correct',
                    label: 'Validated Pass',
                    cls: 'border-[#059669] bg-[#059669]/15 text-[#059669] dark:text-emerald-300 font-bold'
                  },
                  {
                    id: 'incorrect',
                    label: 'Validated Fail',
                    cls: 'border-[#DC2626] bg-[#DC2626]/15 text-[#DC2626] dark:text-rose-300 font-bold'
                  },
                  {
                    id: 'disabled',
                    label: 'Disabled',
                    cls: 'opacity-45 cursor-not-allowed border-slate-300 dark:border-slate-800'
                  }
                ].map((st) => (
                  <button
                    key={st.id}
                    onClick={() => setDemoStatePreview(st.id)}
                    className={`p-3 rounded-2xl border text-xs font-semibold text-center transition-all cursor-pointer ${st.cls} ${
                      demoStatePreview === st.id ? 'ring-2 ring-[#005EB8]/40' : ''
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </section>
          </aside>
        </div>
      )}
    </div>
  );
}