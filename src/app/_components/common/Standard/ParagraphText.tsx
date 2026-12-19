import React from "react";

interface IParagraphTextProps {
    text: string;
}

export const ParagraphText: React.FC<IParagraphTextProps> = ({text}) => {
    return <p className="text-base leading-relaxed text-primary py-2">{text}</p>;
};

export default ParagraphText;
