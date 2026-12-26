import type {IProjectInfo} from "@/app/_models/user";

/**
 * A project that may carry an optional short `summary`. Declared locally so the shared
 * `IProjectInfo` model does not need to change; when `summary` is absent the description is used.
 */
export type IProjectWithSummary = IProjectInfo & {summary?: string};

/** Two-line card teaser: the optional summary when present, otherwise the full description. */
export const getProjectTeaser = (project: IProjectWithSummary): string => {
    const summary = project.summary?.trim();
    return summary ? summary : project.description;
};
