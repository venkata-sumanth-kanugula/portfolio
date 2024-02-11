import About from "@/components/about.component";
import Header from "@/components/header.component";
import Projects from "@/components/projects.component";
import SubHeader from "@/components/subheader.component";

const IndexPage = () => {
  return (
    <div>
      <header className="sticky top-0 z-[22222]">
        <Header />
      </header>
      <main className="px-10 py-4">
        <div className="flex flex-col gap-8">
          <SubHeader />
          <About />
          <Projects />
        </div>
      </main>
    </div>
  );
};

export default IndexPage;
