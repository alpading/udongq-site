import { defineRouting } from "next-intl/routing";
import { defaultLocale, locales } from "@udongq/i18n";

export const routing = defineRouting({ locales, defaultLocale });
