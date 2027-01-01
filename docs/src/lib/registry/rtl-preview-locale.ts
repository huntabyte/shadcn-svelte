import { createContext } from "svelte";

export const rtlPreviewLocales = [
	{ value: "en", label: "English" },
	{ value: "ar", label: "Arabic (العربية)" },
	{ value: "he", label: "Hebrew (עברית)" },
] as const;

export type RtlPreviewLocale = (typeof rtlPreviewLocales)[number]["value"];

const [getLocale, setLocale] = createContext<() => RtlPreviewLocale>();

export const setRtlPreviewLocale = setLocale;

export function useRtlPreviewLocale(): () => RtlPreviewLocale {
	return getLocale() ?? (() => "ar");
}
