"use client";

import './_styles/globals.css'
import { Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import MainClientView from "./_components/ui/MainClientView";

const inter = Inter({ subsets: ["latin"] });


// formally MyApp
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
        >
          <MainClientView>{children}</MainClientView>
        </ThemeProvider>
      </body>
    </html>
  );
}
