import { useNavigate } from 'react-router-dom';
import { useSession, Profile } from '../session';
import { Users } from 'lucide-react';

function Group({ title, value, options, onChange }: { title: string; value: string; options: [string, string][]; onChange: (v: string) => void }) {
  return (
    <div className="space-y-3">
      <h2 className="font-bold text-navy">{title}</h2>
      <div className="grid sm:grid-cols-3 gap-3">
        {options.map(([v, label]) => (
          <button key={v} type="button" onClick={() => onChange(v)}
            className={`rounded-xl border-2 px-4 py-3 font-semibold transition ${value === v ? 'border-navy bg-sky text-navy' : 'border-slate-200 bg-white hover:border-skyd'}`}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function UserInformation() {
  const { profile, setProfile } = useSession();
  const nav = useNavigate();
  const set = (k: keyof Profile) => (v: string) => setProfile({ ...profile, [k]: v } as Profile);
  const ok = profile.age && profile.diagnosed && profile.first;
  return (
    <div className="card fade-in space-y-8">
      <div><h1 className="text-2xl font-bold text-navy">قبل أن نبدأ</h1><p className="text-slate-600 mt-1">ثلاثة أسئلة سريعة. لا نطلب اسمك أو رقمك أو بريدك.</p></div>
      <Group title="العمر" value={profile.age} onChange={set('age')} options={[['12-17', 'من 12 إلى 17 سنة'], ['18+', '18 سنة فأكثر']]} />
      {profile.age === '12-17' && (
        <div className="rounded-xl bg-sky p-4 flex gap-3 text-sm leading-7"><Users className="text-navy shrink-0" />
          <p>إذا كنت تحت 18 سنة، من المهم أن تشارك نتيجة الفحص مع ولي أمرك أو شخص بالغ تثق به عند طلب تقييم متخصص.</p></div>
      )}
      <Group title="هل سبق أن تم تشخيصك باضطراب ADHD؟" value={profile.diagnosed} onChange={set('diagnosed')} options={[['yes', 'نعم'], ['no', 'لا'], ['unsure', 'غير متأكد']]} />
      <Group title="هل هذه أول مرة تجري فيها فحصاً لأعراض ADHD؟" value={profile.first} onChange={set('first')} options={[['yes', 'نعم'], ['no', 'لا']]} />
      <div className="flex justify-between">
        <button className="btn-ghost" onClick={() => nav('/')}>رجوع</button>
        <button className="btn-primary" disabled={!ok} onClick={() => nav('/test')}>متابعة</button>
      </div>
    </div>
  );
}
