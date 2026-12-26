import React from "react";
import {getCurrentYear} from "@/app/_utilities/dateUtils";

interface ICopyrightTextProps {
    text: string;
}

export const CopyrightText: React.FC<ICopyrightTextProps> = ({text}) => {
    return (
        <div className="text-xs sm:text-sm text-muted">
            {text} &copy; {getCurrentYear()}
        </div>
    );
};

export default CopyrightText;
