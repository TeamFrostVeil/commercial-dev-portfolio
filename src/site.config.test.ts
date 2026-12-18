import {siteConfig} from "@/site.config";

describe("siteConfig", () => {
    const requiredSections = ["about", "articles", "contact", "experience", "projects"];

    it("Given_DefaultConfig_When_Read_Then_HasAFlagForEveryRequiredSection", () => {
        expect(Object.keys(siteConfig.sections).sort()).toEqual(requiredSections);
    });

    it("Given_DefaultConfig_When_Read_Then_EverySectionIsOn", () => {
        expect(Object.values(siteConfig.sections).every(Boolean)).toBe(true);
    });

    it("Given_DefaultConfig_When_Read_Then_EveryNavItemPointsAtAKnownSection", () => {
        const known = siteConfig.navigation.every((item) => item.section in siteConfig.sections);

        expect(known).toBe(true);
    });

    it("Given_DefaultConfig_When_Read_Then_NavLabelsAndPathsMatchTheCurrentSite", () => {
        const labelsAndPaths = siteConfig.navigation.map(({label, path}) => [label, path]);

        expect(labelsAndPaths).toEqual([
            ["About", "/AboutMe"],
            ["Experience", "/Experience"],
            ["Projects", "/Projects"],
            ["Contact", "/Contact"],
        ]);
    });

    it("Given_DefaultConfig_When_Read_Then_ResumePathIsTheCurrentResumeFile", () => {
        expect(siteConfig.resume).toEqual({path: "/Resume.pdf", downloadName: "Resume.pdf"});
    });

    it("Given_DefaultConfig_When_Read_Then_ContactEndpointIsTheCurrentProvider", () => {
        expect(siteConfig.contactForm.endpoint).toBe("https://api.web3forms.com/submit");
    });

    it("Given_DefaultConfig_When_Read_Then_UiCopyMatchesTheCurrentSite", () => {
        const {copy} = siteConfig;

        expect([copy.downloadResume, copy.viewProjects, copy.letsTalk, copy.languages, copy.tools]).toEqual([
            "Download Resume",
            "View Projects ->",
            "Let's Talk",
            "Languages",
            "Tools",
        ]);
    });

    it("Given_DefaultConfig_When_Read_Then_ContactFormLabelsMatchTheCurrentSite", () => {
        expect(siteConfig.copy.contactFormLabels).toEqual({
            formAriaLabel: "Contact form",
            instructions: "Complete the form below to send a message. All fields are required.",
            name: "Name",
            email: "Email",
            message: "Message",
            submit: "Send Message",
            submitting: "Sending...",
        });
    });
});
