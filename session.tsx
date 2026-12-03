import { createContext, useContext, useState, ReactNode } from 'react';

export interface Profile {
  age: '12-17' | '18+' | '';
  diagnosed: 'yes' | 'no' | 'unsure' | '';
  first: 'yes' | 'no' | '';
}
export const EMPTY_PROFILE: Profile = { age: '', diagnosed: '', first: '' };

interface Ctx {
  profile: Profile; setProfile: (p: Profile) => void;
  answers: Record<number, number>; setAnswer: (id: number, v: number) => void;
  reset: () => void;
}
const SessionCtx = createContext<Ctx>(null as unknown as Ctx);
export const useSession = () => useContext(SessionCtx);

// الإجابات تبقى في ذاكرة الصفحة فقط (لا localStorage ولا أي إرسال)
export function SessionProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile>(EMPTY_PROFILE);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  return (
    <SessionCtx.Provider value={{
      profile, setProfile, answers,
      setAnswer: (id, v) => setAnswers(a => ({ ...a, [id]: v })),
      reset: () => { setProfile(EMPTY_PROFILE); setAnswers({}); }
    }}>{children}</SessionCtx.Provider>
  );
}
