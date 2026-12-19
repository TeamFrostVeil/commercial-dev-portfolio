import Link from "next/link";
import React from "react";
import {IJobInfo} from "@/app/_models/user";

interface ITabSelectorBodyHeaderProps {
    displayedCompany: IJobInfo;
}

export const TabSelectorBodyHeader: React.FC<ITabSelectorBodyHeaderProps> = ({
    displayedCompany,
}) => {
    return (
        <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <h3 className="text-lg sm:text-xl font-semibold text-primary">
                    {displayedCompany?.Position}
                </h3>
                <Link
                    className="text-base font-medium text-primary underline underline-offset-4 hover:text-muted transition-colors"
                    href={displayedCompany?.CompanyURL}
                >
                    <span>
                        {" "}--&gt;{" "}
                        <span className="hover-underline-animation">
                            {displayedCompany?.CompanyName}
                        </span>
                    </span>
                </Link>
            </div>
            <p className="text-sm font-medium text-muted">{displayedCompany?.Tenure}</p>
        </div>
    );
};

export default TabSelectorBodyHeader;
