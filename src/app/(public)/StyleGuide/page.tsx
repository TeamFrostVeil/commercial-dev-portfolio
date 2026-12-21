import MainContainer from "@/app/_components/common/MainContainer";
import StyleGuide from "@/app/_features/styleGuide/StyleGuide";
import React from "react";
import {requireSection} from "@/app/_utilities/siteSections";
import {buildPageMetadata, pageSeo} from "@/app/_utilities/metadata";

export const metadata = buildPageMetadata(pageSeo.styleGuide);

const StyleGuidePage: React.FC = () => {
    requireSection("styleGuide");

    return (
        <MainContainer>
            <StyleGuide/>
        </MainContainer>
    );
};

export default StyleGuidePage;
