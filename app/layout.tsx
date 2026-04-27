import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Modern Dashboard",
  description: "Modern Next.js Dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <div className="flex min-h-screen bg-[#f6f7fb] dark:bg-[#050816]">
          <Sidebar />

          <div className="flex min-h-screen flex-1 flex-col">
            <Navbar />

            <main className="flex-1 p-5 md:p-8">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}