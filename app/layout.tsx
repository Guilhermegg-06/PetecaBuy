import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://petecabuy.com.br"),
  title: "PetecaBuy | Tudo que você precisa, em um só lugar.",
  description:
    "A PetecaBuy está chegando para tornar suas compras mais simples, rápidas e seguras.",
  applicationName: "PetecaBuy",
  keywords: [
    "PetecaBuy",
    "e-commerce",
    "compras online",
    "tecnologia",
    "casa",
    "beleza",
    "esportes",
  ],
  authors: [{ name: "PetecaBuy" }],
  creator: "PetecaBuy",
  icons: {
    icon: "/petecabuy-mark.png",
    shortcut: "/petecabuy-mark.png",
    apple: "/petecabuy-mark.png",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "PetecaBuy",
    title: "PetecaBuy | Tudo que você precisa, em um só lugar.",
    description:
      "Uma nova experiência de compra está a caminho. Prática, rápida e confiável.",
    images: [
      {
        url: "/og-petecabuy.png",
        width: 1674,
        height: 941,
        alt: "PetecaBuy — Tudo que você precisa, em um só lugar.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PetecaBuy | Tudo que você precisa, em um só lugar.",
    description:
      "Uma nova experiência de compra está a caminho. Prática, rápida e confiável.",
    images: ["/og-petecabuy.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A1B3D",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={poppins.variable}>{children}</body>
    </html>
  );
}
