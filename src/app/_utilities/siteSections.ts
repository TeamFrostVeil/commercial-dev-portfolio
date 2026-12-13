import {notFound} from "next/navigation";
import {siteConfig} from "@/site.config";
import type {INavigation} from "@/app/_models/navigation";
import type {ISiteConfig, SectionId} from "@/app/_models/siteConfig";

type SectionSource = Pick<ISiteConfig, "sections">;
type NavigationSource = Pick<ISiteConfig, "sections" | "navigation">;

export const isSectionEnabled = (
    section: SectionId,
    config: SectionSource = siteConfig,
): boolean => config.sections[section];

export const getEnabledNavigation = (
    config: NavigationSource = siteConfig,
): INavigation[] =>
    config.navigation
        .filter((item) => isSectionEnabled(item.section, config))
        .map(({label, path}) => ({label, path}));

/** Call at the top of a section's page: a switched-off section renders the not-found page. */
export const requireSection = (
    section: SectionId,
    config: SectionSource = siteConfig,
): void => {
    if (!isSectionEnabled(section, config)) {
        notFound();
    }
};
