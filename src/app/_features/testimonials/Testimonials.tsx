import React from "react";
import type {ITestimonial} from "@/app/_models/user";
import {siteConfig} from "@/site.config";
import TestimonialCard from "./TestimonialCard";
import {filterValidTestimonials, getTestimonialsGridClass} from "./testimonialsUtils";

interface ITestimonialsProps {
    testimonials?: ITestimonial[];
    enabled?: boolean;
    heading?: string;
}

/** Renders the Testimonials section on the home page, or nothing when disabled or empty. */
export const Testimonials: React.FC<ITestimonialsProps> = ({
    testimonials,
    enabled = siteConfig.testimonials.enabled,
    heading = siteConfig.copy.testimonialsHeading,
}) => {
    if (!enabled) {
        return null;
    }

    const items = filterValidTestimonials(testimonials);
    if (items.length === 0) {
        return null;
    }

    const gridClass = "grid gap-6 " + getTestimonialsGridClass(items.length);

    return (
        <section
            id="Testimonials"
            aria-labelledby="testimonials-heading"
            className="w-full max-w-5xl mx-auto py-8 sm:py-12"
        >
            <h2
                id="testimonials-heading"
                className="mb-6 text-2xl sm:text-3xl font-semibold tracking-tight text-primary"
            >
                {heading}
            </h2>
            <div className={gridClass}>
                {items.map((testimonial, index) => (
                    <TestimonialCard
                        key={testimonial.author + "-" + index}
                        testimonial={testimonial}
                    />
                ))}
            </div>
        </section>
    );
};

export default Testimonials;
