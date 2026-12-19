import React from "react";
import {ISocialInfo} from "@/app/_models/user";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import Link from "next/link";

interface ISocialMediaIconsProps {
    socialMedia: ISocialInfo[];
}

export const SocialMediaIcons: React.FC<ISocialMediaIconsProps> = ({socialMedia}) => {
    return (
        <div className="flex items-center gap-2">
            {socialMedia.map((item) => (
                <Link
                    key={item.id}
                    href={item.url}
                    aria-label={item.name.trim() || "Social media profile"}
                    className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-md text-primary hover:bg-surface transition-colors"
                >
                    <FontAwesomeIcon icon={item.icon}/>
                </Link>
            ))}
        </div>
    );
};

export default SocialMediaIcons;
