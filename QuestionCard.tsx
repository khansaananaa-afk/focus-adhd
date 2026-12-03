import { Question, OPTIONS, AXES } from '../data/questions';

export default function QuestionCard({ q, value, onSelect }: { q: Question; value?: number; onSelect: (v: number) => void }) {
  return (
    <div key={q.id} className="card fade-in space-y-6">
      <span className="inline-block text-sm font-semibold text-navy bg-sky rounded-full px-3 py-1">
        المحور {q.axis}: {AXES[q.axis - 1]}
      </span>
      <h2 className="text-xl md:text-2xl font-bold leading-10 text-navy">{q.text}</h2>
      <div className="grid gap-3">
        {OPTIONS.map(o => (
          <button key={o.value} type="button" onClick={() => onSelect(o.value)} aria-pressed={value === o.value}
            className={`rounded-xl border-2 px-4 py-3 text-right font-semibold transition ${value === o.value ? 'border-navy bg-sky text-navy' : 'border-slate-200 hover:border-skyd'}`}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
