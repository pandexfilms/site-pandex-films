import { About } from "@/components/About";
import { Acronym } from "@/components/Acronym";
import { BambooCurtain } from "@/components/BambooCurtain";
import { Clients } from "@/components/Clients";
import { ContactForm } from "@/components/ContactForm";
import { Films } from "@/components/Films";
import { Footer } from "@/components/Footer";
import { Formats } from "@/components/Formats";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WHATSAPP_MESSAGES } from "@/lib/site";

// Preto e branco alternados, como o panda: topo preto, faixa branca, clientes e sobre pretos,
// PANDEX branco, cortina e filmes pretos, contato branco, rodapé preto.
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Formats />
        <Clients />
        <About />
        <Acronym />
        <BambooCurtain />
        <Films />
        <ContactForm />
      </main>
      <Footer />
      <WhatsAppButton message={WHATSAPP_MESSAGES.flutuante} />
    </>
  );
}
