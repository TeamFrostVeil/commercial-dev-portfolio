import React from "react";
import BasicSectionHeader from "./headers/BasicSectionHeader";

interface IProfileSectionProps {
    id: string;
    title?: string;
    subTitle?: string;
    children: React.ReactNode;
}

export const ContentContainer: React.FC<IProfileSectionProps> = ({
    id,
    title,
    subTitle,
    children,
}) => {
    const styles = {
        container: "w-full max-w-5xl mx-auto py-8 sm:py-12 flex flex-col",
    };

    return (
        <section id={id} className={styles.container}>
            {title && <BasicSectionHeader headerTitle={title} subHeaderTitle={subTitle}/>}

            {children}
        </section>
    );
};

export default ContentContainer;
