import React from "react";
import Image from "next/image";
import type {IProjectCaseStudy} from "@/app/_models/user";

interface IProjectCaseStudyBodyProps {
    caseStudy?: IProjectCaseStudy;
}

const nonEmptyItems = (items?: string[]): string[] =>
    (items ?? []).map((item) => item.trim()).filter((item) => item.length > 0);

/** Long-form case-study sections. Any section whose optional field is empty or omitted is not rendered. */
export const ProjectCaseStudyBody: React.FC<IProjectCaseStudyBodyProps> = ({caseStudy}) => {
    if (!caseStudy) {
        return null;
    }

    const problem = caseStudy.problem?.trim();
    const approach = caseStudy.approach?.trim();
    const highlights = nonEmptyItems(caseStudy.highlights);
    const results = nonEmptyItems(caseStudy.results);
    const screenshots = caseStudy.screenshots ?? [];

    if (!problem && !approach && highlights.length === 0 && results.length === 0 && screenshots.length === 0) {
        return null;
    }

    return (
        <div className="mt-10 flex w-full max-w-3xl flex-col gap-10">
            {problem && (
                <section aria-labelledby="case-study-problem">
                    <h2 id="case-study-problem" className="text-xl sm:text-2xl font-semibold text-primary">
                        Problem
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-muted">{problem}</p>
                </section>
            )}

            {approach && (
                <section aria-labelledby="case-study-approach">
                    <h2 id="case-study-approach" className="text-xl sm:text-2xl font-semibold text-primary">
                        Approach
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-muted">{approach}</p>
                </section>
            )}

            {highlights.length > 0 && (
                <section aria-labelledby="case-study-highlights">
                    <h2 id="case-study-highlights" className="text-xl sm:text-2xl font-semibold text-primary">
                        Architecture &amp; Highlights
                    </h2>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-muted">
                        {highlights.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </section>
            )}

            {results.length > 0 && (
                <section aria-labelledby="case-study-results">
                    <h2 id="case-study-results" className="text-xl sm:text-2xl font-semibold text-primary">
                        Results
                    </h2>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-muted">
                        {results.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </section>
            )}

            {screenshots.length > 0 && (
                <section aria-labelledby="case-study-screenshots">
                    <h2 id="case-study-screenshots" className="text-xl sm:text-2xl font-semibold text-primary">
                        Screenshots
                    </h2>
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {screenshots.map((shot, i) => (
                            <figure
                                key={`${shot.alt}-${i}`}
                                className="overflow-hidden rounded-lg border border-border/25 bg-surface"
                            >
                                <div className="relative aspect-[16/10] w-full bg-page">
                                    <Image
                                        src={shot.image}
                                        alt={shot.alt}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 640px) 100vw, 50vw"
                                    />
                                </div>
                                <figcaption className="px-3 py-2 text-sm text-muted">{shot.alt}</figcaption>
                            </figure>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default ProjectCaseStudyBody;
