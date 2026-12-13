import {notFound} from "next/navigation";
import {siteConfig} from "@/site.config";
import type {INavigation} from "@/app/_models/navigation";
import type {SectionId} from "@/app/_models/siteConfig";

export const isSectionEnabled = (section: SectionId): boolean =>
    siteConfig.sections[section];

export const getEnabledNavigation = (): INavigation[] =>
    siteConfig.navigation
        .filter((item) => isSectionEnabled(item.section))
        .map(({label, path}) => ({label, path}));

/** The route of a section, taken from the navigation list in site.config.ts. */
export const getSectionPath = (section: SectionId): string | undefined =>
    siteConfig.navigation.find((item) => item.section === section)?.path;

/** Call at the top of a section's page: a switched-off section renders the not-found page. */
export const requireSection = (section: SectionId): void => {
    if (!isSectionEnabled(section)) {
        notFound();
    }
};
