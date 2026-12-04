/**
 * Central site configuration — single source of truth for SEO,
 * branding, monetization and analytics identifiers.
 */
export const SITE = {
  name: "CalcuZakat",
  domain: "https://calcuzakat.netlify.app",
  titleAr: "حاسبة الزكاة الشرعية",
  tagline: "احسب زكاتك بدقة شرعية في دقائق",
  description:
    "حاسبة الزكاة الشرعية الأدق والأشمل مجاناً. احسب زكاة المال، الذهب، الفضة، الأسهم، العقارات، عروض التجارة، الأنعام، الزروع وزكاة الفطر بأسعار محدّثة ونصاب دقيق.",
  email: "mohamedkhairy0887@gmail.com",
  locale: "ar_AR",
  lang: "ar",
  themeColor: "#027a48",
  ogImage: "/assets/img/og-image.jpg",
  logo: "/assets/img/logo.webp",
  logoPng: "/assets/img/logo.png",
} as const;

/**
 * Monetization & analytics IDs.
 * Leave empty to disable — fill with real IDs to activate.
 *  - GA4:      "G-XXXXXXXXXX"
 *  - AdSense:  "ca-pub-XXXXXXXXXXXXXXXX"
 */
export const ANALYTICS = {
  ga4Id: "" as string, // ضع هنا معرّف Google Analytics 4 لاحقاً: "G-XXXXXXXXXX"
  adsenseClient: "ca-pub-7246907159112211" as string, // معرّف AdSense
  enableAds: false, // الإعلانات متوقفة مؤقتًا حتى تبني المواقع زيارات كافية
} as const;

export const NAV = [
  { href: "/#calculator", label: "الحاسبة" },
  { href: "/zakat", label: "أنواع الزكاة" },
  { href: "/hawl", label: "حاسبة الحول" },
  { href: "/blog", label: "المدونة" },
  { href: "/faq", label: "الأسئلة" },
  { href: "/glossary", label: "القاموس" },
] as const;

/**
 * Developer credit — single source of truth.
 * To white-label / remove the credit, set `show: false` (or delete this block
 * and its `<DeveloperCredit />` usage). All placements read from here.
 */
export const DEVELOPER = {
  show: true,
  name: "محمد خيري", // Arabic-language site
  nameEn: "Mohamed Khairy",
  role: "MERN Stack & AI Engineer",
  email: "mohamedkhairy0887@gmail.com",
  github: "https://github.com/mohamed-khairy-5i",
  linkedin: "https://www.linkedin.com/in/mohamed-khairy-5i/",
  portfolio: "https://mokhairy.netlify.app/",
} as const;

export const SOCIAL_SHARE = {
  whatsapp:
    "https://wa.me/?text=احسب%20زكاتك%20بدقة%20مع%20CalcuZakat%20https://calcuzakat.netlify.app",
  twitter:
    "https://twitter.com/intent/tweet?text=احسب%20زكاتك%20بدقة%20مع%20CalcuZakat&url=https://calcuzakat.netlify.app",
  facebook:
    "https://www.facebook.com/sharer/sharer.php?u=https://calcuzakat.netlify.app",
  telegram:
    "https://t.me/share/url?url=https://calcuzakat.netlify.app&text=احسب%20زكاتك%20بدقة",
} as const;
