// app/layout.tsx
import React from "react";
import "./globals.css";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { Toaster } from "sonner";

export const metadataBase = new URL("https://yourwebsite.com"); // replace with your actual domain

export const metadata = {
  title: "QuizQuest - AI-Powered Learning",
  description:
    "A comprehensive, AI-powered platform for creating quizzes, managing students, and tracking performance.",
  keywords: [
    "QuizQuest",
    "AI Quizzes",
    "Online Education",
    "Student Management",
    "AI Grading",
  ],
  authors: [{ name: "QuizQuest Team", url: "https://yourwebsite.com" }],
  creator: "QuizQuest Team",
  icons: {
    icon: "/QuizQuest-FaviconIcon.png",       // standard favicon
    shortcut: "/QuizQuest-FaviconIcon.png",   // legacy shortcut
  },
  openGraph: {
    type: "website",
    title: "QuizQuest - AI-Powered Learning",
    description:
      "Create AI-powered quizzes, manage students, and track performance with QuizQuest.",
    url: "https://yourwebsite.com",
    siteName: "QuizQuest",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "QuizQuest Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "QuizQuest - AI-Powered Learning",
    description:
      "Create AI-powered quizzes, manage students, and track performance with QuizQuest.",
    creator: "@QuizQuest",
    images: ["/og-image.png"],
  },
};

// separate viewport export (recommended in Next.js 13)
export const viewport = {
  width: "device-width",
  initialScale: 1.0,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Favicon & Manifest */}
        <link rel="icon" href="/QuizQuest-FaviconIcon.png" />
        <link rel="shortcut icon" href="/QuizQuest-FaviconIcon.png" />
        <link rel="manifest" href="/metadata.json" />
        <meta name="theme-color" content="#9e4bff" />

        {/* SEO Meta Tags */}
        <meta name="description" content={metadata.description} />
        <meta name="keywords" content={metadata.keywords.join(", ")} />
        <meta name="author" content={metadata.authors.map(a => a.name).join(", ")} />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        {/* Open Graph */}
        <meta property="og:type" content={metadata.openGraph.type} />
        <meta property="og:title" content={metadata.openGraph.title} />
        <meta property="og:description" content={metadata.openGraph.description} />
        <meta property="og:url" content={metadata.openGraph.url} />
        <meta property="og:site_name" content={metadata.openGraph.siteName} />
        {metadata.openGraph.images.map((img, idx) => (
          <meta key={idx} property="og:image" content={img.url} />
        ))}

        {/* Twitter Card */}
        <meta name="twitter:card" content={metadata.twitter.card} />
        <meta name="twitter:title" content={metadata.twitter.title} />
        <meta name="twitter:description" content={metadata.twitter.description} />
        <meta name="twitter:creator" content={metadata.twitter.creator} />
        {metadata.twitter.images.map((img, idx) => (
          <meta key={idx} name="twitter:image" content={img} />
        ))}
      </head>

      <body className="font-sans flex flex-col min-h-screen selection:bg-primary/20 bg-background text-foreground">
        {/* Navigation */}
        <Navigation />

        {/* Main Content */}
        <main className="flex-grow">{children}</main>

        {/* Footer */}
        <Footer />

        {/* Global Toasts */}
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}
