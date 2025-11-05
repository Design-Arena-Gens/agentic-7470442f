import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Text to Video Generator",
  description: "Convert your text into animated videos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
