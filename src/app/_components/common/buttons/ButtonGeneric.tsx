import React from "react";
import Link from "next/link";

interface IButtonGenericProps {
    text: string;
    url: string;
    isPrimary?: boolean;
    download?: boolean | string;
}

export const BUTTON_BASE_CLASS =
    "inline-flex items-center justify-center min-h-[44px] w-full sm:w-auto px-5 py-2.5 text-base font-medium border border-solid rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-page";

export const BUTTON_PRIMARY_CLASS =
    "bg-accent text-on-accent border-accent hover:bg-accent-hover";

export const BUTTON_SECONDARY_CLASS =
    "bg-transparent border-border text-primary hover:bg-surface";

export const getButtonClassName = (isPrimary = true): string =>
    `${BUTTON_BASE_CLASS} ${isPrimary ? BUTTON_PRIMARY_CLASS : BUTTON_SECONDARY_CLASS}`;

export const ButtonGeneric: React.FC<IButtonGenericProps> = ({
    text,
    url,
    isPrimary = true,
    download = false,
}) => {
    const className = getButtonClassName(isPrimary);

    if (download) {
        const filename = typeof download === "string" ? download : undefined;

        return (
            <a href={url} download={filename} className={className} data-variant={isPrimary ? "primary" : "secondary"}>
                {text}
            </a>
        );
    }

    return (
        <Link href={url} className={className} data-variant={isPrimary ? "primary" : "secondary"}>
            {text}
        </Link>
    );
};

export default ButtonGeneric;
