import About from "@/components/about.component";
import Contact from "@/components/contact.component";
import Experience from "@/components/experience.component";
import Header from "@/components/header.component";
import LogoCarousel from "@/components/logoCarousel.component";
import Projects from "@/components/projects.component";
import Skills from "@/components/skills.component";
import SubHeader from "@/components/subheader.component";

const IndexPage = () => {
  return (
    <div id="top">
      <header className="sticky top-0 z-50">
        <Header />
      </header>
      <main className="mx-auto max-w-6xl px-4 sm:px-10 py-6 flex flex-col gap-20">
        <SubHeader />
        <LogoCarousel />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </div>
  );
};

export default IndexPage;
