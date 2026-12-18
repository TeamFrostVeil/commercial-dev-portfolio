import {user} from "../../../../data/user";
import MainContainer from "@/app/_components/common/MainContainer";
import ContactMe from "@/app/_features/profile/ContactMe";
import React from "react";
import {requireSection} from "@/app/_utilities/siteSections";
import {buildPageMetadata, pageSeo} from "@/app/_utilities/metadata";

export const metadata = buildPageMetadata(pageSeo.contact);

const ContactMePage: React.FC = () => {
    requireSection("contact");

    return (
        <MainContainer>
            <ContactMe contactInfo={user.contactInfo}/>
        </MainContainer>
    );
};

export default ContactMePage;
