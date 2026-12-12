const VARIANTS = {
  neutral: 'bg-raised text-secondary border border-subtle',
  success: 'bg-[#22C55E]/15 text-[#16A34A] dark:text-[#4ADE80] border border-[#22C55E]/30',
  warning: 'bg-[#F59E0B]/15 text-[#D97706] dark:text-[#FBBF24] border border-[#F59E0B]/30',
  danger: 'bg-[#EF4444]/15 text-[#DC2626] dark:text-[#F87171] border border-[#EF4444]/30',
  info: 'bg-[#22D3EE]/15 text-[#0891B2] dark:text-[#22D3EE] border border-[#22D3EE]/30',
  purple: 'bg-[#8B5CF6]/15 text-[#7C3AED] dark:text-[#A78BFA] border border-[#8B5CF6]/30',
  brand: 'brand-gradient text-white shadow-sm',
  dept: 'dept-bg text-white shadow-sm',
};

export default function Badge({ children, variant = 'neutral', className = '', style }) {
  return (
    <span
      style={style}
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
        VARIANTS[variant] || VARIANTS.neutral
      } ${className}`}
    >
      {children}
    </span>
  );
}
