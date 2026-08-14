import type { Metadata } from "next";
import { Baloo_2, Outfit } from "next/font/google";
import "./globals.css";

const baloo = Baloo_2({
  variable: "--font-baloo",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "Soda & Bubbles — Sip. Pop. Refresh.",
  description:
    "Sodas italianas, bubble teas e kits para casamentos, aniversários e eventos. Mais que uma bebida… uma experiência.",
  icons: {
    icon: [{ url: "/images/logo-sb.png", type: "image/png" }],
    shortcut: "/images/logo-sb.png",
    apple: "/images/logo-sb.png",
  },
  openGraph: {
    title: "Soda & Bubbles",
    description:
      "Sip. Pop. Refresh. — Sabores vibrantes para o dia a dia e para a sua festa.",
    images: ["/images/logo-sb.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${baloo.variable} ${outfit.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
