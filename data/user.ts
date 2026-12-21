import {faGithub, faLinkedin} from "@fortawesome/free-brands-svg-icons";
import speedPic01 from "../public/speed.png";
import booksPic01 from "../public/books.png";
import profileImage from '../public/profile.jpeg'
import stickPic01 from '../public/stick2.png'
import confinPic01 from '../public/consapp.jpg'
import {IUserData} from "@/app/_models/user";
import {siteConfig} from "@/site.config";


export const user: IUserData = {
    profile: {
        name: "Christopher Reichert",
        headline: "Software Engineer | Veteran | PMP",
        quickDescription: "Full Stack Engineer (C#, TypeScript, Azure) who turns messy business processes into working software.",
        workStatus: {
            contract: true,
            fullTime: true,
            notOpen: false
        },
        profileURL: "https://github.com/reichertc2/portfolio-main-fe",
        // The logo lives in src/site.config.ts.
        logo: siteConfig.site.logo,
    },
    aboutMe: {
        elevator: [
            "Hello. I'm Chris, a full-stack software developer who enjoys creating and automating processes through code. I started with Excel, moved into JavaScript, and found my stride in Python.",
            "Before software, I served in the U.S. Army National Guard as an officer, company commander, and AH-64D Apache attack helicopter pilot.",
            "I returned to programming after hitting Excel’s limits on data and automation. That frustration led me to Code Fellows, where I completed an advanced full-stack program and discovered a genuine love for building software.",
            "There isn’t a stack or ecosystem I won’t learn. In my current roles I’ve shipped production work in TypeScript, C#, React, Next.js, and Python across Azure, and I continue expanding into whatever tools the problem demands—including AI-assisted automation and process tools."
        ],
        languages: [
            "C#",
            "TypeScript",
            "JavaScript",
            "Python",
        ],
        tools: [
            "Visual Studio",
            "Rider",
            "VS Code",
            "Azure",
            "Azure DevOps",
            "GitHub",
            "SSMS",
            "Postman",
        ],
        profileImage: profileImage,
    },
    jobs: [
        {
            id: "exp-001",
            CompanyName: "Medical Solutions",
            Position: "Full Stack Software Developer",
            CompanyURL: "https://www.medicalsolutions.com/",
            Tenure: "December 2024 - Present",
            BulletPoints: [
                "Build and ship full-stack features in C#, TypeScript, and React on Azure, turning complex healthcare staffing and operational workflows into reliable, maintainable software.",
                "Collaborate with product and operations stakeholders to identify process friction, design solutions, and deliver production changes that reduce manual work.",
                "Contribute to system design, API development, database changes, and Azure DevOps pipelines while maintaining code quality and test coverage.",
                "Apply PMP-honed planning and communication skills to keep delivery predictable across cross-functional teams."
            ],
        },
        {
            id: "exp-0",
            CompanyName: "Unite Digital",
            Position: "Software Developer",
            CompanyURL: "https://unitedigital.com/",
            Tenure: "August 2022 - November 2024",
            BulletPoints: [
                "Module lead for Dealer Settings.",
                "Assisted in multi-tenant module development of Enrollment Center including frontend, backend, and SQL database setup.",
                "Member of team initiating development of second generation client facing Dashboard in NextJS.",
            ],
        },
        {
            id: "exp-1",
            CompanyName: "Divurgent",
            Position: "Software Engineer",
            CompanyURL: "https://www.divurgent.com",
            Tenure: "February - August 2022",
            BulletPoints: [
                "Developed SalesForce LWC for the integration of single-sign-on capability with PowerBI, Azure, and Salesforce for Community Portal.",
                "Attended and completed the Health Data Services and Azure API for FHIR Intermediate Level Classroom and Hack training.",
                "Increased testing coverage for proprietary applications in Django and Flask.",
            ],
        },
        {
            id: "exp-2",
            CompanyName: "CodeFellows",
            Position: "Full Stack developer",
            CompanyURL: "https://www.codefellows.com",
            Tenure: "July 2021- February 2022",
            BulletPoints: [
                "Developed full stack applications from MERN to Django and Next with Postgres. Introduced to TDD with Pytest.",
                "Pair and mob programmed full stack applications for projects.",
            ],
        },
        {
            id: "exp-3",
            CompanyName: "US FUSION & Specialty Construction",
            Position: "Project Manager",
            CompanyURL: "https://www.usfusion.com",
            Tenure: "May 2019 - July 2021",
            BulletPoints: [
                "Designed excel application to manage changes to scope, cost, and documentation. This application was applied to monitor a successful $2M HDD pipe installation project resulting in equipment, labor, and subcontractor costs 20% below estimated margins.",
                "Mentored and trained aspiring project leaders in project management processes, cost estimation, and blueprint reading.",
            ],
        },
        {
            id: "exp-4",
            CompanyName: "Texas Army National Guard",
            Position: "Company Commander / Pilot",
            CompanyURL: "https://www.nationalguard.com",
            Tenure: "December 2006 - December 2017",
            BulletPoints: [
                "Led 35 personnel for an aviation company of 8 Apache helicopters, mentored and monitored training on: tactical and office operations, flight instruction, and safety.",
            ],
        },
    ],
    projects: [
        {
            id: "feat-1",
            slug: "personal-fintech-app",
            title: "Personal Fintech App",
            description:
                "A personal full-stack application that helps users determine portfolio allocations by turning financial goals and risk preferences into clear, actionable recommendations. Built with Flask, React TypeScript, and Tailwind to practice clean API design, state management, and a focused user workflow.",
            toolList: ["Flask", "React TS", "Tailwind"],
            urlList: [
                {
                    name: "github",
                    url: "https://github.com/reichertc2",
                    icon: faGithub,
                },
            ],
            images: [
                {
                    image: confinPic01,
                    alt: "Personal Fintech App Pic",
                },
            ],
            caseStudy: {
                problem:
                    "Individual investors often rely on scattered spreadsheets to balance risk tolerance, time horizons, and target asset weights. Updating assumptions across multiple sheets is error-prone and makes it hard to compare allocation scenarios side by side.",
                approach:
                    "I designed a guided questionnaire and allocation engine backed by a lightweight Flask REST API and a strongly typed React TypeScript frontend. User inputs map deterministically to target portfolio bands, while Tailwind keeps the interface focused on scannable summaries instead of dense tables.",
                highlights: [
                    "Separated allocation scoring logic into pure Flask service modules with predictable JSON request and response contracts.",
                    "Typed every API payload and form step in TypeScript so state transitions stay validated end to end.",
                    "Structured reusable summary cards and responsive Tailwind layouts so allocation breakdowns read cleanly on both desktop and mobile.",
                ],
                results: [
                    "Reduced multi-tab spreadsheet modeling into a single guided flow that produces a target breakdown in under two minutes.",
                    "Established a clean separation between backend calculation rules and frontend presentation, making new asset classes straightforward to add.",
                ],
            },
        },
    ],
    subprojects: [
        {
            id: "sub-0",
            slug: "stick-figure-adventure",
            title: "Stick Figure Adventure",
            description:
                "Full-stack retro text-based adventure game built with Django, React, and Tailwind. Pair- and mob-programmed with three teammates; containerized with Docker and deployed to Vercel. Focused on clean game state, API design, and collaborative delivery.",
            toolList: ["Django", "Next.js", "Tailwind", "VS Code"],
            urlList: [
                {
                    name: "github",
                    url: "https://github.com/reichertc2",
                    icon: faGithub,
                },
            ],
            images: [
                {
                    image: stickPic01,
                    alt: "Stick Figure Adventure",
                },
            ],
            caseStudy: {
                problem:
                    "Building a branching text-based game with a four-person team quickly creates merge conflicts and inconsistent state when room graphs, inventory rules, and UI rendering live in the same layer.",
                approach:
                    "We split the project into a containerized Django API responsible for story nodes and player state, paired with a Next.js and Tailwind client that renders room transitions and command history. Pair- and mob-programming sessions kept data models aligned from day one.",
                highlights: [
                    "Modeled rooms, exits, and player actions in Django so story updates require data changes rather than UI rewrites.",
                    "Containerized local development with Docker so all four teammates ran identical backend environments.",
                    "Shipped the frontend to Vercel with clean API boundaries for fast iteration during team sprints.",
                ],
                results: [
                    "Delivered a playable end-to-end adventure on schedule across a four-developer team with zero environment drift.",
                    "Validated collaborative Git workflows, API contract testing, and responsive retro UI styling.",
                ],
            },
        },
        {
            id: "sub-1",
            slug: "speed-typing-app",
            title: "Speed Typing App",
            description:
                "Typing test application that measures user speed and accuracy while demonstrating the latency of a Python serverless function. Built to explore serverless performance and a simple, responsive front-end interaction.",
            toolList: ["Serverless Function", "React", "VS Code"],
            urlList: [
                {
                    name: "github1",
                    url: "https://github.com/940s/speed_typing",
                    icon: faGithub,
                },
                {
                    name: "github2",
                    url: "https://github.com/940s/speed_typing_fe",
                    icon: faGithub,
                },
            ],
            images: [
                {
                    image: speedPic01,
                    alt: "Speed Typing Pic",
                },
            ],
            caseStudy: {
                problem:
                    "Evaluating how cold starts and round-trip latency of a Python serverless function feel inside a real-time interactive app is hard to judge from benchmarks alone.",
                approach:
                    "I paired a lightweight React typing interface with a dedicated Python serverless backend that serves prompts and records session metrics, keeping keystroke feedback local while measuring API response times.",
                highlights: [
                    "Isolated real-time WPM and accuracy calculations in React state so typing stays responsive regardless of network latency.",
                    "Split the backend function and React frontend into separate repositories with a minimal JSON interface.",
                    "Measured cold-start versus warm-invocation response times directly within the session workflow.",
                ],
                results: [
                    "Demonstrated clear, repeatable latency characteristics for Python serverless endpoints under interactive workloads.",
                    "Delivered a responsive typing test with immediate character-level feedback and clean end-of-round summaries.",
                ],
                links: [
                    {
                        label: "Frontend Repo",
                        url: "https://github.com/940s/speed_typing_fe",
                    },
                ],
            },
        },
        {
            id: "sub-2",
            slug: "can-of-books",
            title: "Can of Books",
            description:
                "Reading list application with full CRUD operations, user authentication via Auth0, and MongoDB persistence. A straightforward full-stack project focused on clean data modeling and basic API design.",
            toolList: ["React", "Node.js", "Auth0", "MongoDB", "VS Code"],
            urlList: [],
            images: [
                {
                    image: booksPic01,
                    alt: "Can of Books Pic",
                },
            ],
            caseStudy: {
                problem:
                    "Personal reading lists often need per-user authentication and reliable CRUD persistence without over-engineering the backend.",
                approach:
                    "I built a React client connected to a Node.js and Express REST API backed by MongoDB, integrating Auth0 so each user manages their own authenticated shelf of books.",
                highlights: [
                    "Implemented full create, read, update, and delete endpoints in Node.js with MongoDB document schemas.",
                    "Secured user-scoped routes with Auth0 token verification so book entries stay isolated per account.",
                    "Kept React forms and list views modular for clear state updates after each API mutation.",
                ],
                results: [
                    "Delivered a complete authenticated CRUD stack with persistent per-user reading lists.",
                    "Reinforced clean REST conventions, schema validation, and token-based authentication patterns.",
                ],
            },
        },
    ],
    testimonials: [
        {
            quote:
                "He took a legacy reporting workflow that had stalled for two quarters, broke it into clean vertical slices, and shipped a reliable replacement ahead of our release window.",
            author: "Jordan Alvarez",
            role: "Engineering Manager",
            company: "Northstar Logistics",
        },
        {
            quote:
                "Rare combination of backend rigor and frontend polish. His architecture reviews caught subtle data-consistency edge cases before they ever reached production.",
            author: "Priya Nair",
            role: "Principal Architect",
            company: "Meridian Cloud Systems",
        },
        {
            quote:
                "Clear communicator who translates ambiguous product goals into well-tested software. Stakeholders always knew what was shipping next and why.",
            author: "Marcus Bennett",
            role: "Product Director",
            company: "Redline Commerce",
        },
    ],
    contactInfo: {
        email: "chris.a.reichert@gmail.com",
        contactBrief:
            "For collaborators, recruiters, and for anyone with a serious project or question.",
        socials: [
            {
                id: "ci-01",
                name: "GitHub",
                url: "https://github.com/reichertc2",
                icon: faGithub,
            },
            {
                id: "ci-02",
                name: "LinkedIn",
                url: "https://www.linkedin.com/in/christopher-reichert/",
                icon: faLinkedin,
            }
        ],
    },
};