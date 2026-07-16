import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ClerkProvider } from "@clerk/nextjs";
import { Navigation } from "@/components/navigation";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RAG Chatbot by Ahnaf",
  description:
    "A chatbot that uses Retrieval-Augmented Generation (RAG) to provide accurate and contextually relevant responses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("h-full", "antialiased", "font-sans", inter.variable)}>
      <ClerkProvider>
        <body className="min-h-full flex flex-col dark">
          <Navigation />
          {children}
        </body>
      </ClerkProvider>
    </html>
  );
}
