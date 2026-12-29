import type { Metadata } from "next";
import { Bricolage_Grotesque, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { SoundProvider } from "@/components/SoundEngine";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GIT AVENGERS",
  description: "Your GitHub year, unwrapped.",
  openGraph: {
    title: "GIT AVENGERS",
    description: "Your GitHub year, unwrapped.",
    images: [{ url: "/og-image.png", width: 800, height: 800, alt: "GIT AVENGERS" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GIT AVENGERS",
    description: "Your GitHub year, unwrapped.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${bricolage.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <SoundProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <div className="flex-1">{children}</div>
          </div>
        </SoundProvider>
      </body>
    </html>
  );
}
