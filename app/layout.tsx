import "../styles/globals.css";

import Header from "@/components/Header/Header";
import { Toaster } from "@/components/ui/sonner";
import { ChronosSessionProvider } from "@/context/chronos-session";
import { Providers } from "@/context/providers";
import type { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Chronos",
  description: "Log your hours by project, mark them billable, and move on."
};

interface RootLayoutProps {
  children: ReactNode;
}

const RootLayout = ({ children }: RootLayoutProps) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/assets/images/favicon.png" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark')
                } else {
                  document.documentElement.classList.remove('dark')
                }
              } catch (_) {}
            `
          }}
        />
      </head>

      <body className="overflow-y-scroll-auto font-base relative min-h-screen w-full overflow-x-hidden scroll-smooth font-sans antialiased">
        <Providers>
          <ChronosSessionProvider>
            <div className="flex h-screen flex-col bg-gray-50 dark:bg-gray-950">
              <Header />
              <main className="flex-1 overflow-auto">{children}</main>
            </div>
            <Toaster />
          </ChronosSessionProvider>
        </Providers>
      </body>
    </html>
  );
};

export default RootLayout;
