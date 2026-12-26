import type {StaticImageData} from "next/image";
import type {IconDefinition} from "@fortawesome/fontawesome-svg-core";

export interface ITestimonial {
    quote: string;
    author: string;
    role: string;
    company?: string;
    avatar?: StaticImageData | string;
}

export interface IUserData {
    profile: IProfile;
    aboutMe: IAboutMe;
    jobs: IJobInfo[];
    projects: IProjectInfo[];
    subprojects: IProjectInfo[];
    testimonials?: ITestimonial[];
    contactInfo: IContactInfo;
}

export interface IProfile {
    name: string;
    headline: string;
    quickDescription: string;
    workStatus: IWorkStatus;
    profileURL: string;
    logo?: IImageData;
}

export interface IWorkStatus {
    contract: boolean,
    fullTime: boolean,
    notOpen: boolean
}

/** One card in the optional About highlights strip (for example a stat or credential). */
export interface IAboutHighlight {
    value: string;
    label: string;
}

/** One card in the optional About "What I focus on" row. */
export interface IAboutFocusArea {
    title: string;
    description: string;
}

export interface IAboutMe {
    elevator: string[];
    languages: string[];
    tools: string[];
    profileImage: StaticImageData | string;
    /** Overrides `siteConfig.copy.aboutSubtitle` when set. A blank value hides the subtitle. */
    positioning?: string;
    /** Optional short statement shown above the bio. */
    leadLine?: string;
    /** Optional highlights strip. Leave unset or empty to omit the band. */
    highlights?: IAboutHighlight[];
    /** Optional focus cards. Leave unset or empty to omit the band. */
    focusAreas?: IAboutFocusArea[];
    /** Optional skill group shown between Languages and Cloud & DevOps. */
    frameworks?: string[];
    /** Optional skill group shown between Frameworks and Tools. */
    cloudDevOps?: string[];
}

export interface IJobInfo {
    id: string;
    CompanyName: string;
    Position: string;
    CompanyURL: string;
    Tenure: string;
    BulletPoints: string[];
}

export interface IProjectCaseStudyLink {
    label: string;
    url: string;
}

export interface IProjectCaseStudy {
    problem?: string;
    approach?: string;
    highlights?: string[];
    results?: string[];
    liveUrl?: string;
    codeUrl?: string;
    links?: IProjectCaseStudyLink[];
    screenshots?: IImageData[];
}

export interface IProjectInfo {
    id: string;
    slug: string;
    title: string;
    description: string;
    toolList: string[];
    urlList: IUrl[];
    images: IImageData[];
    caseStudy?: IProjectCaseStudy;
}

export interface IContactInfo {
    email: string;
    contactBrief: string;
    socials: ISocialInfo[];
}

export interface ISocialInfo {
    id: string;
    name: string;
    url: string;
    icon: IconDefinition;
}

export interface IUrl {
    name: string;
    url: string;
    icon: IconDefinition;
}

export interface IImageData {
    image: StaticImageData | string;
    alt: string;
}
