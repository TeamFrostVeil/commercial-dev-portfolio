import "./_styles/globals.css";
import {Inter} from "next/font/google";
import ThemeProviders from "./_components/ui/ThemeProviders";
import Header from "./_components/ui/Header";
import Footer from "./_components/ui/Footer";
import JsonLd from "./_components/common/JsonLd";
import Analytics from "./_components/common/Analytics";
import {buildRootMetadata} from "./_utilities/metadata";
import {resolveSiteLang} from "./_utilities/siteLang";
import {siteConfig} from "@/site.config";
import {user} from "../../data/user";

const inter = Inter({subsets: ["latin"], variable: "--font-inter"});

export const metadata = buildRootMetadata();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang={resolveSiteLang(siteConfig.site.lang)} className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-page text-primary font-sans antialiased">
        <ThemeProviders>
          <a href="#main-content" className="skip-link">
            {siteConfig.copy.skipToMainContent}
          </a>
          <div className="min-h-screen flex flex-col bg-page text-primary">
            <Header profileMain={user}/>
            <div className="flex-1 flex flex-col">{children}</div>
            <Footer profileMain={user}/>
          </div>
        </ThemeProviders>
        <JsonLd/>
        <Analytics/>
      </body>
    </html>
  );
}
