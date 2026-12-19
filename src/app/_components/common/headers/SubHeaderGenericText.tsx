import React from "react";

interface ISubHeaderGenericTextProps {
    text: string;
}

export const SubHeaderGenericText: React.FC<ISubHeaderGenericTextProps> = ({text}) => {
    return <h3 className="py-1 text-primary text-lg sm:text-xl font-semibold">{text}</h3>;
};

export default SubHeaderGenericText;
