import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/auth";
import { DataProvider } from "@/lib/store";
import { Navigation } from "@/components/Navigation";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata: Metadata = {
  title: "GlowUp | Habit Tracker",
  description: "Track your daily habits, tasks, and non-negotiables.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${jakarta.variable} font-sans antialiased bg-custard text-text-main`}>
        <AuthProvider>
          <DataProvider>
            <main className="pb-32 min-h-screen">
              {children}
            </main>
            <Navigation />
          </DataProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
