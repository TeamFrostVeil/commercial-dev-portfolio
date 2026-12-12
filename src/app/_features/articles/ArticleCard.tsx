import React from "react";
import HeaderLinkText from "../../_components/common/links/HeaderLinkText";
import SubHeaderGenericText from "../../_components/common/headers/SubHeaderGenericText";

export const ArticleCard: React.FC = () => {
    return (
        <>
            <HeaderLinkText url={""} urlText={"Test Title"}/>
            {/* <SubHeaderGenericText text={"Date here"}/> */}
        </>
    );
};

export default ArticleCard;
