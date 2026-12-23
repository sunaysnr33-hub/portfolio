import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sunay N — Software Developer & Cybersecurity Portfolio",
  description:
    "Neobrutalist portfolio of Sunay N — Software Developer at Sansera Engineering Pvt Ltd & B.Tech CSE (Cybersecurity) student specializing in Java, C, JavaScript, React, Next.js, Node.js, Express.js, FastAPI, REST APIs, and PostgreSQL.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased text-black min-h-screen">
        {children}
      </body>
    </html>
  );
}
