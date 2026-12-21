import React from "react";
import Image from "next/image";
import type {ITestimonial} from "@/app/_models/user";
import {formatAuthorMeta, getAuthorInitials} from "./testimonialsUtils";

interface ITestimonialCardProps {
    testimonial: ITestimonial;
}

export const TestimonialCard: React.FC<ITestimonialCardProps> = ({testimonial}) => {
    const authorMeta = formatAuthorMeta(testimonial.role, testimonial.company);
    const initials = getAuthorInitials(testimonial.author);

    return (
        <figure className="flex h-full flex-col justify-between rounded-lg border border-border/25 border-l-2 border-l-accent bg-surface p-6">
            <div>
                <span
                    aria-hidden="true"
                    className="mb-2 block font-serif text-3xl leading-none text-accent select-none"
                >
                    &ldquo;
                </span>
                <blockquote className="text-base leading-relaxed text-primary">
                    <p>{testimonial.quote}</p>
                </blockquote>
            </div>

            <figcaption className="mt-6 flex items-center gap-3 border-t border-border/20 pt-4">
                {testimonial.avatar ? (
                    <Image
                        src={testimonial.avatar}
                        alt={testimonial.author}
                        width={32}
                        height={32}
                        className="h-8 w-8 shrink-0 rounded-full object-cover"
                    />
                ) : (
                    <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-semibold text-on-accent"
                    >
                        {initials}
                    </span>
                )}
                <div className="min-w-0">
                    <div className="text-sm font-semibold text-primary">{testimonial.author}</div>
                    {authorMeta && (
                        <div className="text-sm text-muted">{authorMeta}</div>
                    )}
                </div>
            </figcaption>
        </figure>
    );
};

export default TestimonialCard;
