import React from "react";
import {IJobInfo} from "@/app/_models/user";

interface ITabSelectorSummaryProps {
    displayedCompany: IJobInfo;
}

export const TabSelectorBodySummary: React.FC<ITabSelectorSummaryProps> = ({
    displayedCompany,
}) => {
    return (
        <div className="mt-4 pt-4 text-base leading-relaxed w-full border-t border-border/25 text-primary">
            <ul className="space-y-2">
                {displayedCompany.BulletPoints.map((item, idx) => (
                    <li
                        key={idx}
                        className="relative pl-5 before:content-['-'] before:absolute before:left-0 before:text-muted"
                    >
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TabSelectorBodySummary;
