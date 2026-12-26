import React from "react";
import {IJobInfo} from "@/app/_models/user";

interface ITabSelectorButtonsProps {
    jobExperience: IJobInfo[];
    companyInBodyId: string;
    openExperience: (item: string) => void;
}

export const TabSelectorButtons: React.FC<ITabSelectorButtonsProps> = ({
    jobExperience,
    openExperience,
    companyInBodyId,
}) => {
    const isSelectedButton = (companyId: string) => companyInBodyId === companyId;

    return (
        <div
            id="tab"
            role="tablist"
            aria-label="Companies"
            className="flex flex-row overflow-x-auto md:overflow-visible md:flex-col gap-2 pb-2 md:pb-0 md:w-56 shrink-0"
        >
            {jobExperience.map((comp) => {
                const selected = isSelectedButton(comp["id"]);
                return (
                    <button
                        key={comp["id"]}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => openExperience(comp.id)}
                        className={`min-h-[44px] px-4 py-2 text-sm font-medium rounded-md text-left whitespace-nowrap md:whitespace-normal shrink-0 transition-colors ${
                            selected
                                ? "bg-accent text-on-accent border border-accent"
                                : "bg-transparent text-primary border border-transparent hover:bg-surface hover:border-border/25"
                        }`}
                    >
                        {comp["CompanyName"]}
                    </button>
                );
            })}
        </div>
    );
};

export default TabSelectorButtons;
