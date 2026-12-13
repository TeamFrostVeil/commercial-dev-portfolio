import React from "react";
import ThreeQuarterView from "../../ui/SubViews/ThreeQuarterView";
import HeaderGenericText from "./HeaderGenericText";

interface IPageHeaderProps {
  title: string;
}

export const PageHeader: React.FC<IPageHeaderProps> = ({ title }) => {
  return (
    <ThreeQuarterView>
      <HeaderGenericText text={title} />
    </ThreeQuarterView>
  );
};

export default PageHeader;
