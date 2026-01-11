import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cakap Brunei - Brunei Bahasa Dictionary",
  description: "A user-friendly online dictionary for Brunei Malay (Bahasa Brunei) with English and Standard Malay translations. Learn common words, phrases, and expressions used in Brunei.",
  keywords: ["Brunei", "Malay", "Bahasa Brunei", "dictionary", "translation", "language"],
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#FFF9E6",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body>
        <div className="site-wrapper">
          <header className="site-header" role="banner">
            <div className="header-container">
              <h1 className="site-title">
                <a href="/" className="site-title-link">Cakap Brunei</a>
              </h1>
              <p className="site-tagline">Brunei Bahasa Dictionary</p>
            </div>
          </header>

          <main className="main-content" role="main" id="main-content">
            {children}
          </main>

          <footer className="site-footer" role="contentinfo">
            <div className="footer-container">
              <p>&copy; {new Date().getFullYear()} Cakap Brunei. All rights reserved.</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
