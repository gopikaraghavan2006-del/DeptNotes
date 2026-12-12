export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-subtle bg-surface px-6 py-14 text-center shadow-card">
      <div className="relative mb-4 flex items-center justify-center">
        <svg
          width="112"
          height="92"
          viewBox="0 0 112 92"
          fill="none"
          aria-hidden="true"
          className="opacity-90"
        >
          <rect
            x="16"
            y="14"
            width="58"
            height="68"
            rx="10"
            fill="url(#emptyGrad1)"
            fillOpacity="0.18"
            stroke="#6366F1"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <rect
            x="34"
            y="8"
            width="60"
            height="72"
            rx="10"
            fill="url(#emptyGrad2)"
            fillOpacity="0.22"
            stroke="#22D3EE"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <line x1="46" y1="28" x2="82" y2="28" stroke="#8B5CF6" strokeWidth="3" strokeLinecap="round" />
          <line x1="46" y1="40" x2="76" y2="40" stroke="#6366F1" strokeOpacity="0.6" strokeWidth="3" strokeLinecap="round" />
          <line x1="46" y1="52" x2="68" y2="52" stroke="#22D3EE" strokeOpacity="0.6" strokeWidth="3" strokeLinecap="round" />
          <defs>
            <linearGradient id="emptyGrad1" x1="16" y1="14" x2="74" y2="82" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6366F1" />
              <stop offset="1" stopColor="#8B5CF6" />
            </linearGradient>
            <linearGradient id="emptyGrad2" x1="34" y1="8" x2="94" y2="80" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6366F1" />
              <stop offset="1" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
        </svg>
        {Icon && (
          <div className="absolute -bottom-1 right-1 flex h-10 w-10 items-center justify-center rounded-xl brand-gradient text-white shadow-glow">
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
      <h3 className="font-display text-lg font-semibold text-primary">{title}</h3>
      {description && <p className="mt-1.5 max-w-md text-sm text-secondary">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
