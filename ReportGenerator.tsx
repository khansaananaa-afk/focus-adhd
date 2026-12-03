import { useNavigate } from 'react-router-dom';
import { Download, Printer, RotateCcw, TriangleAlert } from 'lucide-react';
import { Analysis, RECOMMENDATIONS, LEVEL_LABEL } from '../lib/analysis';
import { useSession } from '../session';

export default function ReportGenerator({ analysis }: { analysis: Analysis }) {
  const { profile, reset } = useSession();
  const nav = useNavigate();
  const date = new Date().toLocaleDateString('ar-SY', { year: 'numeric', month: 'long', day: 'numeric' });
  const print = () => window.print();
  return (
    <section className="card space-y-5" id="report">
      <h2 className="text-xl font-bold text-navy">التقرير الشخصي</h2>
      <dl className="grid sm:grid-cols-3 gap-3 text-sm">
        <div className="bg-slate-50 rounded-xl p-3"><dt className="text-slate-500">تاريخ الفحص</dt><dd className="font-bold">{date}</dd></div>
        <div className="bg-slate-50 rounded-xl p-3"><dt className="text-slate-500">الفئة العمرية</dt><dd className="font-bold">{profile.age === '12-17' ? 'من 12 إلى 17 سنة' : '18 سنة فأكثر'}</dd></div>
        <div className="bg-slate-50 rounded-xl p-3"><dt className="text-slate-500">الأسئلة المجاب عنها</dt><dd className="font-bold">{analysis.answered} من 33</dd></div>
      </dl>
      <ul className="text-sm space-y-1">
        {analysis.groups.map(g => <li key={g.group}>• {g.label}: <b>{LEVEL_LABEL[g.level]}</b></li>)}
      </ul>
      <p className="text-sm"><b>التوصية:</b> {RECOMMENDATIONS[analysis.recommendation].title}</p>
      <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex gap-3 text-sm leading-7">
        <TriangleAlert className="text-amber-600 shrink-0" />
        <p>تنبيه طبي: هذا التقرير نتيجة فحص استكشافي ولا يُعد تشخيصاً طبياً. لا يؤكد ولا ينفي وجود ADHD، ولا يغني عن تقييم طبيب أو أخصائي نفسي مؤهل.</p>
      </div>
      <div className="no-print flex flex-wrap gap-3">
        <button className="btn-primary" onClick={print}><Download className="w-5 h-5" /> تحميل التقرير PDF</button>
        <button className="btn-ghost" onClick={print}><Printer className="w-5 h-5" /> طباعة التقرير</button>
        <button className="btn-ghost" onClick={() => { reset(); nav('/'); }}><RotateCcw className="w-5 h-5" /> إعادة الفحص</button>
      </div>
      <p className="no-print text-xs text-slate-500">لحفظ PDF: اختر «حفظ كـ PDF» كوجهة في نافذة الطباعة.</p>
    </section>
  );
}
