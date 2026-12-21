export const DEFAULT_SITE_LANG = "en";

/** Basic BCP 47 language tag (e.g. "en", "es", "fr-CA", "zh-Hans-CN"). */
const BCP47_TAG_PATTERN = /^[a-z]{2,3}(?:-[A-Za-z0-9]{2,8})*$/i;

/** Returns a safe BCP 47 tag for <html lang="...">, falling back to "en" when blank or invalid. */
export const resolveSiteLang = (lang?: string): string => {
    const trimmed = lang?.trim();
    if (!trimmed || !BCP47_TAG_PATTERN.test(trimmed)) {
        return DEFAULT_SITE_LANG;
    }
    return trimmed;
};
