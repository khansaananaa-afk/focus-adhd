import { Link } from 'react-router-dom';
import { Eye, Zap, Activity, Clock, ListChecks, Info, Brain } from 'lucide-react';

const cards = [
  { icon: Eye, title: 'تشتت الانتباه', text: 'صعوبة في التركيز، النسيان، وتنظيم المهام وإكمالها.' },
  { icon: Activity, title: 'فرط الحركة', text: 'حاجة مستمرة للحركة أو صعوبة في البقاء ساكناً لفترات طويلة.' },
  { icon: Zap, title: 'الاندفاعية', text: 'التصرف أو الكلام بسرعة قبل التفكير أو صعوبة الانتظار.' }
];

export default function HomePage() {
  return (
    <div className="fade-in space-y-8">
      <section className="text-center space-y-4 py-6">
        <div className="mx-auto w-20 h-20 rounded-full bg-sky flex items-center justify-center"><Brain className="w-10 h-10 text-navy" /></div>
        <p className="text-skyd font-bold" dir="ltr">FOCUS – ADHD Awareness &amp; Screening</p>
        <h1 className="text-3xl md:text-4xl font-bold text-navy">هل تعرف كيف يعمل عقلك؟</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">اكتشف أنماط التركيز والانتباه لديك من خلال فحص استكشافي يساعدك على فهم نفسك بشكل أفضل.</p>
        <p className="text-navy font-semibold">افهم طريقة عمل عقلك.</p>
      </section>
      <section className="card">
        <p className="leading-8 text-slate-700">ADHD هو اضطراب نمائي عصبي قد يؤثر على الانتباه وتنظيم المهام والتحكم بالاندفاعية ومستويات النشاط. تختلف أعراضه وتأثيراته من شخص لآخر.</p>
      </section>
      <section className="grid md:grid-cols-3 gap-4">
        {cards.map(c => (
          <div key={c.title} className="card text-center">
            <div className="mx-auto w-12 h-12 rounded-xl bg-sky flex items-center justify-center mb-3"><c.icon className="w-6 h-6 text-navy" /></div>
            <h3 className="font-bold text-navy mb-1">{c.title}</h3>
            <p className="text-sm text-slate-600">{c.text}</p>
          </div>
        ))}
      </section>
      <section className="grid sm:grid-cols-2 gap-4">
        <div className="card flex items-center gap-3"><Clock className="text-skyd" /><span>المدة التقريبية: 8 – 10 دقائق</span></div>
        <div className="card flex items-center gap-3"><ListChecks className="text-skyd" /><span>عدد الأسئلة: 33 سؤالاً</span></div>
      </section>
      <section className="rounded-2xl bg-calml border border-calm/30 p-5 flex gap-3">
        <Info className="text-calm shrink-0 mt-1" />
        <p className="text-slate-700 leading-7">تنبيه: هذا فحص استكشافي وليس تشخيصاً طبياً. لا يمكنه تأكيد أو نفي الإصابة بـ ADHD، والتشخيص يتم فقط من قبل طبيب أو أخصائي مؤهل.</p>
      </section>
      <div className="text-center"><Link to="/info" className="btn-primary text-lg">ابدأ الفحص</Link></div>
    </div>
  );
}
