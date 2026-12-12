const VARIANTS = {
  primary:
    'brand-gradient text-white shadow-glow hover:brightness-110 active:scale-[0.98]',
  secondary:
    'border border-subtle bg-surface text-primary hover:bg-raised active:scale-[0.98]',
  danger:
    'bg-[#EF4444] text-white shadow-sm hover:bg-red-500 active:scale-[0.98]',
  ghost:
    'text-secondary hover:bg-raised hover:text-primary active:scale-[0.98]',
};

const SIZES = {
  sm: 'px-3 py-1.5 text-xs rounded-xl',
  md: 'px-4 py-2.5 text-sm rounded-xl',
  lg: 'px-5 py-3 text-sm rounded-xl',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  loading = false,
  disabled = false,
  className = '',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 font-semibold transition-all duration-150 disabled:cursor-not-allowed disabled:opacity-55 ${
        VARIANTS[variant] || VARIANTS.primary
      } ${SIZES[size] || SIZES.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
