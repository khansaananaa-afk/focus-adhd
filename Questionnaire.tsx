import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { QUESTIONS } from '../data/questions';
import { useSession } from '../session';
import QuestionCard from './QuestionCard';
import ProgressBar from './ProgressBar';

export default function Questionnaire() {
  const { answers, setAnswer } = useSession();
  const [i, setI] = useState(0);
  const nav = useNavigate();
  const q = QUESTIONS[i];
  const last = i === QUESTIONS.length - 1;
  useEffect(() => window.scrollTo(0, 0), [i]);
  const next = () => (last ? nav('/results') : setI(i + 1));
  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <ProgressBar current={i + 1} total={QUESTIONS.length} />
      <QuestionCard key={q.id} q={q} value={answers[q.id]} onSelect={v => setAnswer(q.id, v)} />
      <div className="flex justify-between">
        <button className="btn-ghost" disabled={i === 0} onClick={() => setI(i - 1)}><ArrowRight className="w-5 h-5" /> السابق</button>
        <button className="btn-primary" disabled={answers[q.id] === undefined} onClick={next}>
          {last ? 'عرض النتائج' : 'التالي'} <ArrowLeft className="w-5 h-5" />
        </button>
      </div>
      {answers[q.id] === undefined && <p className="text-center text-sm text-slate-500">اختر إجابة للانتقال إلى السؤال التالي.</p>}
    </div>
  );
}
