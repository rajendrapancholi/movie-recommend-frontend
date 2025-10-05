import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Move Recommender",
  description: "Movie recommender ai system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        
      >
        {children}
      </body>
    </html>
  );
}
