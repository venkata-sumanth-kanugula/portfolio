import React from "react";
import type { IProject } from "@/data/portfolio";
import ServerUtils from "./serverUtils.component";

const ProjectCard: React.FC<{ index: number; project: IProject }> = ({
  index,
  project,
}) => {
  return (
    <article
      className={`reveal flex flex-col gap-5 md:gap-10 md:items-center ${
        index % 2 ? "md:flex-row-reverse" : "md:flex-row"
      }`}
    >
      <div className="w-full md:w-2/5 shrink-0 rounded-xl bg-panel transition-transform duration-300 hover:-translate-y-1.5 px-6 py-8 md:py-14 text-center">
        <p className="font-orbitron text-4xl lg:text-5xl font-extrabold text-primary_green">
          {project.metric}
        </p>
        <p className="mt-2 font-medium text-slate-200">{project.metricLabel}</p>
      </div>
      <div className="flex flex-col gap-4">
        <div>
          <h3 className="text-white font-orbitron font-bold tracking-wide text-xl lg:text-2xl">
            {project.title}
          </h3>
          <p className="mt-1 text-primary_green font-medium">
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
