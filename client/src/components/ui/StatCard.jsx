import { Skeleton } from './Skeleton';

const ACCENTS = {
  indigo: {
    bar: 'from-[#6366F1] to-[#8B5CF6]',
    iconBg: 'bg-gradient-to-br from-[#6366F1] to-[#8B5CF6]',
    value: 'text-primary',
  },
  emerald: {
    bar: 'from-[#22C55E] to-[#10B981]',
    iconBg: 'bg-gradient-to-br from-[#22C55E] to-[#10B981]',
    value: 'text-[#16A34A] dark:text-[#4ADE80]',
  },
  cyan: {
    bar: 'from-[#06B6D4] to-[#22D3EE]',
    iconBg: 'bg-gradient-to-br from-[#06B6D4] to-[#22D3EE]',
    value: 'text-[#0891B2] dark:text-[#22D3EE]',
  },
  amber: {
    bar: 'from-[#F59E0B] to-[#F97316]',
    iconBg: 'bg-gradient-to-br from-[#F59E0B] to-[#F97316]',
    value: 'text-primary',
  },
};

export default function StatCard({
  label,
  value,
  subtext,
  icon: Icon,
  accent = 'indigo',
  loading = false,
}) {
  const cfg = ACCENTS[accent] || ACCENTS.indigo;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-subtle bg-surface p-5 shadow-card transition duration-150 hover:-translate-y-0.5 hover:bg-raised/40">
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${cfg.bar}`} />
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
            {label}
          </p>
          {loading ? (
            <Skeleton className="mt-3 h-8 w-20" />
          ) : (
            <p className={`mt-2.5 truncate font-display text-2xl font-bold capitalize ${cfg.value}`}>
              {value}
            </p>
          )}
          {subtext && <p className="mt-1 truncate text-xs text-secondary">{subtext}</p>}
        </div>

        {Icon && (
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-md ${cfg.iconBg}`}
          >
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
    </div>
  );
}
