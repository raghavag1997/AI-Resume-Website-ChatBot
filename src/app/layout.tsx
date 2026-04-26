import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Raghav Agarwal | DevOps / DevSecOps Engineer",
  description:
    "Professional portfolio of Raghav Agarwal — DevSecOps Engineer II at Swiss Re. DevOps, cloud, security, and platform engineering.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Raghav Agarwal | DevOps / DevSecOps Engineer",
    description:
      "DevSecOps Engineer II at Swiss Re. DevOps, cloud, security, and platform engineering.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-950 text-zinc-50">
        {children}
      </body>
    </html>
  );
}
