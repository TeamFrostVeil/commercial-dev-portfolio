import './_styles/globals.css'
import {Inter} from "next/font/google";
import ThemeProviders from "./_components/ui/ThemeProviders";
import Header from "./_components/ui/Header";
import Footer from "./_components/ui/Footer";
import JsonLd from "./_components/common/JsonLd";
import {buildRootMetadata} from "./_utilities/metadata";
import {user} from "../../data/user";

const inter = Inter({subsets: ["latin"]});

export const metadata = buildRootMetadata();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProviders>
          <div className="m-auto min-h-screen text-text">
            <Header profileMain={user}/>
            <div>{children}</div>
            <Footer profileMain={user}/>
          </div>
        </ThemeProviders>
        <JsonLd/>
      </body>
    </html>
  );
}
