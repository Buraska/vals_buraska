import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { QuickLinks } from "@/components/QuickLinks";
import { Title } from "@/components/Title";
import { ValueProps } from "@/components/ValueProps";
import { Contact } from "@/components/Contact";
import { Team } from "@/components/Team";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Title />
        <QuickLinks />
        <ValueProps />
        <Contact />
        <Team />
        <Footer />
      </main>
    </>
  );
}
