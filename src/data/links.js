/*
 * נתוני דמה (Mock data)
 * ---------------------
 * הקישורים בקובץ זה מוגדרים ידנית לצורכי פיתוח והדגמה בלבד.
 * באפליקציה אמיתית, הקישורים היו נשלפים משרת (API) המחובר למסד נתונים,
 * ו-getLinks() הייתה מבצעת בקשת רשת (למשל fetch) במקום להחזיר מערך קבוע.
 *
 * This is mock data. A real application would retrieve the links from a
 * server connected to a database, and getLinks() would perform a network
 * request instead of returning a hard-coded array.
 */

const mockLinks = [
  {
    id: 1,
    title: "MDN Web Docs",
    description: "תיעוד מקיף ל-HTML, CSS ו-JavaScript.",
    url: "https://developer.mozilla.org/he/",
    category: "learning",
  },
  {
    id: 2,
    title: "JavaScript.info",
    description: "מדריך מודרני ל-JavaScript מהבסיס ועד נושאים מתקדמים.",
    url: "https://javascript.info/",
    category: "learning",
  },
  {
    id: 3,
    title: "web.dev",
    description: "מדריכים ושיטות עבודה מומלצות לבניית אתרים מהירים ונגישים.",
    url: "https://web.dev/",
    category: "learning",
  },
  {
    id: 4,
    title: "Visual Studio Code",
    description: "עורך קוד חינמי עם תוספים רבים.",
    url: "https://code.visualstudio.com/",
    category: "tools",
  },
  {
    id: 5,
    title: "Can I use",
    description: "בדיקת תמיכת דפדפנים ביכולות Web.",
    url: "https://caniuse.com/",
    category: "tools",
  },
  {
    id: 6,
    title: "Regex101",
    description: "בנייה ובדיקה של ביטויים רגולריים בזמן אמת.",
    url: "https://regex101.com/",
    category: "tools",
  },
  {
    id: 7,
    title: "Stack Overflow",
    description: "שאלות ותשובות של קהילת המפתחים.",
    url: "https://stackoverflow.com/",
    category: "community",
  },
  {
    id: 8,
    title: "GitHub Discussions",
    description: "דיונים וקהילות סביב פרויקטי קוד פתוח.",
    url: "https://github.com/discussions",
    category: "community",
  },
  {
    id: 9,
    title: "הפרופיל שלי ב-GitHub",
    description: "הפרויקטים והקוד שלי.",
    url: "https://github.com/idanAbutbul",
    category: "personal",
  },
  {
    id: 10,
    title: "הפרופיל שלי ב-LinkedIn",
    description: "ניסיון מקצועי ויצירת קשר.",
    url: "https://www.linkedin.com/in/idan-abutbul-218533274/",
    category: "personal",
  },
  {
    id: 11,
    title: "פרויקט הקישורים שלי",
    description: "הקוד של האתר שבניתי במסגרת הקורס.",
    url: "https://github.com/idanAbutbul/my-links",
    category: "personal",
  },
];

/**
 * מחזירה עותק של רשימת הקישורים.
 * @returns {Array<{id:number,title:string,description:string,url:string,category:string}>}
 */
export function getLinks() {
  return mockLinks.map((link) => ({ ...link }));
}