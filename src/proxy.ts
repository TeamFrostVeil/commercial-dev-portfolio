import {NextResponse} from "next/server";
import type {NextRequest} from "next/server";
import {siteConfig} from "@/site.config";
import type {SectionId} from "@/app/_models/siteConfig";
import {sectionRoutes} from "@/app/sitemap";

/** Path of the root not-found route, which Next.js renders with the full layout and custom not-found page. */
const NOT_FOUND_PATH = "/_not-found";

/** The section whose route is this path (case-insensitive, optional trailing slash), if any. */
export const getSectionForPath = (pathname: string): SectionId | undefined => {
    const path = pathname.toLowerCase().replace(/\/+$/, "");
    return (Object.keys(sectionRoutes) as SectionId[]).find(
        (section) => sectionRoutes[section].toLowerCase() === path,
    );
};

/**
 * A switched-off section calls notFound() inside its page. For these prerendered routes Next.js
 * answers with HTTP 404 but an empty error shell, and the page's own metadata replaces the
 * not-found metadata after hydration. Rewriting to the not-found route first serves the same
 * response as an unknown URL: HTTP 404 with the full custom not-found page and its metadata.
 */
export function proxy(request: NextRequest) {
    const section = getSectionForPath(request.nextUrl.pathname);
    if (section && !siteConfig.sections[section]) {
        return NextResponse.rewrite(new URL(NOT_FOUND_PATH, request.url));
    }
    return NextResponse.next();
}

export const config = {
    matcher: ["/AboutMe", "/Experience", "/Projects", "/Articles", "/Contact", "/StyleGuide"],
};
