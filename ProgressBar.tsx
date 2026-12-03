export default function ProgressBar({ current, total }: { current: number; total: number }) {
  const pct = Math.round((current / total) * 100);
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm text-slate-600">
        <span>السؤال {current} من {total}</span><span>المتبقي: {total - current}</span>
      </div>
      <div className="h-3 rounded-full bg-slate-200 overflow-hidden" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-calm transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
