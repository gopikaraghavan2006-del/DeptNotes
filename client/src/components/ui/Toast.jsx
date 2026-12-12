import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

const ICON_STYLES = {
  success: 'text-[#22C55E]',
  error: 'text-[#EF4444]',
  info: 'text-[#22D3EE]',
};

const BORDER_STYLES = {
  success: 'border-[#22C55E]/35',
  error: 'border-[#EF4444]/35',
  info: 'border-[#22D3EE]/35',
};

export default function ToastContainer({ toasts, onDismiss }) {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0"
      aria-live="polite"
      aria-label="Notifications"
    >
      {toasts.map((t) => {
        const Icon = t.type === 'success' ? CheckCircle2 : t.type === 'error' ? AlertCircle : Info;
        return (
          <div
            key={t.id}
            role="status"
            className={`flex items-start gap-3 rounded-2xl border bg-surface/95 p-4 text-primary shadow-2xl backdrop-blur-xl transition-all duration-150 ${
              BORDER_STYLES[t.type] || BORDER_STYLES.info
            }`}
          >
            <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${ICON_STYLES[t.type] || ICON_STYLES.info}`} />
            <div className="min-w-0 flex-1">
              {t.title && <p className="text-sm font-semibold text-primary">{t.title}</p>}
              <p className="mt-0.5 text-xs text-secondary">{t.message}</p>
            </div>
            <button
              type="button"
              onClick={() => onDismiss(t.id)}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 text-secondary hover:bg-raised hover:text-primary"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
