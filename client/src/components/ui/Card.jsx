export function Card({ children, className = '' }) {
  return (
    <div
      className={`rounded-2xl border border-subtle bg-surface shadow-card transition-colors duration-150 ${className}`}
    >
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action, accent = false, className = '' }) {
  return (
    <div
      className={`flex flex-col gap-2 border-b border-subtle px-6 py-4 sm:flex-row sm:items-center sm:justify-between ${
        accent ? 'bg-gradient-to-r from-[#6366F1]/10 via-[#8B5CF6]/10 to-transparent' : ''
      } ${className}`}
    >
      <div>
        {title && <h2 className="font-display text-base font-semibold text-primary">{title}</h2>}
        {subtitle && <p className="mt-0.5 text-xs text-secondary">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function CardContent({ children, className = '' }) {
  return <div className={`p-6 ${className}`}>{children}</div>;
}

export default Card;
