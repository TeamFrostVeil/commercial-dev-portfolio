import React from "react";

interface IBasicSectionHeader {
    headerTitle: string;
    subHeaderTitle?: string;
}

export const BasicSectionHeader: React.FC<IBasicSectionHeader> = ({
    headerTitle,
    subHeaderTitle,
}) => {
    return (
        <div className="flex flex-col mb-6 py-2 w-full">
            <h2 className="text-2xl sm:text-3xl font-semibold text-primary">
                {headerTitle}
            </h2>
            {subHeaderTitle && (
                <p className="text-sm font-medium text-muted mt-1">
                    {subHeaderTitle}
                </p>
            )}
        </div>
    );
};

export default BasicSectionHeader;
