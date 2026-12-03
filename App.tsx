import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Brain, ShieldCheck } from 'lucide-react';
import HomePage from './components/HomePage';
import UserInformation from './components/UserInformation';
import Questionnaire from './components/Questionnaire';
import ResultsPage from './components/ResultsPage';
import PrivacyPolicy from './components/PrivacyPolicy';
import { useSession } from './session';
import { QUESTIONS } from './data/questions';

export default function App() {
  const { profile, answers } = useSession();
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  const hasProfile = !!(profile.age && profile.diagnosed && profile.first);
  const done = QUESTIONS.every(q => answers[q.id] !== undefined);
  return (
    <div className="min-h-screen flex flex-col">
      <header className="no-print bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-navy font-bold text-xl">
            <Brain className="w-7 h-7 text-skyd" /> <span dir="ltr">FOCUS</span>
          </Link>
          <Link to="/privacy" className="text-sm text-slate-500 flex items-center gap-1 hover:text-navy">
            <ShieldCheck className="w-4 h-4" /> الخصوصية
          </Link>
        </div>
      </header>
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/info" element={<UserInformation />} />
          <Route path="/test" element={hasProfile ? <Questionnaire /> : <Navigate to="/info" replace />} />
          <Route path="/results" element={done ? <ResultsPage /> : <Navigate to="/" replace />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="no-print text-center text-xs text-slate-500 py-6 px-4">
        هذا الفحص استكشافي وليس تشخيصاً طبياً، ولا يؤكد أو ينفي الإصابة بـ ADHD.
      </footer>
    </div>
  );
}
