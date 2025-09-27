import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/ui/sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Marketing Assistant",
  description: "Your intelligent marketing automation platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="flex h-screen">
          <Sidebar className="hidden md:flex">
            <div className="p-6">
              <h2 className="text-lg font-semibold">AI Marketing Assistant</h2>
            </div>
            <nav className="flex-1 p-4">
              <ul className="space-y-2">
                <li><a href="/dashboard" className="block p-2 rounded hover:bg-accent">Dashboard</a></li>
                <li><a href="/brand-setup" className="block p-2 rounded hover:bg-accent">Brand Setup</a></li>
                <li><a href="/content-generator" className="block p-2 rounded hover:bg-accent">Content Generator</a></li>
                <li><a href="/campaigns" className="block p-2 rounded hover:bg-accent">Campaigns</a></li>
                <li><a href="/analytics" className="block p-2 rounded hover:bg-accent">Analytics</a></li>
                <li><a href="/settings" className="block p-2 rounded hover:bg-accent">Settings</a></li>
              </ul>
            </nav>
          </Sidebar>
          <main className="flex-1 overflow-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
