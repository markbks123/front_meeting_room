import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "th"],
  defaultLocale: "en",
  localePrefix: "as-needed", // หรือ 'as-needed' หรือ 'never' หรือ 'always'
  pathnames: {
    "/": "/",
    "/login": {
      en: "/login",
      th: "/login",
    },
    "/calendar":{
      en: "/calendar",
      th: "/calendar",
    }
  },
  localeDetection: false,
});
