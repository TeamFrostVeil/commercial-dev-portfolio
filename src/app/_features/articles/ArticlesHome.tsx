import React from "react";
import ThreeQuarterView from "../../_components/ui/SubViews/ThreeQuarterView";
import PageHeader from "../../_components/common/headers/PageHeader";
import ArticleCard from "./ArticleCard";

export const ArticlesHome: React.FC = ({}) => {
    return (
        <>
            <PageHeader title={"Articles"}/>
            <ThreeQuarterView>
                <ArticleCard/>
            </ThreeQuarterView>
        </>
    );
};

export default ArticlesHome;
