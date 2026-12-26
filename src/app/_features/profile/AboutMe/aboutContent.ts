/** True when an optional text field has visible content. */
export const hasText = (value: string | undefined): value is string =>
    typeof value === "string" && value.trim().length > 0;

/** True when an optional list has at least one entry. */
export const hasItems = <T,>(items: readonly T[] | undefined): items is readonly T[] =>
    Array.isArray(items) && items.length > 0;

/**
 * Picks the About subtitle: `positioning` from the About data when provided,
 * otherwise the site copy. Returns `undefined` when the chosen text is blank,
 * so the subtitle is omitted cleanly.
 */
export const resolveAboutSubtitle = (
    positioning: string | undefined,
    fallback: string,
): string | undefined => {
    const chosen = positioning ?? fallback;
    return hasText(chosen) ? chosen : undefined;
};
