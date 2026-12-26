import React from "react";
import type {IAboutMe} from "@/app/_models/user";
import {siteConfig} from "@/site.config";
import Skills from "./Skills";
import {hasItems} from "../aboutContent";

interface IAboutSkillsProps {
    aboutMe: IAboutMe;
}

const HEADING_ID = "about-skills-heading";

/** Band 4: grouped skills (Languages, Frameworks, Cloud & DevOps, Tools). Empty groups are omitted. */
export const AboutSkills: React.FC<IAboutSkillsProps> = ({aboutMe}) => {
    const groups = [
        {title: siteConfig.copy.languages, skills: aboutMe.languages},
        {title: siteConfig.copy.frameworks, skills: aboutMe.frameworks},
        {title: siteConfig.copy.cloudDevOps, skills: aboutMe.cloudDevOps},
        {title: siteConfig.copy.tools, skills: aboutMe.tools},
    ].filter((group) => hasItems(group.skills));

    if (groups.length === 0) {
        return null;
    }

    return (
        <section aria-labelledby={HEADING_ID} className="w-full">
            <h2 id={HEADING_ID} className="text-lg sm:text-xl font-semibold text-primary mb-4">
                {siteConfig.copy.skillsHeading}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {groups.map((group) => (
                    <Skills key={group.title} title={group.title} skills={group.skills}/>
                ))}
            </div>
        </section>
    );
};

export default AboutSkills;
