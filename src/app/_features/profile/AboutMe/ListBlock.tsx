"use client";

import React, {useId} from "react";

interface IListBlockProps {
    title: string;
    listProps: string[];
    /** `true` = stacked list, `false`/`undefined` = inline (horizontal) */
    vertical?: boolean;
    /** Heading level for the group label. Defaults to `h2`. */
    headingLevel?: 2 | 3;
}

const PILL_CLASS =
    "rounded-full not-italic border border-border/25 bg-surface text-primary px-3 py-1 text-sm";

/** A labelled group of static, non-focusable pill chips rendered as a semantic list. */
export const ListBlock: React.FC<IListBlockProps> = ({
    title,
    listProps,
    vertical = false,
    headingLevel = 2,
}) => {
    const headingId = useId();
    const Heading = headingLevel === 3 ? "h3" : "h2";

    return (
        <div className="w-full text-primary">
            <Heading id={headingId} className="text-base font-semibold text-primary mb-2">{title}</Heading>
            <ul
                aria-labelledby={headingId}
                className={
                    vertical
                        ? "flex flex-col gap-2 items-start"
                        : "flex flex-wrap gap-2"
                }
            >
                {listProps.map((item, idx) => (
                    <li key={`${item}-${idx}`} className={PILL_CLASS}>
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ListBlock;
