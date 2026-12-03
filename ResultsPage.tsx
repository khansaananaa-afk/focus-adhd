import { analyze, RECOMMENDATIONS, ANSWER_LABEL, LEVEL_LABEL } from '../lib/analysis';
import { useSession } from '../session';
import ResultsChart from './ResultsChart';
import ReportGenerator from './ReportGenerator';

export default function ResultsPage() {
  const { answers, profile } = useSession();
  const a = analyze(answers);
  const rec = RECOMMENDATIONS[a.recommendation];
  const tone = a.recommendation === 3 ? 'bg-navy text-white' : a.recommendation === 2 ? 'bg-sky text-navy' : 'bg-calml text-navy';
  return (
    <div className="space-y-6 fade-in">
      <section className="card text-center space-y-2">
        <h1 className="text-2xl font-bold text-navy">شكراً لإكمالك الفحص</h1>
        <p className="text-slate-600">هذا ملخص استكشافي لما أبلغت عنه. هو ليس تشخيصاً ولا يصنّفك كمصاب أو غير مصاب.</p>
      </section>
      <section className={`rounded-2xl p-6 space-y-2 ${tone}`}>
        <p className="text-sm opacity-80">التوصية</p>
        <h2 className="text-xl font-bold">{rec.title}</h2>
        <p className="leading-8">{rec.text}</p>
        <p className="text-xs opacity-80">هذه الفئات تعبّر عن مستوى الحاجة إلى الاستفسار والتقييم، وليست درجات احتمالية للإصابة.</p>
      </section>
      {profile.diagnosed === 'yes' && <p className="card text-sm">ذكرت أنه سبق تشخيصك. ناقش هذه النتائج مع المختص الذي يتابع حالتك.</p>}
      {profile.age === '12-17' && <p className="card text-sm">يُفضّل مشاركة هذه النتائج مع ولي أمرك أو شخص بالغ تثق به لترتيب تقييم متخصص.</p>}
      <section className="card space-y-3"><h2 className="font-bold text-navy text-lg">ملخص الإجابات</h2><ResultsChart groups={a.groups} /></section>
      <section className="space-y-4">
        <h2 className="font-bold text-navy text-lg">تحليل كل محور</h2>
        {a.groups.map(g => (
          <div key={g.group} className="card">
            <div className="flex justify-between items-center"><h3 className="font-bold">{g.label}</h3><span className="text-sm text-skyd font-semibold">{LEVEL_LABEL[g.level]}</span></div>
            <p className="text-sm text-slate-600 mt-1">{g.desc}</p>
          </div>
        ))}
      </section>
      <section className="card space-y-3">
        <h2 className="font-bold text-navy text-lg">أكثر الصعوبات التي أبلغت عنها</h2>
        {a.top.length === 0 ? <p className="text-sm text-slate-600">لم تُجب بـ«غالباً» أو «دائماً» على أي سؤال.</p> :
          <ul className="space-y-2 text-sm">{a.top.map(t => <li key={t.id} className="flex justify-between gap-3 border-b border-slate-100 pb-2"><span>{t.text}</span><b className="shrink-0 text-navy">{ANSWER_LABEL[t.value]}</b></li>)}</ul>}
      </section>
      <ReportGenerator analysis={a} />
    </div>
  );
}
