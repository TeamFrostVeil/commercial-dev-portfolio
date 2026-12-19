"use client";

import React from "react";

interface IListBlockProps {
    title: string;
    listProps: string[];
    /** `true` = stacked list, `false`/`undefined` = inline (horizontal) */
    vertical?: boolean;
}

export const ListBlock: React.FC<IListBlockProps> = ({
    title,
    listProps,
    vertical = false,
}) => {
    return (
        <div className="w-full text-primary">
            <h3 className="text-lg sm:text-xl font-semibold text-primary mb-2">{title}:</h3>
            <ul
                className={
                    vertical
                        ? "flex flex-col gap-2 text-sm"
                        : "flex flex-wrap gap-2 text-sm"
                }
            >
                {listProps.map((item, idx) => (
                    <li
                        key={idx}
                        className="border border-border bg-surface text-primary px-2.5 py-1 rounded-md italic"
                    >
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ListBlock;
