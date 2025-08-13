import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "th"],
  defaultLocale: "th",
  localePrefix: "as-needed", // หรือ 'as-needed' หรือ 'never' หรือ 'always'
  pathnames: {
    "/": "/",
    "/login": {
      en: "/login",
      th: "/login",
    },
  },
  localeDetection: false,
});
