import { FileSpreadsheet, FileText, Presentation } from 'lucide-react';

const TYPE_STYLES = {
  '.pdf': {
    label: 'PDF',
    icon: FileText,
    tile: 'bg-gradient-to-br from-[#EF4444] to-[#DC2626] text-white shadow-sm shadow-red-500/25',
  },
  '.ppt': {
    label: 'PPT',
    icon: Presentation,
    tile: 'bg-gradient-to-br from-[#F97316] to-[#EA580C] text-white shadow-sm shadow-orange-500/25',
  },
  '.pptx': {
    label: 'PPTX',
    icon: Presentation,
    tile: 'bg-gradient-to-br from-[#F97316] to-[#EA580C] text-white shadow-sm shadow-orange-500/25',
  },
  '.doc': {
    label: 'DOC',
    icon: FileSpreadsheet,
    tile: 'bg-gradient-to-br from-[#3B82F6] to-[#2563EB] text-white shadow-sm shadow-blue-500/25',
  },
  '.docx': {
    label: 'DOCX',
    icon: FileSpreadsheet,
    tile: 'bg-gradient-to-br from-[#3B82F6] to-[#2563EB] text-white shadow-sm shadow-blue-500/25',
  },
};

export default function FileTypeTile({ extension = '.pdf', showLabel = true }) {
  const ext = String(extension).toLowerCase();
  const cfg = TYPE_STYLES[ext] || TYPE_STYLES['.pdf'];
  const Icon = cfg.icon;

  return (
    <div className="inline-flex items-center gap-2.5">
      <span
        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${cfg.tile}`}
        aria-hidden="true"
      >
        <Icon className="h-5 w-5" />
      </span>
      {showLabel && (
        <span className="font-mono text-xs font-bold tracking-wide text-primary">
          {cfg.label}
        </span>
      )}
    </div>
  );
}
