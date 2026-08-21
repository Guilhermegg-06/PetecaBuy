import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const pageTitle = "PetecaBuy | Comprar ficou mais simples";
const pageDescription =
  "Praticidade, rapidez e confiança para facilitar suas compras, todos os dias, com entrega para todo o Brasil.";

function resolveBaseUrl(requestHeaders: Headers) {
  const forwardedHost = requestHeaders.get("x-forwarded-host")?.split(",")[0]?.trim();
  const host = forwardedHost || requestHeaders.get("host");
  const forwardedProtocol = requestHeaders
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim();

  if (!host) return new URL("https://petecabuy.com.br");

  const protocol =
    forwardedProtocol || (host.startsWith("localhost") ? "http" : "https");

  try {
    return new URL(`${protocol}://${host}`);
  } catch {
    return new URL("https://petecabuy.com.br");
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const metadataBase = resolveBaseUrl(requestHeaders);
  const socialImage = new URL("/og.png", metadataBase).toString();

  return {
    metadataBase,
    title: pageTitle,
    description: pageDescription,
    applicationName: "PetecaBuy",
    keywords: [
      "PetecaBuy",
      "compras online",
      "entrega para todo o Brasil",
      "atendimento pelo WhatsApp",
    ],
    authors: [{ name: "PetecaBuy" }],
    creator: "PetecaBuy",
    alternates: { canonical: "/" },
    icons: {
      icon: "/assets/logo/petecabuy-icon.png",
      shortcut: "/assets/logo/petecabuy-icon.png",
      apple: "/assets/logo/petecabuy-icon.png",
    },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url: metadataBase,
      siteName: "PetecaBuy",
      title: pageTitle,
      description: pageDescription,
      images: [
        {
          url: socialImage,
          width: 1732,
          height: 909,
          alt: "PetecaBuy. Comprar ficou mais simples.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [socialImage],
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#031A43",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link
          rel="preload"
          as="image"
          href="/assets/campaign/petecabuy-hero.png"
        />
      </head>
      <body className={poppins.variable}>{children}</body>
    </html>
  );
}
