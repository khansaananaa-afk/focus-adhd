import { Link } from 'react-router-dom';
export default function PrivacyPolicy() {
  const items = [
    'لا نطلب اسمك أو رقم هاتفك أو بريدك الإلكتروني.',
    'لا نخزّن إجاباتك في أي قاعدة بيانات ولا في المتصفح بشكل دائم.',
    'لا نرسل أي بيانات إلى أي جهة خارجية، ولا نستخدم أدوات تتبع إعلانية.',
    'تبقى إجاباتك في ذاكرة الصفحة مؤقتاً أثناء جلستك فقط، وتُمسح عند إعادة الفحص أو إغلاق الصفحة.',
    'الخط والموارد كلها مضمّنة في الموقع نفسه ولا تُحمَّل من خوادم خارجية.'
  ];
  return (
    <div className="card fade-in space-y-4">
      <h1 className="text-2xl font-bold text-navy">سياسة الخصوصية</h1>
      <ul className="space-y-3 leading-8 list-disc pr-5">{items.map(t => <li key={t}>{t}</li>)}</ul>
      <Link to="/" className="btn-primary">العودة للرئيسية</Link>
    </div>
  );
}
