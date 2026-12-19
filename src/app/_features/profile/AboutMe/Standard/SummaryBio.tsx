import React from "react";
import ParagraphText from "../../../../_components/common/Standard/ParagraphText";

interface ISummaryBio {
    elevator: string[];
}

export const SummaryBio: React.FC<ISummaryBio> = ({elevator}) => {
    return (
        <div className="flex flex-col gap-2">
            {elevator.map((text, idx) => (
                <ParagraphText key={`${text}-${idx}`} text={text}/>
            ))}
        </div>
    );
};

export default SummaryBio;
