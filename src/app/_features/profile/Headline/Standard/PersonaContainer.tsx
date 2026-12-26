import React from "react";
import {IProfile} from "@/app/_models/user";

interface IPersonaContainerProps {
    persona: IProfile;
}

export const PersonaContainer: React.FC<IPersonaContainerProps> = ({persona}) => {
    return (
        <div className="block w-full mt-4 mb-4">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-primary py-1 leading-tight">
                {persona.name}
            </h1>
            <p className="text-base sm:text-lg md:text-xl font-medium text-muted pt-2 pb-2 leading-relaxed">
                <span className="block sm:inline">{persona.headline}</span>
                {persona.quickDescription ? (
                    <>
                        <span className="hidden sm:inline">{" — "}</span>
                        <span className="block sm:inline">{persona.quickDescription}</span>
                    </>
                ) : null}
            </p>
        </div>
    );
};

export default PersonaContainer;
