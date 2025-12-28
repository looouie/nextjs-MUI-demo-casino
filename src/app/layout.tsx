import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers/Providers";

export const metadata: Metadata = {
  title: "NextJS Demo Casino Louie",
  description: "Casino demo app develop with NextJS 15",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-background text-foreground">
        <AppRouterCacheProvider>
          <Providers>
            <Header />
            <main className="flex flex-col items-center mx-auto mt-6 px-4">
              {children}
              <Footer />
            </main>
          </Providers>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
