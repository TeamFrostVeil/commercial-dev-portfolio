import React from "react";
import {hasText} from "../aboutContent";

interface ISummaryBio {
    elevator: string[];
    leadLine?: string;
}

const LEAD_PARAGRAPH_CLASS = "text-lg leading-relaxed text-primary";
const PARAGRAPH_CLASS = "text-base leading-relaxed text-muted";

export const SummaryBio: React.FC<ISummaryBio> = ({elevator, leadLine}) => {
    return (
        <div className="flex flex-col">
            {hasText(leadLine) && (
                <p className="text-xl sm:text-2xl font-semibold leading-snug text-primary mb-3">{leadLine}</p>
            )}
            <div className="flex flex-col space-y-3">
                {elevator.map((text, idx) => (
                    <p key={`${text}-${idx}`} className={idx === 0 ? LEAD_PARAGRAPH_CLASS : PARAGRAPH_CLASS}>
                        {text}
                    </p>
                ))}
            </div>
        </div>
    );
};

export default SummaryBio;
