import React from "react";

interface IMainContainerProps {
    children: React.ReactNode;
}

export const MainContainer: React.FC<IMainContainerProps> = ({children}) => {
    const styles = {
        container: "flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8",
    };

    return (
        // tabIndex={-1} lets the "Skip to main content" link move keyboard focus here.
        <main id="main-content" tabIndex={-1} className={`${styles.container} focus:outline-none`}>
            {children}
        </main>
    );
};

export default MainContainer;
