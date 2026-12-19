import type { Metadata } from "next";
import { About, Values, WhyUs } from "@/components/sections/Company";
import { Careers } from "@/components/sections/Careers";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { HomeExperience } from "@/components/site/HomeExperience";
import { HomeFooter } from "@/components/site/HomeFooter";
import { HomeNavigation } from "@/components/site/HomeNavigation";
import { Projects, ProjectViewer } from "@/components/sections/Projects";
import { Services, Process } from "@/components/sections/Services";
import "@/styles/home.css";

export const metadata: Metadata = {
  title: "Jay-Khar Construction Pvt. Ltd. | Builders with Professional Touch",
  description:
    "Architecture, interior design, structural engineering, and construction services in Marthandam, Kanniyakumari.",
};

export default function HomePage() {
  return (
    <HomeExperience>
      <HomeNavigation />
      <main>
        <Hero />
        <About />
        <Values />
        <Services />
        <Process />
        <Projects />
        <WhyUs />
        <Careers />
        <Faq />
        <Contact />
      </main>
      <HomeFooter />
      <ProjectViewer />
    </HomeExperience>
  );
}
