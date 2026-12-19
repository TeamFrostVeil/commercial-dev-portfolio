"use client";

import React, {useCallback, useEffect, useState} from "react";
import Image from "next/image";
import {IImageData} from "@/app/_models/user";

interface IProjectCarouselProps {
    images: IImageData[];
    className?: string;
}

export const ProjectImageCarousel: React.FC<IProjectCarouselProps> = ({
    images,
    className = "",
}) => {
    const [index, setIndex] = useState(0);
    const count = images.length;

    const goTo = useCallback(
        (next: number) => {
            if (count === 0) return;
            setIndex(((next % count) + count) % count);
        },
        [count]
    );

    const prev = useCallback(() => goTo(index - 1), [goTo, index]);
    const next = useCallback(() => goTo(index + 1), [goTo, index]);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "ArrowLeft") prev();
            if (e.key === "ArrowRight") next();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [prev, next]);

    if (count === 0) return null;

    const current = images[index];

    return (
        <div className={`relative w-full lg:w-1/2 shrink-0 min-w-0 ${className}`}>
            <div className="relative overflow-hidden rounded-md bg-page">
                <div className="relative aspect-[16/10] w-full">
                    <Image
                        src={current.image}
                        alt={current.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        priority={index === 0}
                    />
                </div>

                {count > 1 && (
                    <>
                        <button
                            type="button"
                            onClick={prev}
                            aria-label="Previous image"
                            className="absolute left-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
                        >
                            ‹
                        </button>
                        <button
                            type="button"
                            onClick={next}
                            aria-label="Next image"
                            className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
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
                            key={`${img.image}-${i}`}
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

export default ProjectImageCarousel;
