import React from "react";
import {IContactInfo} from "@/app/_models/user";
import {siteConfig} from "@/site.config";

interface ICallToActionHeaderProps {
    contactInfo: IContactInfo;
}

export const CallToActionHeader: React.FC<ICallToActionHeaderProps> = ({
    contactInfo,
}) => {
    return (
        <div className="w-full">
            <h2 className="text-2xl sm:text-3xl font-semibold text-primary text-left">
                {siteConfig.copy.letsTalk}
            </h2>
            <p className="text-base leading-relaxed text-muted mt-2 text-left">
                {contactInfo.contactBrief}
            </p>
        </div>
    );
};

export default CallToActionHeader;
