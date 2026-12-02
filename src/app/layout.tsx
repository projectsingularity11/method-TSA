import type { Metadata } from "next";
import "@fontsource-variable/geist";
import "@fontsource-variable/space-grotesk";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/ibm-plex-mono/400.css";
import "./globals.css";
import "./method-design.css";
import "./course.css";
import { siteOrigin } from "../lib/site-origin";
import { Header, Footer } from "../components/shell";
export const metadata: Metadata = {
  title: {
    default: "Method — Understand how AI works",
    template: "%s | Method",
  },
  description:
    "An interactive AI learning portal for grades 9–12. Explore twelve lessons, six browser experiments, and three applied missions.",
  icons: "/favicon.svg",
  openGraph: {
    title: "Method — Understand how AI works",
    description: "Interactive AI literacy for grades 9–12",
    type: "website",
    ...(siteOrigin
      ? {
          images: [
            {
              url: siteOrigin + "/method-social.png",
              width: 1200,
              height: 630,
              alt: "Method, interactive AI literacy for grades 9–12",
            },
          ],
        }
      : {}),
  },
};
const themeScript = `try{var theme=localStorage.getItem('method-theme');document.documentElement.dataset.theme=theme==='dark'||theme==='light'?theme:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}catch{}`;
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {!siteOrigin && (
          <meta property="og:image" content="/method-social.png" />
        )}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
