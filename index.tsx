// app/layout.tsx
import "./globals.css"; // your global styles
import { Inter } from "next/font/google";
import Navigation from "./components/Navigation"; // your Nav component
import { ReactNode } from "react";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "QuizQuest",
  description: "AI-Powered Quiz Platform",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navigation />
        <main className="pt-20">{children}</main>
      </body>
    </html>
  );
}
