import type { Metadata, Viewport } from "next";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/instrument-sans";
import "@fontsource/ibm-plex-mono/400.css";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const description = "Two structured learning paths, AI Engineering and Machine Learning, with lessons, practice, projects and progress tracking.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "AI and ML Learning Hub", template: "%s | AI and ML Learning Hub" },
  description,
  openGraph: { title: "AI and ML Learning Hub", description, type: "website", images: ["/og.png"] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0b1220" };

const themeScript = `try{var t=localStorage.getItem("roadmap-theme")||localStorage.getItem("theme")||"system";var l=t==="light"||(t==="system"&&matchMedia("(prefers-color-scheme: light)").matches);document.documentElement.dataset.theme=l?"light":"dark"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main" className="btn btn-primary fixed left-3 top-3 z-[70] -translate-y-24 focus:translate-y-0">
          Skip to content
        </a>
        <Header />
        <main id="main" className="min-h-[70vh]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
