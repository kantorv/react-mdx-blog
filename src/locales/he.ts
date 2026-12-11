import type en from "./en";

/**
 * Typed as `typeof en`, so a key added to the English catalog and forgotten
 * here is a compile error rather than a string that silently falls back.
 */
const he: typeof en = {
  app: {
    /** The brand is a name, the same in every language. */
    brandText: "MDX Blog",
    description: "אתר תיעוד על React ו-MUI: עמודים שנכתבים כקובצי MDX, סרגל צד של התיקיות שלהם, ערכות נושא בהירות וכהות, אנגלית ועברית.",
    shareImageAlt: "הסמל של האתר: אריח כהה ועליו ספר פתוח לבן.",
  },
  nav: {
    ariaLabel: "ניווט ראשי",
    toggleColorMode: "מעבר בין מצב בהיר לכהה",
    switchLanguage: "החלפת שפה",
    switchLanguageConfirm: {
      title: "להחליף שפה?",
      message: "החלפת השפה טוענת את המסך מחדש — שינויים שלא נשמרו יאבדו.",
      confirm: "החלפה",
      cancel: "הישארות",
    },
    openFolder: "פתיחת {{name}}",
    closeFolder: "סגירת {{name}}",
    folders: {
      blog: "בלוג",
      development: "פיתוח",
    },
    blogArticle: "מאמר",
    designSystem: "מערכת העיצוב",
    mdxArticles: "מאמרים (עורך MDX)",
    mdxEditor: "עורך MDX",
    settingsAppearance: "מראה",
  },
  shell: {
    skipToMain: "דילוג לתוכן הראשי",
    openNav: "פתיחת הניווט",
    collapseNav: "צמצום הניווט",
    settings: "הגדרות",
    expandNav: "הרחבת הניווט",
    sourceCode: "קוד המקור ב-GitHub (נפתח בלשונית חדשה)",
    releaseNotes: "הערות גרסה (נפתח בלשונית חדשה), גרסה",
  },
  language: {
    en: "אנגלית",
    he: "עברית",
  },
  pages: {
    home: "דף הבית",
    designSystem: "מערכת העיצוב",
    mdxArticles: "מאמרים (עורך MDX)",
    mdxEditor: "עורך MDX",
    blog: "בלוג",
    settings: "הגדרות",
    notFound: "הדף לא נמצא",
  },
  home: {
    intro: "אתר תיעוד: כל עמוד הוא קובץ MDX במאגר, בתיקיות, באנגלית ובעברית. התחילו מהבלוג בסרגל הצד.",
  },
  notFound: {
    message: "אין דף בכתובת הזו.",
    home: "לדף הבית",
  },
  blog: {
    title: "בלוג",
    breadcrumbs: "המיקום בבלוג",
    folders: "תיקיות",
    articlesHeading: "מאמרים",
    articles_one: "מאמר אחד",
    articles_two: "שני מאמרים",
    articles_other: "{{count}} מאמרים",
    openFolder: "פתיחת {{name}}",
    noArticles: "אין כאן מאמרים עדיין",
    loading: "טוען את המאמר…",
    missingTitle: "לא נמצא",
    missingArticle: "אין מאמר בכתובת הזו.",
    missingFolder: "אין תיקיית בלוג בכתובת הזו.",
    draft: "טיוטה",
    sections: "פרקים",
    editInEditor: "עריכה בעורך ה-MDX",
    onThisPage: "בעמוד הזה",
    closeSections: "סגירת הפרקים",
    expandSection: "הרחבת {{name}}",
    collapseSection: "כיווץ {{name}}",
    published: "פורסם {{date}}",
    updated: "עודכן {{date}}",
    view: { label: "תצוגה", list: "רשימה", cards: "כרטיסים" },
    lobby: {
      caption: "כל התיקיות והמאמרים",
      hint: "מיון לפי עמודה מהכותרת שלה; פתיחה או סגירה של תיקייה בחץ שלה או בשורה שלה.",
      columns: { title: "כותרת", tags: "תגיות", languages: "שפות", date: "פורסם", updated: "עודכן" },
      search: "חיפוש במאמרים",
      clear: "ניקוי החיפוש",
      noMatch: "אין מאמר שמתאים לחיפוש",
      expandAll: "הרחבת הכול",
      collapseAll: "כיווץ הכול",
      expand: "הרחבת {{name}}",
      collapse: "כיווץ {{name}}",
      rowsPerPage: "שורות בעמוד",
    },
    callout: { note: "הערה", tip: "טיפ", warning: "אזהרה", danger: "סכנה" },
    mdx: {
      code: "קוד",
      table: "טבלה",
      taskDone: "בוצע:",
      taskOpen: "לביצוע:",
      diagram: "תרשים",
      diagramSource: "הצגת המקור של התרשים",
      diagramError: "אי אפשר לשרטט את התרשים הזה",
      tabs: "לשוניות",
    },
  },
  settings: {
    appearance: {
      intro: "בחרו איך האפליקציה נראית. ערכת נושא משנה את כל המסכים בבת אחת ונשמרת במכשיר הזה.",
      theme: "ערכת נושא",
      themes: {
        default: "ברירת מחדל",
        "high-contrast": "ניגודיות גבוהה",
        console: "מסוף",
      },
      modeNote: "לכל ערכת נושא יש גרסה בהירה וגרסה כהה; המתג בכותרת עובר ביניהן.",
      colorMode: "מצב צבע",
      light: "בהיר",
      dark: "כהה",
      system: "לפי המערכת",
      language: "שפה",
    },
  },
};

export default he;
