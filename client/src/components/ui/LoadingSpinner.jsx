export default function LoadingSpinner({ label = 'Loading...' }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-12 text-secondary"
      role="status"
      aria-live="polite"
    >
      <div className="h-9 w-9 animate-spin rounded-full border-4 border-subtle border-t-[#6366F1]" />
      <p className="mt-3 text-sm font-medium">{label}</p>
    </div>
  );
}
