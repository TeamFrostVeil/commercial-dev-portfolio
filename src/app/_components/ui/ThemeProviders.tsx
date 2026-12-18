"use client";

import React from "react";
import {ThemeProvider} from "next-themes";

interface IThemeProvidersProps {
    children: React.ReactNode;
}

/** Client wrapper for next-themes so the root layout can stay a Server Component. */
export const ThemeProviders: React.FC<IThemeProvidersProps> = ({children}) => (
    <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
    >
        {children}
    </ThemeProvider>
);

export default ThemeProviders;
