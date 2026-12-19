import React from "react";

interface ITextSectionHeaderGenericTextProps {
    text: string;
}

export const TextSectionHeaderGenericText: React.FC<ITextSectionHeaderGenericTextProps> = ({text}) => {
    return <div className="py-1 text-primary text-base font-semibold">{text}</div>;
};

export default TextSectionHeaderGenericText;
