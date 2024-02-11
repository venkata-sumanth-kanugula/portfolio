import React from "react";
import ServerUtils from "./serverUtils.component";
import ProjectCard from "./projectCard.component";

const Projects = () => {
  return (
    <section>
      <div className="bg-transparent  px-4 py-8">
        <ServerUtils.Heading className="text-center">
          {"Latest Projects"}
        </ServerUtils.Heading>
        <div className="flex items-center  justify-center">
          <div className="mt-10 sm:w-10/12 flex flex-col gap-20">
            {[1, 2].map((each, index) => (
              <ProjectCard key={index} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
