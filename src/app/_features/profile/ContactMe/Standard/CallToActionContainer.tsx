import React from "react";
import {IContactInfo} from "@/app/_models/user";
import CallToActionHeader from "@/app/_features/profile/ContactMe/Standard/CallToActionHeader";
import CallToActionSocials from "@/app/_features/profile/ContactMe/Standard/CallToActionSocials";
import ButtonGeneric from "@/app/_components/common/buttons/ButtonGeneric";
import {siteConfig} from "@/site.config";

interface ICallToActionContainerProps {
    contactInfo: IContactInfo;
}

export const CallToActionContainer: React.FC<ICallToActionContainerProps> = ({
    contactInfo,
}) => {
    return (
        <div className="w-full md:w-5/12 min-w-0 flex flex-col justify-between gap-6 text-left">
            <div className="flex flex-col gap-4">
                <CallToActionHeader contactInfo={contactInfo}/>
                <CallToActionSocials contactInfo={contactInfo}/>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
                <ButtonGeneric
                    text={siteConfig.copy.downloadResume}
                    url={siteConfig.resume.path}
                    isPrimary={true}
                    download={siteConfig.resume.downloadName}
                />
            </div>
        </div>
    );
};

export default CallToActionContainer;
