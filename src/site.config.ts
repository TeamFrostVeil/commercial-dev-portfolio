/**
 * Site-wide settings a buyer can edit.
 *
 * Which file holds what:
 * - src/site.config.ts (this file): site name, language, logo, resume file, navigation,
 *   section on/off switches, UI copy and button labels, contact form endpoint,
 *   and the SEO and analytics placeholders.
 * - data/user.ts: the person's content (profile, bio, jobs, projects, testimonials, contact details).
 * - .env.local: secrets such as NEXT_PUBLIC_CONTACT_FORM_EMAIL_KEY. Never put keys in this file.
 */
import logoImage from "../public/logo_mark.svg";
import type { ISiteConfig } from "@/app/_models/siteConfig";

export const siteConfig: ISiteConfig = {
    site: {
        name: "Portfolio Landing Page",
        // Public address of the deployed site, used for canonical, Open Graph,
        // sitemap and robots URLs. Replace the example with the real domain.
        url: "https://example.com",
        // BCP 47 language tag for <html lang="..."> (e.g. "en", "es", "fr-CA").
        lang: "en",
        logo: {
            image: logoImage,
            alt: "CR Logo",
        },
    },

    resume: {
        path: "/Resume.pdf",
        downloadName: "Resume.pdf",
    },

    // One entry per nav link. An entry is hidden when its section is switched off.
    navigation: [
        {label: "About", path: "/AboutMe", section: "about"},
        {label: "Experience", path: "/Experience", section: "experience"},
        {label: "Projects", path: "/Projects", section: "projects"},
        {label: "Contact", path: "/Contact", section: "contact"},
    ],

    // Set a section to false to hide its nav item, its home-page links, and to
    // make its route return the not-found page. styleGuide has no nav item.
    sections: {
        about: true,
        experience: true,
        projects: true,
        articles: false,
        contact: true,
        // Demo page at /StyleGuide showing the theme tokens and UI components. Not in the nav.
        // Set to false before going live to return HTTP 404 for /StyleGuide and drop it from sitemap.xml.
        styleGuide: true,
    },

    // Embedded Testimonials section on the home page. Set enabled: false (or leave
    // testimonials empty in data/user.ts) to omit the section completely.
    testimonials: {
        enabled: true,
    },

    copy: {
        skipToMainContent: "Skip to main content",
        testimonialsHeading: "Testimonials",
        downloadResume: "Download Resume",
        viewProjects: "View Projects →",
        letsTalk: "Let's Talk",
        contactButton: "Contact",
        contactFormNotConfigured: "The contact form isn't set up yet. Email me at {email}.",
        contactFormSuccess: "Thank you! Your message has been sent successfully.",
        contactFormFailure: "Failed to send message. Please try again later.",
        contactFormValidation: {
            nameRequired: "Name is required",
            nameTooShort: "Name must be at least 2 characters",
            emailRequired: "Email is required",
            emailInvalid: "Invalid email address",
            messageRequired: "Message is required",
            messageTooShort: "Message must be at least 10 characters",
        },
        contactFormLabels: {
            formAriaLabel: "Contact form",
            instructions: "Complete the form below to send a message. All fields are required.",
            name: "Name",
            email: "Email",
            message: "Message",
            submit: "Send Message",
            submitting: "Sending...",
        },
        languages: "Languages",
        tools: "Tools",
        aboutSubtitle: "Full-stack engineer focused on reliable web apps",
        skillsHeading: "Skills",
        frameworks: "Frameworks",
        cloudDevOps: "Cloud & DevOps",
        focusHeading: "What I focus on",
        seeExperience: "See experience",
        availability: {
            openFullTime: "Open to full time work.",
            openContract: "Open to contract work.",
            closed: "Not available for work.",
        },
        notFound: {
            heading: "404",
            message: "This page doesn't exist or has moved.",
            backToHome: "Back to home",
        },
        errorPage: {
            heading: "Something went wrong.",
            message: "Try again, or head back home.",
            tryAgain: "Try again",
            backToHome: "Back to home",
        },
    },

    // The access key is read from NEXT_PUBLIC_CONTACT_FORM_EMAIL_KEY, not from here.
    contactForm: {
        endpoint: "https://api.web3forms.com/submit",
    },

    // Search and social metadata. Pages add their own title in front of seo.title.
    seo: {
        title: "Portfolio Landing Page",
        description: "A portfolio site with pages for an introduction, work experience, projects, and contact.",
        // Optional: path or URL of a custom social preview image. Leave empty to use the generated card.
        ogImage: "",
    },

    // Optional analytics. Off by default (provider: "").
    // Setup and required CSP directives: docs/analytics.md.
    analytics: {
        provider: "",
        id: "",
    },
};

export default siteConfig;
