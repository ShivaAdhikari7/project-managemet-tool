import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "@/components/providers/theme-provider";
import ConvexClientProvider from "@/components/providers/convex-client-provider";
import { ConvexAuthNextjsServerProvider } from "@convex-dev/auth/nextjs/server";
import { Navigation } from "@/components/shared/navigation/Navigation";
import { Toaster } from "@/components/ui/sonner";
import { ConditionalWrapper } from "@/components/shared/ConditionalWrapper";
import { beatriceTrial, lucidaBright, helveticaNeue } from "../lib/fonts";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Avinto Kanban",
  description: "Internal Project Management Application",
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning={true}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <ConvexAuthNextjsServerProvider>
            <ConvexClientProvider>
              <div className="fixed top-0 left-0 right-0 z-50 h-16 border-b bg-background">
                <Navigation />
              </div>

              <ConditionalWrapper>{children}</ConditionalWrapper>

              <Toaster />
            </ConvexClientProvider>
          </ConvexAuthNextjsServerProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
