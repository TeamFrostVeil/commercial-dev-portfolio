import React from "react";
import ListBlock from "../ListBlock";
import {hasItems} from "../aboutContent";

interface ISkills {
    title: string;
    skills?: string[];
}

/** One skill group. Renders nothing when the group is missing or empty. */
export const Skills: React.FC<ISkills> = ({title, skills}) => {
    if (!hasItems(skills)) {
        return null;
    }

    return (
        <div className="w-full min-w-0">
            <ListBlock title={title} listProps={skills} headingLevel={3}/>
        </div>
    );
};

export default Skills;
