import React from "react";

interface IThreeQuarterViewProps {
    children: React.ReactNode;
    divider?: boolean;
}

export const ThreeQuarterView: React.FC<IThreeQuarterViewProps> = ({
    children,
    divider,
}) => {
    const innerClass = divider
        ? "flex flex-nowrap items-center justify-between gap-2 py-4 w-full max-w-5xl border-t border-border/30 text-primary"
        : "flex flex-wrap items-center justify-between gap-4 py-4 w-full max-w-5xl text-primary";

    return (
        <div className="flex justify-center w-full px-4 sm:px-6 lg:px-8">
            <div className={innerClass}>{children}</div>
        </div>
    );
};

export default ThreeQuarterView;
