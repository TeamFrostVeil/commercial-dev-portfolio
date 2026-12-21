"use client";

import React, {useCallback, useEffect, useState} from "react";
import Image from "next/image";
import type {IImageData} from "@/app/_models/user";

interface IProjectHeroMediaProps {
    images: IImageData[];
}

/**
 * 16:10 hero media container for a project case-study page.
 * Renders a single image without carousel chrome, and adds previous/next controls and dots only when multiple images exist.
 */
export const ProjectHeroMedia: React.FC<IProjectHeroMediaProps> = ({images}) => {
    const [index, setIndex] = useState(0);
    const count = images.length;

    const goTo = useCallback(
        (nextIndex: number) => {
            if (count === 0) return;
            setIndex(((nextIndex % count) + count) % count);
        },
        [count],
    );

    const prev = useCallback(() => goTo(index - 1), [goTo, index]);
    const next = useCallback(() => goTo(index + 1), [goTo, index]);

    useEffect(() => {
        if (count <= 1) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "ArrowLeft") prev();
            if (e.key === "ArrowRight") next();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [count, prev, next]);

    if (count === 0) return null;

    const current = images[index];

    return (
        <div className="mt-8 w-full min-w-0">
            <div className="relative overflow-hidden rounded-lg border border-border/25 bg-surface">
                <div className="relative aspect-[16/10] w-full bg-page">
                    <Image
                        src={current.image}
                        alt={current.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 1024px"
                        priority={index === 0}
                    />
                </div>

                {count > 1 && (
                    <>
                        <button
                            type="button"
                            onClick={prev}
                            aria-label="Previous image"
                            className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-accent text-on-accent hover:bg-accent-hover transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-page"
                        >
                            ‹
                        </button>
                        <button
                            type="button"
                            onClick={next}
                            aria-label="Next image"
                            className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-accent text-on-accent hover:bg-accent-hover transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-page"
                        >
                            ›
                        </button>
                    </>
                )}
            </div>

            {count > 1 && (
                <div className="mt-3 flex justify-center gap-2">
                    {images.map((img, i) => (
                        <button
                            key={`${typeof img.image === "string" ? img.image : img.image.src}-${i}`}
                            type="button"
                            onClick={() => goTo(i)}
                            aria-label={`Go to image ${i + 1}`}
                            aria-current={i === index}
                            className={`h-3 w-3 rounded-full border border-border transition-colors ${
                                i === index ? "bg-accent" : "bg-page hover:bg-border"
                            }`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProjectHeroMedia;
