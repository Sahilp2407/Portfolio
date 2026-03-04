import type { Metadata } from "next";
import "./globals.css";
import { SoundProvider } from "@/context/SoundContext";

export const metadata: Metadata = {
  title: "Sahil Pandey | Full Stack Developer · AI Builder · Rapper",
  description:
    "Portfolio of Sahil Pandey — Full Stack Developer, AI Explorer, UI/UX Designer & Rapper. Building futuristic digital experiences from Mumbai.",
  keywords: [
    "Sahil Pandey",
    "Full Stack Developer",
    "AI Developer",
    "React Developer",
    "Next.js",
    "Rapper",
    "isthat__sahil",
    "Portfolio",
    "UI/UX Designer",
  ],
  authors: [{ name: "Sahil Pandey", url: "https://github.com/Sahilp2407" }],
  openGraph: {
    title: "Sahil Pandey | Full Stack Developer · AI Builder · Rapper",
    description: "Futuristic portfolio of Sahil Pandey — coding meets culture.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sahil Pandey | Dev × Rapper",
    description: "Full Stack Developer, AI Builder & Rapper based in India.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-background text-white antialiased" suppressHydrationWarning>
        <SoundProvider>
          {children}
        </SoundProvider>
      </body>
    </html>
  );
}
// Trigger Vercel Build
