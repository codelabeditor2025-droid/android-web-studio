import { useEffect, useRef, useState } from "react";
import {
  Wifi,
  Signal,
  BatteryFull,
  Bluetooth,
  Moon,
  Plane,
  Flashlight,
  RotateCcw,
  Volume2,
  Sun,
  Search,
  ChevronLeft,
  Circle,
  Square,
  Phone,
  MessageSquare,
  Camera,
  Chrome,
  Music,
  Mail,
  Calendar,
  Settings,
  Image as ImageIcon,
  Clock,
  Calculator,
  Map,
  Youtube,
  Github,
  Bell,
  X,
  ArrowLeft,
  Send,
  Delete,
} from "lucide-react";

type AppId =
  | "phone" | "messages" | "camera" | "chrome" | "music" | "mail"
  | "calendar" | "settings" | "photos" | "clock" | "calculator"
  | "maps" | "youtube" | "github";

type AppDef = {
  id: AppId;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  bg: string;
  fg?: string;
};

const APPS: AppDef[] = [
  { id: "phone", name: "Phone", icon: Phone, bg: "bg-emerald-500" },
  { id: "messages", name: "Messages", icon: MessageSquare, bg: "bg-sky-500" },
  { id: "camera", name: "Camera", icon: Camera, bg: "bg-neutral-800" },
  { id: "chrome", name: "Chrome", icon: Chrome, bg: "bg-white", fg: "text-sky-600" },
  { id: "music", name: "Music", icon: Music, bg: "bg-rose-500" },
  { id: "mail", name: "Gmail", icon: Mail, bg: "bg-white", fg: "text-red-500" },
  { id: "calendar", name: "Calendar", icon: Calendar, bg: "bg-white", fg: "text-blue-600" },
  { id: "settings", name: "Settings", icon: Settings, bg: "bg-slate-700" },
  { id: "photos", name: "Photos", icon: ImageIcon, bg: "bg-gradient-to-br from-yellow-400 via-red-500 to-purple-600" },
  { id: "clock", name: "Clock", icon: Clock, bg: "bg-slate-900" },
  { id: "calculator", name: "Calculator", icon: Calculator, bg: "bg-orange-500" },
  { id: "maps", name: "Maps", icon: Map, bg: "bg-white", fg: "text-emerald-600" },
  { id: "youtube", name: "YouTube", icon: Youtube, bg: "bg-white", fg: "text-red-600" },
  { id: "github", name: "GitHub", icon: Github, bg: "bg-neutral-900" },
];

const DOCK_IDS: AppId[] = ["phone", "messages", "chrome", "camera"];

function useClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000 * 30);
    return () => clearInterval(id);
  }, []);
  return now;
}

export function AndroidPhone() {
  const now = useClock();
  const [screen, setScreen] = useState<"lock" | "home" | "drawer" | "app">("lock");
  const [activeApp, setActiveApp] = useState<AppId | null>(null);
  const [shade, setShade] = useState(false);
  const [dark, setDark] = useState(true);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const compute = () => {
      const el = wrapRef.current;
      if (!el) return;
      const { width, height } = el.getBoundingClientRect();
      const s = Math.min(width / 360, height / 740, 1);
      setScale(s > 0 ? s : 1);
    };
    compute();
    const ro = new ResizeObserver(compute);
    if (wrapRef.current) ro.observe(wrapRef.current);
    window.addEventListener("resize", compute);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", compute);
    };
  }, []);

  const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
  const dateStr = now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });

  const openApp = (id: AppId) => {
    setActiveApp(id);
    setScreen("app");
    setShade(false);
  };

  const goHome = () => {
    setScreen("home");
    setActiveApp(null);
    setShade(false);
  };

  const goBack = () => {
    if (shade) return setShade(false);
    if (screen === "app") return goHome();
    if (screen === "drawer") return setScreen("home");
    if (screen === "home") return setScreen("lock");
  };

  return (
    <div ref={wrapRef} className="relative w-full h-full flex items-center justify-center">
      <div
        style={{ transform: `scale(${scale})`, transformOrigin: "center center" }}
        className="relative w-[360px] h-[740px] rounded-[48px] bg-neutral-950 p-3 shadow-2xl ring-1 ring-white/10 shrink-0"
      >
      {/* side buttons */}
      <div className="absolute -left-1 top-32 h-16 w-1 rounded-l bg-neutral-800" />
      <div className="absolute -right-1 top-28 h-10 w-1 rounded-r bg-neutral-800" />
      <div className="absolute -right-1 top-44 h-20 w-1 rounded-r bg-neutral-800" />

      <div className={`relative h-full w-full overflow-hidden rounded-[38px] ${dark ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-900"}`}>
        {/* wallpaper */}
        <div
          className={`absolute inset-0 ${
            dark
              ? "bg-[radial-gradient(circle_at_20%_0%,#1e3a8a_0%,#0f172a_40%,#020617_100%)]"
              : "bg-[radial-gradient(circle_at_20%_0%,#bae6fd_0%,#e0e7ff_40%,#f8fafc_100%)]"
          }`}
        />

        {/* Screens */}
        {screen === "lock" && <LockScreen time={time} dateStr={dateStr} onUnlock={() => setScreen("home")} />}
        {screen === "home" && (
          <HomeScreen onOpenApp={openApp} onOpenDrawer={() => setScreen("drawer")} time={time} dateStr={dateStr} />
        )}
        {screen === "drawer" && <AppDrawer onOpenApp={openApp} />}
        {screen === "app" && activeApp && <AppView appId={activeApp} onBack={goHome} />}

        {/* Status bar + gesture area — hidden on lock */}
        {screen !== "lock" && (
          <StatusBar time={time} dark={dark} onPullDown={() => setShade(true)} />
        )}

        {/* Notification shade */}
        <NotificationShade
          open={shade}
          onClose={() => setShade(false)}
          time={time}
          dateStr={dateStr}
          dark={dark}
          onToggleDark={() => setDark((d) => !d)}
        />

        {/* Nav bar */}
        {screen !== "lock" && (
          <NavBar
            onBack={goBack}
            onHome={goHome}
            onRecents={() => setScreen("drawer")}
          />
        )}
      </div>
      </div>
    </div>
  );
}

/* ---------------- Status Bar ---------------- */

function StatusBar({ time, dark, onPullDown }: { time: string; dark: boolean; onPullDown: () => void }) {
  const startY = useRef<number | null>(null);
  return (
    <div
      className={`absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 pt-2 pb-2 text-xs font-medium select-none ${dark ? "text-white" : "text-slate-900"}`}
      onMouseDown={(e) => (startY.current = e.clientY)}
      onMouseUp={(e) => {
        if (startY.current !== null && e.clientY - startY.current > 30) onPullDown();
        startY.current = null;
      }}
      onTouchStart={(e) => (startY.current = e.touches[0].clientY)}
      onTouchEnd={(e) => {
        if (startY.current !== null && e.changedTouches[0].clientY - startY.current > 30) onPullDown();
        startY.current = null;
      }}
      onClick={onPullDown}
      role="button"
      aria-label="Open notification shade"
    >
      <span className="tabular-nums">{time}</span>
      <div className="absolute left-1/2 top-1.5 h-4 w-20 -translate-x-1/2 rounded-full bg-black" />
      <div className="flex items-center gap-1.5">
        <Signal className="h-3.5 w-3.5" />
        <Wifi className="h-3.5 w-3.5" />
        <BatteryFull className="h-3.5 w-3.5" />
      </div>
    </div>
  );
}

/* ---------------- Lock Screen ---------------- */

function LockScreen({ time, dateStr, onUnlock }: { time: string; dateStr: string; onUnlock: () => void }) {
  return (
    <button
      onClick={onUnlock}
      className="absolute inset-0 z-30 flex flex-col items-center justify-between py-16 text-white"
      aria-label="Unlock phone"
    >
      <div className="flex flex-col items-center pt-12">
        <Bell className="h-6 w-6 opacity-60" />
        <div className="mt-10 text-7xl font-light tabular-nums">{time}</div>
        <div className="mt-2 text-sm opacity-80">{dateStr}</div>
      </div>
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 rounded-full border-2 border-white/60 flex items-center justify-center animate-pulse">
          <ChevronLeft className="h-5 w-5 rotate-90" />
        </div>
        <span className="text-xs opacity-70">Swipe up to unlock</span>
      </div>
    </button>
  );
}

/* ---------------- Home Screen ---------------- */

function HomeScreen({
  onOpenApp,
  onOpenDrawer,
  time,
  dateStr,
}: {
  onOpenApp: (id: AppId) => void;
  onOpenDrawer: () => void;
  time: string;
  dateStr: string;
}) {
  const homeApps = APPS.filter((a) => !DOCK_IDS.includes(a.id)).slice(0, 12);
  return (
    <div className="absolute inset-0 z-10 flex flex-col px-5 pt-12 pb-24">
      {/* Clock widget */}
      <div className="mt-4 mb-6 text-white">
        <div className="text-5xl font-light tabular-nums leading-none">{time}</div>
        <div className="mt-1 text-sm opacity-80">{dateStr}</div>
      </div>

      {/* Search pill */}
      <div className="mb-6 flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-4 py-2 text-sm text-white/90">
        <Search className="h-4 w-4" />
        <span>Search apps & web</span>
      </div>

      {/* App grid */}
      <div className="grid grid-cols-4 gap-y-5 gap-x-2">
        {homeApps.map((app) => (
          <AppIcon key={app.id} app={app} onClick={() => onOpenApp(app.id)} />
        ))}
      </div>

      {/* Drawer handle */}
      <button
        onClick={onOpenDrawer}
        className="absolute bottom-24 left-1/2 -translate-x-1/2 h-1.5 w-14 rounded-full bg-white/60"
        aria-label="Open app drawer"
      />

      {/* Dock */}
      <div className="absolute bottom-14 left-4 right-4 flex justify-around rounded-3xl bg-white/10 backdrop-blur-xl px-3 py-3">
        {DOCK_IDS.map((id) => {
          const app = APPS.find((a) => a.id === id)!;
          return <AppIcon key={app.id} app={app} onClick={() => onOpenApp(app.id)} hideLabel />;
        })}
      </div>
    </div>
  );
}

function AppIcon({ app, onClick, hideLabel }: { app: AppDef; onClick: () => void; hideLabel?: boolean }) {
  const Icon = app.icon;
  return (
    <button onClick={onClick} className="flex flex-col items-center gap-1.5 group">
      <div className={`h-12 w-12 rounded-2xl ${app.bg} flex items-center justify-center shadow-lg transition-transform group-active:scale-90`}>
        <Icon className={`h-6 w-6 ${app.fg ?? "text-white"}`} />
      </div>
      {!hideLabel && <span className="text-[11px] text-white/90">{app.name}</span>}
    </button>
  );
}

/* ---------------- App Drawer ---------------- */

function AppDrawer({ onOpenApp }: { onOpenApp: (id: AppId) => void }) {
  const [q, setQ] = useState("");
  const filtered = APPS.filter((a) => a.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="absolute inset-0 z-10 bg-slate-900/80 backdrop-blur-xl px-5 pt-12 pb-24 overflow-y-auto animate-fade-in">
      <div className="mt-4 mb-5 flex items-center gap-2 rounded-full bg-white/15 px-4 py-2.5 text-sm text-white">
        <Search className="h-4 w-4 opacity-70" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search apps"
          className="flex-1 bg-transparent outline-none placeholder:text-white/50"
        />
      </div>
      <div className="grid grid-cols-4 gap-y-5 gap-x-2">
        {filtered.map((app) => (
          <AppIcon key={app.id} app={app} onClick={() => onOpenApp(app.id)} />
        ))}
      </div>
    </div>
  );
}

/* ---------------- Notification Shade ---------------- */

function NotificationShade({
  open, onClose, time, dateStr, dark, onToggleDark,
}: {
  open: boolean; onClose: () => void; time: string; dateStr: string; dark: boolean; onToggleDark: () => void;
}) {
  const [wifi, setWifi] = useState(true);
  const [bt, setBt] = useState(false);
  const [plane, setPlane] = useState(false);
  const [torch, setTorch] = useState(false);
  const [rotate, setRotate] = useState(true);
  const [sound, setSound] = useState(true);

  const tiles: [React.ComponentType<{ className?: string }>, string, boolean, () => void][] = [
    [Wifi, "Wi‑Fi", wifi, () => setWifi(!wifi)],
    [Bluetooth, "Bluetooth", bt, () => setBt(!bt)],
    [Plane, "Airplane", plane, () => setPlane(!plane)],
    [Flashlight, "Flashlight", torch, () => setTorch(!torch)],
    [RotateCcw, "Auto-rotate", rotate, () => setRotate(!rotate)],
    [Volume2, "Sound", sound, () => setSound(!sound)],
    [dark ? Sun : Moon, dark ? "Light" : "Dark", dark, onToggleDark],
    [Bell, "Do not disturb", false, () => {}],
  ];

  return (
    <>
      {open && <div className="absolute inset-0 z-40 bg-black/40" onClick={onClose} />}
      <div
        className={`absolute inset-x-0 top-0 z-50 rounded-b-3xl bg-slate-900/95 backdrop-blur-xl text-white shadow-2xl transition-transform duration-300 ${
          open ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 pt-3 text-xs">
          <span className="tabular-nums">{time}</span>
          <div className="flex items-center gap-1.5">
            <Signal className="h-3.5 w-3.5" />
            <Wifi className="h-3.5 w-3.5" />
            <BatteryFull className="h-3.5 w-3.5" />
          </div>
        </div>

        <div className="px-5 pt-2 text-xs opacity-70">{dateStr}</div>

        {/* Quick settings */}
        <div className="grid grid-cols-4 gap-3 px-5 py-4">
          {tiles.map(([Icon, label, on, toggle], i) => (
            <button
              key={i}
              onClick={toggle}
              className={`flex flex-col items-center gap-1.5 rounded-2xl py-3 text-[10px] transition ${
                on ? "bg-sky-500 text-white" : "bg-white/10 text-white/80"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="leading-tight">{label}</span>
            </button>
          ))}
        </div>

        {/* Brightness */}
        <div className="px-5 pb-3">
          <div className="flex items-center gap-3 rounded-full bg-white/10 px-3 py-2">
            <Sun className="h-4 w-4" />
            <div className="h-1 flex-1 rounded-full bg-white/20">
              <div className="h-full w-2/3 rounded-full bg-white" />
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="px-5 pb-5 space-y-2">
          <NotificationCard app="Messages" title="Alex" body="Hey are you free tonight?" time="now" />
          <NotificationCard app="Gmail" title="GitHub" body="New pull request in droidsim/ui" time="2m" />
          <NotificationCard app="Calendar" title="Standup" body="Starting in 15 minutes" time="14m" />
        </div>

        <div className="flex justify-center pb-2">
          <button onClick={onClose} aria-label="Close shade" className="h-1 w-10 rounded-full bg-white/40" />
        </div>
      </div>
    </>
  );
}

function NotificationCard({ app, title, body, time }: { app: string; title: string; body: string; time: string }) {
  return (
    <div className="rounded-2xl bg-white/10 p-3">
      <div className="flex items-center justify-between text-[10px] opacity-70">
        <span>{app}</span>
        <span>{time}</span>
      </div>
      <div className="text-sm font-medium mt-0.5">{title}</div>
      <div className="text-xs opacity-80">{body}</div>
    </div>
  );
}

/* ---------------- Nav Bar ---------------- */

function NavBar({ onBack, onHome, onRecents }: { onBack: () => void; onHome: () => void; onRecents: () => void }) {
  return (
    <div className="absolute inset-x-0 bottom-0 z-30 flex items-center justify-around bg-black/40 backdrop-blur px-6 py-3">
      <button onClick={onBack} aria-label="Back" className="text-white/90 p-2">
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button onClick={onHome} aria-label="Home" className="text-white/90 p-2">
        <Circle className="h-5 w-5" />
      </button>
      <button onClick={onRecents} aria-label="Recents" className="text-white/90 p-2">
        <Square className="h-4 w-4" />
      </button>
    </div>
  );
}

/* ---------------- Apps ---------------- */

function AppView({ appId, onBack }: { appId: AppId; onBack: () => void }) {
  const app = APPS.find((a) => a.id === appId)!;
  const Icon = app.icon;
  return (
    <div className="absolute inset-0 z-10 bg-slate-100 text-slate-900 flex flex-col pb-14 animate-scale-in origin-center">
      <div className={`flex items-center gap-3 px-4 pt-10 pb-3 ${app.bg} ${app.fg ?? "text-white"}`}>
        <button onClick={onBack} aria-label="Back">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <Icon className="h-5 w-5" />
        <div className="font-semibold">{app.name}</div>
      </div>
      <div className="flex-1 overflow-y-auto">
        {appId === "calculator" && <CalculatorApp />}
        {appId === "messages" && <MessagesApp />}
        {appId === "clock" && <ClockApp />}
        {appId === "settings" && <SettingsApp />}
        {appId === "chrome" && <BrowserApp />}
        {!["calculator", "messages", "clock", "settings", "chrome"].includes(appId) && (
          <PlaceholderApp name={app.name} />
        )}
      </div>
    </div>
  );
}

function PlaceholderApp({ name }: { name: string }) {
  return (
    <div className="h-full flex flex-col items-center justify-center gap-2 text-slate-500 p-8 text-center">
      <div className="text-lg font-medium text-slate-700">{name}</div>
      <p className="text-sm">This is a mockup of the {name} app.</p>
    </div>
  );
}

function CalculatorApp() {
  const [expr, setExpr] = useState("");
  const [result, setResult] = useState("0");
  const press = (k: string) => {
    if (k === "C") { setExpr(""); setResult("0"); return; }
    if (k === "=") {
      try {
        // eslint-disable-next-line no-new-func
        const v = Function(`return (${expr.replace(/×/g, "*").replace(/÷/g, "/")})`)();
        setResult(String(v));
      } catch { setResult("Error"); }
      return;
    }
    if (k === "⌫") { setExpr(expr.slice(0, -1)); return; }
    setExpr(expr + k);
  };
  const keys = ["C","⌫","%","÷","7","8","9","×","4","5","6","-","1","2","3","+","0",".","="];
  return (
    <div className="flex flex-col h-full p-4 bg-white">
      <div className="flex-1 flex flex-col items-end justify-end gap-1 pb-4">
        <div className="text-sm text-slate-400 min-h-5">{expr || " "}</div>
        <div className="text-4xl font-light tabular-nums">{result}</div>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {keys.map((k) => (
          <button
            key={k}
            onClick={() => press(k)}
            className={`h-12 rounded-2xl font-medium text-lg ${
              ["÷","×","-","+","="].includes(k) ? "bg-orange-500 text-white" :
              ["C","⌫","%"].includes(k) ? "bg-slate-200 text-slate-800" :
              "bg-slate-100 text-slate-900"
            } ${k === "0" ? "col-span-1" : ""}`}
          >
            {k === "⌫" ? <Delete className="h-4 w-4 mx-auto" /> : k}
          </button>
        ))}
      </div>
    </div>
  );
}

function MessagesApp() {
  const [msgs, setMsgs] = useState([
    { me: false, text: "Hey! How's it going?" },
    { me: true, text: "Good — just testing this mockup 😄" },
    { me: false, text: "Looks pretty real!" },
  ]);
  const [input, setInput] = useState("");
  const send = () => {
    if (!input.trim()) return;
    setMsgs([...msgs, { me: true, text: input }]);
    setInput("");
    setTimeout(() => setMsgs((m) => [...m, { me: false, text: "Nice one 👍" }]), 700);
  };
  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2">
        {msgs.map((m, i) => (
          <div key={i} className={`flex ${m.me ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[75%] rounded-2xl px-3 py-2 text-sm ${m.me ? "bg-sky-500 text-white" : "bg-white text-slate-900 border border-slate-200"}`}>
              {m.text}
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 p-2 border-t border-slate-200 bg-white">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Message"
          className="flex-1 rounded-full bg-slate-100 px-4 py-2 text-sm outline-none"
        />
        <button onClick={send} className="h-9 w-9 rounded-full bg-sky-500 text-white flex items-center justify-center">
          <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function ClockApp() {
  const [t, setT] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setT(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="h-full flex flex-col items-center justify-center bg-white">
      <div className="text-6xl font-light tabular-nums">{t.toLocaleTimeString([], { hour12: false })}</div>
      <div className="text-slate-500 mt-2">{t.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}</div>
    </div>
  );
}

function SettingsApp() {
  const items = ["Network & internet", "Connected devices", "Apps", "Notifications", "Battery", "Storage", "Display", "Sound", "Privacy", "Location", "System", "About phone"];
  return (
    <div className="bg-white divide-y divide-slate-100">
      {items.map((it) => (
        <div key={it} className="px-4 py-3 text-sm text-slate-800 flex items-center justify-between">
          <span>{it}</span>
          <ChevronLeft className="h-4 w-4 rotate-180 text-slate-400" />
        </div>
      ))}
    </div>
  );
}

function BrowserApp() {
  const [url, setUrl] = useState("lovable.dev");
  return (
    <div className="flex flex-col h-full bg-white">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-slate-200">
        <div className="flex-1 flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-sm">
          <Search className="h-3.5 w-3.5 text-slate-500" />
          <input value={url} onChange={(e) => setUrl(e.target.value)} className="flex-1 bg-transparent outline-none" />
        </div>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center gap-3 text-center p-6">
        <Chrome className="h-12 w-12 text-sky-500" />
        <div className="text-lg font-medium">{url}</div>
        <p className="text-sm text-slate-500">This is a stubbed browser view — no real network requests are made.</p>
      </div>
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const _keepIconImports = { X, Mail };