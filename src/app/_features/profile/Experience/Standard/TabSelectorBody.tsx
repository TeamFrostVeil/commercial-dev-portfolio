import React from "react";
import {IJobInfo} from "@/app/_models/user";
import TabSelectorBodyHeader from "@/app/_features/profile/Experience/Standard/TabSelectorBodyHeader";
import TabSelectorBodySummary from "@/app/_features/profile/Experience/Standard/TabSelectorBodySummary";

interface ITabSelectorBodyProps {
    displayedCompany: IJobInfo;
}

export const TabSelectorBody: React.FC<ITabSelectorBodyProps> = ({displayedCompany}) => {
    return (
        <div
            role="tabpanel"
            className="flex-1 min-w-0 text-primary md:border-l md:border-border/25 md:pl-6"
        >
            <TabSelectorBodyHeader displayedCompany={displayedCompany}/>
            <TabSelectorBodySummary displayedCompany={displayedCompany}/>
        </div>
    );
};

export default TabSelectorBody;
