import type { StaticImageData } from "next/image";

export type SectionId = "about" | "experience" | "projects" | "articles" | "contact";

export type SectionFlags = Record<SectionId, boolean>;

export interface ISiteNavItem {
    label: string;
    path: string;
    section: SectionId;
}

export interface ISiteLogo {
    image: StaticImageData;
    alt: string;
}

export interface ISiteInfo {
    name: string;
    url: string;
    logo: ISiteLogo;
}

export interface IResumeConfig {
    path: string;
    downloadName: string;
}

export interface IAvailabilityCopy {
    openFullTime: string;
    openContract: string;
    closed: string;
}

export interface IContactFormValidationCopy {
    nameRequired: string;
    nameTooShort: string;
    emailRequired: string;
    emailInvalid: string;
    messageRequired: string;
    messageTooShort: string;
}

export interface IContactFormLabelsCopy {
    formAriaLabel: string;
    instructions: string;
    name: string;
    email: string;
    message: string;
    submit: string;
    submitting: string;
}

export interface ISiteCopy {
    downloadResume: string;
    viewProjects: string;
    letsTalk: string;
    contactButton: string;
    contactFormNotConfigured: string;
    contactFormSuccess: string;
    contactFormFailure: string;
    contactFormValidation: IContactFormValidationCopy;
    contactFormLabels: IContactFormLabelsCopy;
    languages: string;
    tools: string;
    availability: IAvailabilityCopy;
}

export interface IContactFormConfig {
    endpoint: string;
}

export interface ISeoConfig {
    title: string;
    description: string;
    ogImage: string;
}

export interface IAnalyticsConfig {
    provider: string;
    id: string;
}

export interface ISiteConfig {
    site: ISiteInfo;
    resume: IResumeConfig;
    navigation: ISiteNavItem[];
    sections: SectionFlags;
    copy: ISiteCopy;
    contactForm: IContactFormConfig;
    seo: ISeoConfig;
    analytics: IAnalyticsConfig;
}
