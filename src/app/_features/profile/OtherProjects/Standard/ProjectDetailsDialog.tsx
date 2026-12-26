"use client";

import React, {useEffect, useId, useRef} from "react";
import {createPortal} from "react-dom";
import Link from "next/link";
import {IProjectInfo} from "@/app/_models/user";
import {getProjectPath} from "@/app/_utilities/projects";
import ProjectImageCarousel from "@/app/_features/profile/FeaturedProject/Standard/ProjectImageCarousel";
import ProjectLabeledLinks from "./ProjectLabeledLinks";
import ProjectStackPills from "./ProjectStackPills";

interface IProjectDetailsDialogProps {
    project: IProjectInfo;
    onClose: () => void;
}

const FOCUSABLE_SELECTOR =
    'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"]), input, select, textarea';

/**
 * Accessible project details: a bottom sheet below 640px and a centered modal from 640px up.
 * Traps Tab focus, closes on Escape or backdrop click, locks background scroll, and returns focus
 * to the "Details +" trigger that opened it.
 */
export const ProjectDetailsDialog: React.FC<IProjectDetailsDialogProps> = ({project, onClose}) => {
    const panelRef = useRef<HTMLDivElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const titleId = useId();

    useEffect(() => {
        const previouslyFocused = document.activeElement as HTMLElement | null;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeRef.current?.focus();

        return () => {
            document.body.style.overflow = previousOverflow;
            previouslyFocused?.focus();
        };
    }, []);

    const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (event.key === "Escape") {
            event.stopPropagation();
            onClose();
            return;
        }
        if (event.key !== "Tab" || !panelRef.current) return;

        const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
            .filter((element) => !element.hasAttribute("inert"));
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (event.shiftKey && (active === first || !panelRef.current.contains(active))) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && (active === last || !panelRef.current.contains(active))) {
            event.preventDefault();
            first.focus();
        }
    };

    if (typeof document === "undefined") return null;

    return createPortal(
        <div
            className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
            onKeyDown={onKeyDown}
        >
            <div
                data-testid="project-details-backdrop"
                aria-hidden="true"
                onClick={onClose}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <div
                ref={panelRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className="relative flex w-full max-h-[90dvh] flex-col overflow-y-auto rounded-t-2xl border border-border/25 bg-surface text-primary shadow-sm sm:max-w-3xl sm:max-h-[90vh] sm:rounded-xl"
            >
                <div aria-hidden="true" className="mx-auto mt-2 h-1.5 w-10 shrink-0 rounded-full bg-border/50 sm:hidden"/>
                <button
                    ref={closeRef}
                    type="button"
                    onClick={onClose}
                    aria-label={`Close details for ${project.title}`}
                    className="absolute right-2 top-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-2xl leading-none text-primary hover:bg-page transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                    <span aria-hidden="true">×</span>
                </button>

                <div className="flex flex-col gap-4 p-4 pt-8 sm:p-6 sm:pt-8">
                    <ProjectImageCarousel images={project.images} label={`${project.title} details`} variant="full"/>
                    <h2 id={titleId} className="pr-12 text-xl sm:text-2xl font-semibold text-primary">{project.title}</h2>
                    <p className="text-base leading-relaxed text-muted">{project.description}</p>
                    <ProjectStackPills toolList={project.toolList}/>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                        <Link
                            href={getProjectPath(project.slug)}
                            aria-label={`Read case study for ${project.title}`}
                            className="inline-flex items-center min-h-[44px] text-sm font-medium text-primary underline underline-offset-4 hover:text-accent transition-colors rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                        >
                            Read case study →
                        </Link>
                        <ProjectLabeledLinks urlList={project.urlList} projectTitle={project.title}/>
                    </div>
                </div>
            </div>
        </div>,
        document.body,
    );
};

export default ProjectDetailsDialog;
