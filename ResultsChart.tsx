import { GroupResult, LEVEL_LABEL } from '../lib/analysis';

const color = { low: 'bg-skyd/50', mid: 'bg-skyd', high: 'bg-navy' };

export default function ResultsChart({ groups }: { groups: GroupResult[] }) {
  return (
    <div className="space-y-4">
      {groups.map(g => (
        <div key={g.group}>
          <div className="flex justify-between text-sm mb-1"><span className="font-semibold">{g.label}</span><span className="text-slate-500">{LEVEL_LABEL[g.level]}</span></div>
          <div className="h-4 rounded-full bg-slate-100 overflow-hidden">
            <div className={`h-full rounded-full ${color[g.level]} transition-all duration-700`} style={{ width: `${Math.max(g.pct, 3)}%` }} />
          </div>
        </div>
      ))}
      <p className="text-xs text-slate-500">الأشرطة تعبّر عن مدى تكرار ما أبلغت عنه من أعراض (من «أبداً» إلى «دائماً») وليست نسبة احتمال للإصابة.</p>
    </div>
  );
}
