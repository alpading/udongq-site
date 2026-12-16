import ko from "../messages/ko.json";
import en from "../messages/en.json";

export const locales = ["ko", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ko";

export const messages = { ko, en } satisfies Record<Locale, typeof ko>;
export type Messages = typeof ko;

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
