import React from "react";
import {IContactInfo} from "@/app/_models/user";
import ContentContainer from "@/app/_components/common/ContentContainer";
import CallToActionContainer from "@/app/_features/profile/ContactMe/Standard/CallToActionContainer";
import ContactForm from "@/app/_features/profile/ContactMe/Standard/ContactForm";

interface IContactMeProps {
    contactInfo: IContactInfo;
}

export const ContactMe: React.FC<IContactMeProps> = ({contactInfo}) => {
    return (
        <ContentContainer id={"ContactSection"} title={"Contact"}>
            <div className="flex flex-col md:flex-row gap-8 w-full min-w-0 border border-border/25 shadow-sm dark:shadow-none dark:ring-1 dark:ring-white/5 rounded-lg bg-surface/40 p-4 sm:p-6 md:p-8">
                <CallToActionContainer contactInfo={contactInfo}/>
                <ContactForm/>
            </div>
        </ContentContainer>
    );
};

export default ContactMe;
