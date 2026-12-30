import React from "react";
import { projects } from "@/data/portfolio";
import ProjectCard from "./projectCard.component";
import ServerUtils from "./serverUtils.component";

const Projects = () => {
  return (
    <section id="work">
      <ServerUtils.Heading>Selected work</ServerUtils.Heading>
      <div className="mt-8 flex flex-col gap-14">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} index={index} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
