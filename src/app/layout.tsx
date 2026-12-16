import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Queen Street Art Studio | Fine Art Gallery — New Town, Edinburgh",
  description:
    "Independent fine art gallery and contemporary studio at 39b Queen Street, Edinburgh EH2. Original Scottish paintings, mixed media works, and bespoke commissions.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#2243B6] selection:text-[#F4EFE6]">
        {children}
      </body>
    </html>
  );
}
