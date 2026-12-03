import { QUESTIONS, Group } from '../data/questions';

export type Level = 'low' | 'mid' | 'high';
export interface GroupResult { group: Group; label: string; desc: string; mean: number; pct: number; level: Level; count: number }
export interface Analysis {
  groups: GroupResult[]; top: { id: number; text: string; value: number }[];
  recommendation: 1 | 2 | 3; answered: number;
}

export const GROUP_INFO: Record<Group, { label: string; desc: string }> = {
  attention: { label: 'أعراض تشتت الانتباه', desc: 'التركيز، النسيان، التنظيم وإكمال المهام.' },
  hyper: { label: 'فرط الحركة والاندفاعية', desc: 'الحركة المستمرة، الانتظار، المقاطعة والتصرف السريع.' },
  childhood: { label: 'وجود الصعوبات منذ الطفولة', desc: 'هل كانت الأنماط موجودة في سنوات المدرسة الأولى.' },
  impact: { label: 'التأثير على الحياة اليومية', desc: 'الدراسة والعمل والمسؤوليات والجهد المبذول.' },
  related: { label: 'أعراض غير تشخيصية مرتبطة', desc: 'تسارع التفكير والتأجيل وغيرها؛ قد تظهر في حالات كثيرة ولا تُعد معياراً رسمياً.' }
};
export const GROUP_ORDER: Group[] = ['attention', 'hyper', 'childhood', 'impact', 'related'];

// الحدود هنا لتحديد "مستوى تكرار ما أبلغ عنه المستخدم" فقط، وليست احتمالاً للإصابة ولا معايير معتمدة.
const levelOf = (mean: number): Level => (mean >= 2.5 ? 'high' : mean >= 1.5 ? 'mid' : 'low');

// واجهة جاهزة لدمج أدوات معتمدة لاحقاً (ASRS v1.1، Vanderbilt، Conners...) دون تغيير الواجهة
export interface Scorer { name: string; run: (answers: Record<number, number>) => Analysis }

export function analyze(answers: Record<number, number>): Analysis {
  const groups: GroupResult[] = GROUP_ORDER.map(g => {
    const items = QUESTIONS.filter(x => x.group === g);
    const sum = items.reduce((s, x) => s + (answers[x.id] ?? 0), 0);
    const mean = sum / items.length;
    return { group: g, ...GROUP_INFO[g], mean, pct: Math.round((mean / 4) * 100), level: levelOf(mean), count: items.length };
  });
  const L = (g: Group) => groups.find(x => x.group === g)!.level;
  const coreHigh = L('attention') === 'high' || L('hyper') === 'high';
  const coreMid = L('attention') !== 'low' || L('hyper') !== 'low';
  let recommendation: 1 | 2 | 3 = 1;
  if (coreHigh && L('childhood') !== 'low' && L('impact') !== 'low') recommendation = 3;
  else if (coreMid || L('impact') === 'high') recommendation = 2;

  const top = QUESTIONS.filter(x => (answers[x.id] ?? 0) >= 3)
    .sort((a, b) => answers[b.id] - answers[a.id] || a.id - b.id).slice(0, 6)
    .map(x => ({ id: x.id, text: x.text, value: answers[x.id] }));
  return { groups, top, recommendation, answered: Object.keys(answers).length };
}

export const RECOMMENDATIONS: Record<1 | 2 | 3, { title: string; text: string }> = {
  1: { title: 'مؤشرات محدودة', text: 'إجاباتك لا تُظهر حالياً مجموعة واضحة من المؤشرات التي تستدعي تقييماً متخصصاً، لكن هذا لا يستبعد وجود ADHD. إذا كنت تعاني من صعوبات مستمرة تؤثر على حياتك، يمكنك مناقشتها مع مختص.' },
  2: { title: 'مؤشرات تستحق الانتباه', text: 'تشير بعض إجاباتك إلى وجود صعوبات في الانتباه أو التنظيم أو التحكم بالاندفاعية. قد يكون من المفيد مناقشة هذه الصعوبات مع طبيب أو أخصائي نفسي.' },
  3: { title: 'يُنصح بإجراء تقييم متخصص', text: 'تُظهر إجاباتك مجموعة من المؤشرات التي قد تتوافق مع بعض أعراض ADHD، خاصة إذا كانت موجودة منذ الطفولة وتؤثر على أكثر من جانب من حياتك. ننصحك بحجز موعد مع طبيب أو أخصائي مؤهل لإجراء تقييم شامل.' }
};
export const LEVEL_LABEL: Record<Level, string> = { low: 'تكرار منخفض', mid: 'تكرار متوسط', high: 'تكرار مرتفع' };
export const ANSWER_LABEL = ['أبداً', 'نادراً', 'أحياناً', 'غالباً', 'دائماً'];
