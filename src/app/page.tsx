import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { UnderDevelopment } from "@/components/UnderDevelopment";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <UnderDevelopment />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
