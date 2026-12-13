import MainContainer from "@/app/_components/common/MainContainer";
import ArticlesHome from "@/app/_features/articles/ArticlesHome";
import React from "react";
import {requireSection} from "@/app/_utilities/siteSections";

const ArticlesPage: React.FC = () => {
    requireSection("articles");

    return (
        <MainContainer>
            <ArticlesHome/>
        </MainContainer>
    );
};

export default ArticlesPage;
