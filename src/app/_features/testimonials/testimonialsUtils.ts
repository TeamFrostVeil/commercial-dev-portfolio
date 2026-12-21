import type {ITestimonial} from "@/app/_models/user";

/** Returns up to two uppercase initials for the circular monogram fallback. */
export const getAuthorInitials = (author: string): string => {
    const parts = author.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) {
        return "?";
    }
    if (parts.length === 1) {
        return parts[0].slice(0, 1).toUpperCase();
    }
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

/** Formats "Role · Company", omitting the separator and company when company is blank. */
export const formatAuthorMeta = (role: string, company?: string): string => {
    const trimmedRole = role.trim();
    const trimmedCompany = company?.trim();

    if (trimmedRole && trimmedCompany) {
        return trimmedRole + " · " + trimmedCompany;
    }
    return trimmedRole || trimmedCompany || "";
};

/**
 * Balanced responsive grid classes that avoid orphan cards at 768px (md):
 * - 1 item: single column with readable max width
 * - 2 or 4 items: 1 col -> 2 cols at md
 * - 3 items: 1 col through md (zero 768px orphan) -> 3 cols at lg
 * - 5+ items: 1 col -> 2 cols at md -> 3 cols at lg
 */
export const getTestimonialsGridClass = (count: number): string => {
    if (count <= 1) {
        return "grid-cols-1 max-w-2xl";
    }
    if (count === 2 || count === 4) {
        return "grid-cols-1 md:grid-cols-2";
    }
    if (count === 3) {
        return "grid-cols-1 lg:grid-cols-3";
    }
    return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
};

/** Filters out incomplete testimonial entries missing a quote or author. */
export const filterValidTestimonials = (testimonials?: ITestimonial[]): ITestimonial[] =>
    (testimonials ?? []).filter(
        (item) => item.quote.trim().length > 0 && item.author.trim().length > 0,
    );
