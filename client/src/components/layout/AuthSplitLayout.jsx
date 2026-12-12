import { BookOpen, FileCheck2, Lock, Moon, ShieldCheck, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: 'Department-Scoped Access',
    desc: 'Every note enforces server-side visibility across departments.',
  },
  {
    icon: FileCheck2,
    title: 'Academic Formats Only',
    desc: 'PDF, PowerPoint, and Word verified by real magic-byte signatures.',
  },
  {
    icon: Lock,
    title: 'Private Server Vault',
    desc: 'No public URLs—previews and downloads stream through auth checks.',
  },
];

export default function AuthSplitLayout({ title, subtitle, children }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="relative flex min-h-screen bg-page text-primary">
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-subtle bg-surface text-secondary shadow-card transition hover:bg-raised hover:text-primary"
      >
        {isDark ? <Sun className="h-4 w-4 text-[#F59E0B]" /> : <Moon className="h-4 w-4 text-[#6366F1]" />}
      </button>

      {/* Gradient Hero Panel with Inline SVG Academic & Geometric Illustration */}
      <div className="relative hidden w-[48%] flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0B1020] via-[#312E81] to-[#6D28D9] p-12 text-white lg:flex">
        {/* Decorative geometric SVG pattern */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
          viewBox="0 0 800 900"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="660" cy="140" r="180" fill="#22D3EE" fillOpacity="0.22" />
          <circle cx="120" cy="760" r="220" fill="#8B5CF6" fillOpacity="0.28" />
          <path
            d="M0 240 H800 M0 480 H800 M0 720 H800 M200 0 V900 M480 0 V900"
            stroke="white"
            strokeOpacity="0.08"
            strokeWidth="1"
          />
          {/* Abstract floating documents & open book illustration */}
          <g transform="translate(470, 90) rotate(8)">
            <rect width="170" height="215" rx="18" fill="white" fillOpacity="0.1" stroke="white" strokeOpacity="0.3" strokeWidth="2" />
            <rect x="24" y="34" width="90" height="10" rx="5" fill="#22D3EE" fillOpacity="0.7" />
            <rect x="24" y="60" width="120" height="8" rx="4" fill="white" fillOpacity="0.4" />
            <rect x="24" y="80" width="102" height="8" rx="4" fill="white" fillOpacity="0.3" />
            <rect x="24" y="100" width="112" height="8" rx="4" fill="white" fillOpacity="0.3" />
            <rect x="24" y="136" width="54" height="44" rx="8" fill="#6366F1" fillOpacity="0.5" />
          </g>
          <g transform="translate(540, 220) rotate(-6)">
            <rect width="150" height="190" rx="16" fill="#0B1020" fillOpacity="0.45" stroke="#22D3EE" strokeOpacity="0.45" strokeWidth="2" />
            <path d="M35 70 C55 58, 70 58, 75 70 C80 58, 95 58, 115 70 V125 C95 113, 80 113, 75 125 C70 113, 55 113, 35 125 Z" fill="white" fillOpacity="0.25" stroke="white" strokeOpacity="0.65" strokeWidth="2" />
            <line x1="75" y1="70" x2="75" y2="125" stroke="white" strokeOpacity="0.65" strokeWidth="2" />
          </g>
        </svg>

        <div className="relative z-10 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl brand-gradient text-white shadow-glow">
            <BookOpen className="h-5 w-5" />
          </span>
          <div>
            <p className="font-display text-xl font-bold tracking-tight">DeptNotes</p>
            <p className="text-xs text-indigo-200">College Inter-Department Study Platform</p>
          </div>
        </div>

        <div className="relative z-10 space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-[#22D3EE]">
              Verified Academic Exchange
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight">
              Share academic notes securely across departments.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-indigo-100/90">
              Built for students, faculty, and department heads with strict magic-byte upload checks, private storage, and full auditability.
            </p>
          </div>

          <div className="space-y-3.5">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-white/15 bg-[#0B1020]/35 p-4 backdrop-blur-md"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#22D3EE]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <p className="mt-0.5 text-xs text-indigo-100/80">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <p className="relative z-10 text-xs text-indigo-200/80">
          DeptNotes · Zero public file URLs · Role-based security
        </p>
      </div>

      {/* Form Panel */}
      <div className="flex flex-1 items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl brand-gradient text-white shadow-glow">
              <BookOpen className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-lg font-bold text-primary">DeptNotes</p>
              <p className="text-xs text-secondary">Secure Academic Sharing</p>
            </div>
          </div>

          <div className="rounded-2xl border border-subtle bg-surface p-7 shadow-card sm:p-8">
            <h1 className="font-display text-2xl font-bold tracking-tight text-primary">
              {title}
            </h1>
            <p className="mt-1.5 text-sm text-secondary">{subtitle}</p>
            <div className="mt-6">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
