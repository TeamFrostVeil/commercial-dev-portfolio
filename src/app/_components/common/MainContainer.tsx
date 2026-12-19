import React from "react";

interface IMainContainerProps {
    children: React.ReactNode;
}

export const MainContainer: React.FC<IMainContainerProps> = ({children}) => {
    const styles = {
        container: "flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8",
    };

    return (
        <main className={styles.container}>{children}</main>
    );
};

export default MainContainer;
