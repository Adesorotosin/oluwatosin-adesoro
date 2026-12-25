import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { ChristmasDecor } from "@/components/snowfall";
import { PortfolioEntrance } from "@/components/portfolio-entrance";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Oluwatosin Adesoro | Product Designer & Design Engineer",
  description:
    "Portfolio of Oluwatosin Adesoro - Product Designer & Design Engineer",
  icons: { icon: "/avatar-favicon.svg", shortcut: "/avatar-favicon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <body className="relative min-h-screen bg-[#080808] text-zinc-100 font-sans antialiased selection:bg-white selection:text-black">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <PortfolioEntrance />
          <ChristmasDecor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
