import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
});

// Fonte do logo. Por enquanto só o peso Medium; o resto da família entra depois.
const mugen = localFont({
  src: "./fonts/MugenGroteskFW-Medium.woff",
  weight: "500",
  variable: "--font-mugen",
  display: "swap",
});

const title = "Pandex Films | Produtora de Vídeo em Recife";
const description =
  "Filmes para marcas, eventos e empresas em Recife e João Pessoa. A emoção não acaba. Ela vira filme.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: "Pandex Films",
    locale: "pt_BR",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${montserrat.variable} ${mugen.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
