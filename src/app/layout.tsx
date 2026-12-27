import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({ subsets: ["latin"] });

const title = "PeekPack: Box Packing Puzzle for iPhone";
const description =
  "Help the Ada family move house in 360 packing and unpacking puzzles. Play free at your own pace, with no lives or timers.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Ibrahim Uzun" }],
  manifest: "/site.webmanifest",
  itunes: { appId: "6751173624" },
  openGraph: { title, description, type: "website" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
