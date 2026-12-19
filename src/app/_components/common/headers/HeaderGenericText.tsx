import React from "react";

interface IHeaderGenericTextProps {
    text: string;
}

export const HeaderGenericText: React.FC<IHeaderGenericTextProps> = ({text}) => {
    return <h2 className="py-1 text-primary text-2xl sm:text-3xl font-semibold">{text}</h2>;
};

export default HeaderGenericText;
