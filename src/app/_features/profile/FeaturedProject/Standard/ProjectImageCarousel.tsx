"use client";

import React, {useCallback, useId, useRef, useState} from "react";
import Image from "next/image";
import {IImageData} from "@/app/_models/user";

export type ProjectCarouselVariant = "full" | "compact";

interface IProjectCarouselProps {
    images: IImageData[];
    /** Project title, used to build a unique accessible name for this carousel. */
    label?: string;
    /** `full` shows the whole image (`object-contain`); `compact` fills the card frame (`object-cover`). */
    variant?: ProjectCarouselVariant;
}

const SWIPE_THRESHOLD_PX = 40;

const CONTROL_CLASS =
    "group absolute top-1/2 -translate-y-1/2 inline-flex items-center justify-center h-11 w-11 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/60";

const CONTROL_CIRCLE_CLASS =
    "inline-flex items-center justify-center h-9 w-9 rounded-full bg-black/60 backdrop-blur-sm text-white group-hover:bg-black/80 transition-colors motion-reduce:transition-none";

const Chevron: React.FC<{direction: "left" | "right"}> = ({direction}) => (
    <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d={direction === "left" ? "M15 18l-6-6 6-6" : "M9 6l6 6-6 6"}/>
    </svg>
);

/**
 * Shared project image carousel used by the featured project (`full`), compact project cards (`compact`),
 * the Details dialog (`full`), and the case-study hero (`full`).
 *
 * Arrow keys only move the carousel that currently has focus (the handler lives on the carousel itself,
 * never on `window`), and horizontal swipes change slides while vertical scrolling stays native.
 * Arrows, dots, and the `1 / N` counter are omitted when there is one image or none.
 */
export const ProjectImageCarousel: React.FC<IProjectCarouselProps> = ({
    images,
    label = "Project",
    variant = "full",
}) => {
    const [index, setIndex] = useState(0);
    const touchStartX = useRef<number | null>(null);
    const statusId = useId();
    const count = images.length;
    const hasControls = count > 1;
    const safeIndex = count === 0 ? 0 : Math.min(index, count - 1);

    const goTo = useCallback(
        (next: number) => {
            if (count === 0) return;
            setIndex(((next % count) + count) % count);
        },
        [count],
    );

    const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (!hasControls) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        // Keep the key inside this carousel so a dialog or a neighbouring carousel never reacts to it.
        event.preventDefault();
        event.stopPropagation();
        goTo(event.key === "ArrowLeft" ? safeIndex - 1 : safeIndex + 1);
    };

    const onTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
        touchStartX.current = event.touches[0]?.clientX ?? null;
    };

    const onTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
        const startX = touchStartX.current;
        touchStartX.current = null;
        const endX = event.changedTouches[0]?.clientX;
        if (!hasControls || startX === null || endX === undefined) return;
        const delta = endX - startX;
        if (Math.abs(delta) < SWIPE_THRESHOLD_PX) return;
        goTo(delta < 0 ? safeIndex + 1 : safeIndex - 1);
    };

    const fitClass = variant === "compact" ? "object-cover" : "object-contain";
    const sizes = variant === "compact"
        ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        : "(max-width: 1024px) 100vw, 1024px";
    const current = images[safeIndex];

    return (
        <div
            role="region"
            aria-roledescription="carousel"
            aria-label={`${label} images`}
            aria-describedby={hasControls ? statusId : undefined}
            tabIndex={hasControls ? 0 : undefined}
            onKeyDown={onKeyDown}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            data-variant={variant}
            className="relative w-full min-w-0 touch-pan-y rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md bg-page">
                {current ? (
                    <Image
                        src={current.image}
                        alt={current.alt}
                        fill
                        className={fitClass}
                        sizes={sizes}
                        priority={safeIndex === 0 && variant === "full"}
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm text-muted">
                        No preview available
                    </div>
                )}

                {hasControls && (
                    <>
                        <button
                            type="button"
                            onClick={() => goTo(safeIndex - 1)}
                            aria-label={`Previous image for ${label}`}
                            className={`${CONTROL_CLASS} left-1`}
                        >
                            <span className={CONTROL_CIRCLE_CLASS}>
                                <Chevron direction="left"/>
                            </span>
                        </button>
                        <button
                            type="button"
                            onClick={() => goTo(safeIndex + 1)}
                            aria-label={`Next image for ${label}`}
                            className={`${CONTROL_CLASS} right-1`}
                        >
                            <span className={CONTROL_CIRCLE_CLASS}>
                                <Chevron direction="right"/>
                            </span>
                        </button>
                        <span
                            aria-hidden="true"
                            className="absolute bottom-2 right-2 rounded-full bg-black/60 backdrop-blur-sm px-2 py-0.5 text-xs tabular-nums text-white"
                        >
                            {safeIndex + 1} / {count}
                        </span>
                    </>
                )}
            </div>

            {hasControls && (
                <>
                    <p id={statusId} aria-live="polite" className="sr-only">
                        {`Image ${safeIndex + 1} of ${count}`}
                    </p>
                    <div className="mt-1 flex justify-center">
                        {images.map((img, i) => (
                            <button
                                key={`${typeof img.image === "string" ? img.image : img.image.src}-${i}`}
                                type="button"
                                onClick={() => goTo(i)}
                                aria-label={`Go to image ${i + 1} for ${label}`}
                                aria-current={i === safeIndex}
                                className="group inline-flex h-11 w-11 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            >
                                <span
                                    aria-hidden="true"
                                    className={`block h-2 rounded-full transition-all motion-reduce:transition-none ${
                                        i === safeIndex ? "w-6 bg-accent" : "w-2 bg-border/50 group-hover:bg-border"
                                    }`}
                                />
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default ProjectImageCarousel;
