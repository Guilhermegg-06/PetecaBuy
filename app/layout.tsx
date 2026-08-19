import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import "./intro.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://petecabuy.com.br"),
  title: "PetecaBuy | Tecnologia que simplifica",
  description:
    "Tecnologia, acessórios e produtos selecionados para trazer mais praticidade, desempenho e confiança ao seu dia.",
  applicationName: "PetecaBuy",
  keywords: [
    "PetecaBuy",
    "tecnologia",
    "acessórios",
    "headphones",
    "informática",
    "carregadores",
    "wearables",
  ],
  authors: [{ name: "PetecaBuy" }],
  creator: "PetecaBuy",
  icons: {
    icon: "/assets/logo/petecabuy-icon.png",
    shortcut: "/assets/logo/petecabuy-icon.png",
    apple: "/assets/logo/petecabuy-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "PetecaBuy",
    title: "PetecaBuy | Tecnologia que simplifica",
    description: "Produtos que fazem a diferença.",
    images: [
      {
        url: "/og.png",
        width: 1536,
        height: 1024,
        alt: "PetecaBuy — Tecnologia que simplifica. Produtos que fazem a diferença.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PetecaBuy | Tecnologia que simplifica",
    description: "Produtos que fazem a diferença.",
    images: ["/og.png"],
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
