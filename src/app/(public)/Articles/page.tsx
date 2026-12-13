import MainContainer from "@/app/_components/common/MainContainer";
import ArticlesHome from "@/app/_features/articles/ArticlesHome";
import React from "react";

const ArticlesPage: React.FC = () => {
    return (
        <MainContainer>
            <ArticlesHome/>
        </MainContainer>
    );
};

export default ArticlesPage;
