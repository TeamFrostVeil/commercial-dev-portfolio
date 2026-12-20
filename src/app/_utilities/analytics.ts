import type {AnalyticsProvider, IAnalyticsConfig} from "@/app/_models/siteConfig";

/** A script tag the Analytics component should render. */
export interface IAnalyticsScript {
    id: string;
    src?: string;
    /** Inline JavaScript (GA4 init only). */
    inline?: string;
    attributes?: Record<string, string>;
}

const GA4_ID = /^G-[A-Z0-9]{6,20}$/i;
// Hostname with at least one dot; labels of letters, digits and inner hyphens; no protocol, slash or whitespace.
const PLAUSIBLE_DOMAIN = /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
// Umami website IDs are UUIDs; also accept plain alphanumeric-hyphen IDs.
const UMAMI_ID = /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|[a-z0-9][a-z0-9-]{0,63})$/i;
// Printable URL characters only, so quotes, angle brackets, spaces and backslashes are rejected.
const SAFE_URL_CHARS = /^https:\/\/[A-Za-z0-9\-._~:/?#[\]@!$&'()*+,;=%]+$/;

const DEFAULT_SCRIPT_URL: Record<"plausible" | "umami", string> = {
    plausible: "https://plausible.io/js/script.js",
    umami: "https://cloud.umami.is/script.js",
};

/** True when the value is an absolute https:// URL with a host and no unsafe characters. */
export const isSafeHttpsUrl = (value: unknown): boolean => {
    if (typeof value !== "string" || !SAFE_URL_CHARS.test(value)) return false;
    // The character check above guarantees a parseable absolute URL, so URL parsing cannot throw here.
    const url = new URL(value);
    return url.hostname.length > 0 && url.username === "" && url.password === "";
};

/**
 * Picks the script URL for Plausible or Umami. Returns the default when no custom URL is set,
 * the custom URL when it is a safe https:// URL, and null when the custom URL is unsafe.
 */
const resolveScriptUrl = (provider: "plausible" | "umami", scriptUrl?: string): string | null => {
    if (scriptUrl === undefined || scriptUrl === "") return DEFAULT_SCRIPT_URL[provider];
    return isSafeHttpsUrl(scriptUrl) ? scriptUrl : null;
};

// The ID is already limited to letters, digits and a hyphen, so it is safe to place in the inline script.
const ga4Init = (id: string): string =>
    "window.dataLayer = window.dataLayer || [];" +
    "function gtag(){dataLayer.push(arguments);}" +
    "gtag('js', new Date());" +
    "gtag('config', '" + id + "');";

const buildGa4 = (id: string): IAnalyticsScript[] | null =>
    GA4_ID.test(id)
        ? [
            {id: "ga4-src", src: "https://www.googletagmanager.com/gtag/js?id=" + id},
            {id: "ga4-init", inline: ga4Init(id)},
        ]
        : null;

const buildHosted = (
    provider: "plausible" | "umami",
    id: string,
    scriptUrl: string | undefined,
): IAnalyticsScript[] | null => {
    const validId = provider === "plausible" ? PLAUSIBLE_DOMAIN.test(id) : UMAMI_ID.test(id);
    if (!validId) return null;
    const src = resolveScriptUrl(provider, scriptUrl);
    if (src === null) return null;
    const attribute = provider === "plausible" ? "data-domain" : "data-website-id";
    return [{id: provider + "-src", src, attributes: {[attribute]: id}}];
};

/**
 * Turns the analytics config into the scripts to render.
 * Returns an empty list (analytics off) for provider "", unknown providers, blank or malformed
 * IDs, and unsafe custom script URLs. Never throws.
 */
export const resolveAnalyticsScripts = (config: IAnalyticsConfig | undefined): IAnalyticsScript[] => {
    if (!config || typeof config.id !== "string" || typeof config.provider !== "string") return [];
    const id = config.id.trim();
    if (id === "") return [];
    const provider: AnalyticsProvider | string = config.provider.trim().toLowerCase();
    if (provider === "ga4") return buildGa4(id) ?? [];
    if (provider === "plausible" || provider === "umami") {
        return buildHosted(provider, id, config.scriptUrl) ?? [];
    }
    return [];
};
