import { BuildingOffice2Icon } from "@heroicons/react/24/solid";
import React from "react";
import type { IProject } from "@/data/portfolio";
import ProjectVisual from "./projectVisual.component";
import ServerUtils from "./serverUtils.component";

const ProjectCard: React.FC<{ index: number; project: IProject }> = ({
  index,
  project,
}) => {
  const isFlipped = index % 2 === 1;
  return (
    <article
      className={`flex flex-col gap-6 md:gap-12 md:items-center ${
        isFlipped ? "md:flex-row-reverse" : "md:flex-row"
      }`}
    >
      <div
        className={`${
          isFlipped ? "reveal-right" : "reveal-left"
        } w-full md:w-5/12 shrink-0`}
      >
        <div className="rounded-xl bg-panel p-6 lg:p-8 transition-transform duration-300 hover:-translate-y-1.5">
          <ProjectVisual visual={project.visual} />
        </div>
      </div>
      <div
        className={`${
          isFlipped ? "reveal-left" : "reveal-right"
        } flex flex-col gap-4`}
      >
        <div>
          <h3 className="text-white font-orbitron font-bold tracking-wide text-xl lg:text-2xl">
            {project.title}
          </h3>
          <p className="mt-1 flex items-center gap-2 text-primary_green font-medium">
            <BuildingOffice2Icon className="h-5 w-5 shrink-0" />
            {project.company}
          </p>
          <p className="pt-3 text-lg text-slate-300">{project.description}</p>
        </div>
        <ServerUtils.Tags items={project.tags} />
      </div>
    </article>
  );
};

export default ProjectCard;
