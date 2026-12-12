import { AlertCircle, CheckCircle2, Info } from 'lucide-react';

const STYLES = {
  error: 'border-[#EF4444]/40 bg-[#EF4444]/10 text-[#DC2626] dark:text-[#FCA5A5]',
  success: 'border-[#22C55E]/40 bg-[#22C55E]/10 text-[#15803D] dark:text-[#86EFAC]',
  info: 'border-[#22D3EE]/40 bg-[#22D3EE]/10 text-[#0E7490] dark:text-[#67E8F9]',
};

export default function AlertBanner({ type = 'info', message }) {
  if (!message) return null;
  const Icon = type === 'error' ? AlertCircle : type === 'success' ? CheckCircle2 : Info;
  return (
    <div
      className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium ${STYLES[type]}`}
      role="alert"
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
      <span>{message}</span>
    </div>
  );
}
