import React from "react";
import Link from "next/link";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {IContactInfo} from "@/app/_models/user";
import {faEnvelope} from "@fortawesome/free-solid-svg-icons";

interface ICallToActionSocialsProps {
    contactInfo: IContactInfo;
}

export const CallToActionSocials: React.FC<ICallToActionSocialsProps> = ({
    contactInfo,
}) => {
    return (
        <div className="w-full">
            <ul className="flex flex-col gap-1 text-base text-left text-primary">
                <li className="flex items-center gap-3 py-2 text-muted">
                    <FontAwesomeIcon icon={faEnvelope} size="lg" aria-hidden="true"/>
                    <span>Replies in 24h</span>
                </li>
                {contactInfo.socials.map((social) => (
                    <li key={social.id}>
                        <Link
                            href={social.url}
                            className="inline-flex items-center gap-3 min-h-[44px] py-1 text-primary hover:underline"
                        >
                            <FontAwesomeIcon icon={social.icon} aria-hidden="true"/>
                            <span>{social.name}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default CallToActionSocials;
