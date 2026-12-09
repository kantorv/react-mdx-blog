import type { Library } from '../libraryTypes';
import { managers, tx } from './text';

/** Crumb, toasts for React — after Sonner's page: a short centred hero, a live demo of every kind beside its code, sizes, questions. */
export const crumb: Library = {
    id: 'crumb',
    name: 'Crumb',
    kind: tx('A toast component for React', 'רכיב הודעות קופצות ל-React'),
    follows: ['Sonner'],
    version: '1.7.3',
    license: 'MIT',
    stars: 9_700,
    weeklyDownloads: 1_900_000,
    sizeKb: 3.4,
    maintainers: 'Leila Haddad',
    install: managers('crumb'),
    hero: {
        layout: 'centered',
        title: tx('Toasts that know', 'הודעות שיודעות'),
        accent: tx('when to leave', 'מתי ללכת'),
        text: tx(
            'An opinionated toast component for React: one <Toaster />, a toast() call anywhere, and messages that queue, pause on hover and announce themselves to screen readers.',
            'רכיב הודעות קופצות דעתני ל-React: ‎<Toaster />‎ אחד, קריאה ל-toast()‎ מכל מקום, והודעות שעומדות בתור, עוצרות במעבר עכבר ומודיעות על עצמן לקוראי מסך.',
        ),
    },
    sections: [
        {
            kind: 'demo',
            id: 'try',
            nav: tx('Try it', 'נסו'),
            heading: tx('Try it', 'נסו'),
            intro: tx('Every kind of toast, live. Each button calls toast() with a different option.', 'כל סוגי ההודעות, חי. כל כפתור קורא ל-toast()‎ עם אפשרות אחרת.'),
            demo: 'crumb',
            code: `import { Toaster, toast } from 'crumb';

export const App = () => (
  <>
    <Toaster position="bottom-center" />
    <button onClick={() => toast.success('Changes saved')}>
      Save
    </button>
  </>
);

toast.promise(save(), {
  loading: 'Saving…',
  success: 'Saved',
  error: 'Could not save',
});`,
        },
        {
            kind: 'features',
            id: 'details',
            nav: tx('Details', 'פרטים'),
            heading: tx('The details, done', 'הפרטים, מטופלים'),
            items: [
                { icon: 'accessibility', title: tx('Announced', 'מוכרזות'), text: tx('Each toast is a live region: polite for news, assertive for errors.', 'כל הודעה היא אזור חי: מנומס לחדשות, תקיף לשגיאות.') },
                { icon: 'schedule', title: tx('Paused on hover and focus', 'עוצרות במעבר ובמיקוד'), text: tx('The timer stops while someone is reading or tabbing through it.', 'הטיימר עוצר בזמן שמישהו קורא או עובר עליה במקלדת.') },
                { icon: 'keyboard', title: tx('A key to reach them', 'מקש כדי להגיע אליהן'), text: tx('Alt+T moves the focus to the newest toast, and back.', 'Alt+T מעביר את המיקוד להודעה החדשה ביותר, וחזרה.') },
                { icon: 'visibility', title: tx('Reduced motion', 'פחות תנועה'), text: tx('Under prefers-reduced-motion toasts fade instead of sliding.', 'כשהמערכת מבקשת פחות תנועה, ההודעות מתעמעמות במקום להחליק.') },
            ],
        },
        {
            kind: 'sizes',
            id: 'size',
            heading: tx('What it adds to your bundle', 'מה זה מוסיף לחבילה'),
            intro: tx('Minified and gzipped, with React as a peer.', 'אחרי הקטנה ו-gzip, עם React כתלות עמית.'),
            items: [
                { name: 'Toaster', kb: 2.6 },
                { name: 'toast', kb: 0.5 },
                { name: 'toast.promise', kb: 0.3 },
            ],
        },
        {
            kind: 'faq',
            id: 'faq',
            nav: tx('FAQ', 'שאלות'),
            heading: tx('Questions', 'שאלות'),
            items: [
                { id: 'many', q: tx('What happens when many toasts arrive at once?', 'מה קורה כשהרבה הודעות מגיעות בבת אחת?'), a: tx('They queue: three show, stacked, and the rest wait their turn.', 'הן נכנסות לתור: שלוש מוצגות זו על זו, והשאר מחכות לתורן.') },
                { id: 'style', q: tx('Can I style them?', 'אפשר לעצב אותן?'), a: tx('Yes: every part takes a className, or render your own with toast.custom().', 'כן: כל חלק מקבל className, או מציירים רכיב משלכם עם toast.custom()‎.') },
                { id: 'ssr', q: tx('Does it work with server rendering?', 'זה עובד עם רינדור בשרת?'), a: tx('Yes: the Toaster renders nothing on the server and mounts on the client.', 'כן: ה-Toaster לא מצייר כלום בשרת ומתחבר בצד הלקוח.') },
            ],
        },
        {
            kind: 'cta',
            id: 'get-started',
            heading: tx('Your first toast in a minute', 'ההודעה הראשונה תוך דקה'),
            text: tx('Install it, put a Toaster at the root, and call toast() from anywhere.', 'מתקינים, שמים Toaster בשורש, וקוראים ל-toast()‎ מכל מקום.'),
        },
    ],
};
