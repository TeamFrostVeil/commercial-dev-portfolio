import MainContainer from "@/app/_components/common/MainContainer";
import ArticlesHome from "@/app/_features/articles/ArticlesHome";
import React from "react";
import {requireSection} from "@/app/_utilities/siteSections";
import {buildPageMetadata, pageSeo} from "@/app/_utilities/metadata";

export const metadata = buildPageMetadata(pageSeo.articles);

const ArticlesPage: React.FC = () => {
    requireSection("articles");

    return (
        <MainContainer>
            <ArticlesHome/>
        </MainContainer>
    );
};

export default ArticlesPage;
