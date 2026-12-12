const BASE_FIELD =
  'w-full rounded-xl border border-subtle bg-page/70 px-3.5 py-2.5 text-sm text-primary placeholder:text-secondary/60 transition duration-150 focus:border-[#22D3EE] focus:bg-surface focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/30 disabled:cursor-not-allowed disabled:opacity-60';

export function Input({
  id,
  label,
  helperText,
  error,
  rightSlot,
  className = '',
  ...props
}) {
  return (
    <div>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-primary">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={id}
          className={`${BASE_FIELD} ${rightSlot ? 'pr-10' : ''} ${
            error ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/30' : ''
          } ${className}`}
          aria-invalid={error ? 'true' : undefined}
          {...props}
        />
        {rightSlot && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-2.5">{rightSlot}</div>
        )}
      </div>
      {error && <p className="mt-1 text-xs font-medium text-[#EF4444]">{error}</p>}
      {!error && helperText && <p className="mt-1 text-xs text-secondary">{helperText}</p>}
    </div>
  );
}

export function Textarea({ id, label, helperText, error, className = '', ...props }) {
  return (
    <div>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-primary">
          {label}
        </label>
      )}
      <textarea
        id={id}
        className={`${BASE_FIELD} ${
          error ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/30' : ''
        } ${className}`}
        aria-invalid={error ? 'true' : undefined}
        {...props}
      />
      {error && <p className="mt-1 text-xs font-medium text-[#EF4444]">{error}</p>}
      {!error && helperText && <p className="mt-1 text-xs text-secondary">{helperText}</p>}
    </div>
  );
}

export function Select({ id, label, helperText, error, children, className = '', ...props }) {
  return (
    <div>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-primary">
          {label}
        </label>
      )}
      <select
        id={id}
        className={`${BASE_FIELD} ${
          error ? 'border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/30' : ''
        } ${className}`}
        aria-invalid={error ? 'true' : undefined}
        {...props}
      >
        {children}
      </select>
      {error && <p className="mt-1 text-xs font-medium text-[#EF4444]">{error}</p>}
      {!error && helperText && <p className="mt-1 text-xs text-secondary">{helperText}</p>}
    </div>
  );
}

export default Input;
