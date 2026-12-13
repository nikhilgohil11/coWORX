import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "coWORX – Coworking Platform & Premium Workspace",
  description: "coWORX is the all-in-one coworking platform for operators, with billing, CRM, community, and analytics. Plus a flagship workspace in Global City, Virar West.",
  keywords: ["coWORX", "Coworking Space", "Coworking Software", "Coworking CRM", "White-Label Coworking", "Virar West", "Global City", "Office Space", "Hot Desk", "Private Office"],
  authors: [{ name: "coWORX Team" }],
  openGraph: {
    title: "coWORX – Coworking Platform & Premium Workspace",
    description: "Run your coworking space on coWORX, or join our flagship workspace in Virar West.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "coWORX – Coworking Platform & Premium Workspace",
    description: "Run your coworking space on coWORX, or join our flagship workspace in Virar West.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
