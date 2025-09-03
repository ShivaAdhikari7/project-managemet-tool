import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProviders } from "./components/providers/auth-provider";
import { ThemeProvider } from "./components/providers/theme-provider";
import { Navigation } from "@/components/shared/navigation";
import { Footer } from "@/components/shared/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Avinto PM",
  description: "Internal Project Managment Application",
  icons: {
    icon: "./logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthProviders>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <div className=" flex flex-col">
              <div className="w-full border-b">
                <div className="container mx-auto">
                  <Navigation />
                </div>
              </div>

              {children}

              {/* <div className="w-full border-t mt-auto">
                <div className="container mx-auto">
                  <Footer />
                </div>
              </div> */}
            </div>
          </ThemeProvider>
        </AuthProviders>
      </body>
    </html>
  );
}
