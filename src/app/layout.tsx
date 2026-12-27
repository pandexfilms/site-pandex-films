import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { CONTACT, SITE_URL } from "@/lib/site";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
});

// Fonte dos títulos: Michroma, licença livre (SIL OFL). Tem um peso só.
// A Mugen fica apenas no desenho do logo.
const michroma = localFont({
  src: "./fonts/Michroma-Regular.woff2",
  weight: "400 500",
  variable: "--font-michroma",
  display: "swap",
});

const title = "Pandex Films | Produtora de Vídeo em Recife";
const description =
  "Filmes para marcas, eventos e empresas em Recife e em todo o Brasil. A emoção não acaba. Ela vira filme.";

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

// Dados da empresa em formato que o Google lê.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Pandex Films",
  description,
  url: SITE_URL,
  image: `${SITE_URL}/opengraph-image`,
  telephone: `+${CONTACT.whatsappNumber}`,
  email: CONTACT.email,
  address: { "@type": "PostalAddress", addressLocality: "Recife", addressRegion: "PE", addressCountry: "BR" },
  areaServed: { "@type": "Country", name: "Brasil" },
  founder: { "@type": "Person", name: "Marcus Sampaio" },
  sameAs: [CONTACT.instagram],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${montserrat.variable} ${michroma.variable}`}>
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
