import React from "react";
import ListBlock from "../ListBlock";

interface ISkills {
    title: string;
    skills: string[];
}

export const Skills: React.FC<ISkills> = ({title, skills}) => {
    return (
        <div className="w-full">
            <ListBlock title={title} listProps={skills}/>
        </div>
    );
};

export default Skills;
