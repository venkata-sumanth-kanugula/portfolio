import {
  AcademicCapIcon,
  BuildingOffice2Icon,
  CalendarDaysIcon,
  MapPinIcon,
  TrophyIcon,
} from "@heroicons/react/24/solid";
import React from "react";
import { achievements, education, experience } from "@/data/portfolio";
import ServerUtils from "./serverUtils.component";

const Experience = () => {
  return (
    <section id="experience">
      <ServerUtils.Heading>Experience</ServerUtils.Heading>
      <div className="mt-8 flex flex-col gap-12">
        {experience.map((job) => (
          <article
            key={job.company}
            className="grid md:grid-cols-3 gap-4 md:gap-10"
          >
            <div className="reveal-left">
              <h3 className="text-xl font-bold text-white">{job.role}</h3>
              <p className="mt-1 flex items-center gap-2 text-primary_green font-medium">
                <BuildingOffice2Icon className="h-5 w-5 shrink-0 text-primary_green" />
                {job.company}
              </p>
              <p className="mt-1 flex items-center gap-2 text-slate-300">
                <MapPinIcon className="h-5 w-5 shrink-0 text-primary_green" />
                {job.location}
              </p>
              <p className="mt-1 flex items-center gap-2 text-slate-300">
                <CalendarDaysIcon className="h-5 w-5 shrink-0 text-primary_green" />
                {job.period}
              </p>
            </div>
            <div className="md:col-span-2 flex flex-col gap-6">
              <ul className="list-disc pl-5 flex flex-col gap-2.5 text-lg text-slate-300 marker:text-primary_green">
                {job.points.map((point) => (
                  <li key={point} className="reveal-right">
                    {point}
                  </li>
                ))}
              </ul>
              <ServerUtils.Tags items={job.stack} />
            </div>
          </article>
        ))}
      </div>
      <div className="reveal mt-14 grid md:grid-cols-2 gap-10">
        <div>
          <ServerUtils.Heading>Achievements</ServerUtils.Heading>
          {achievements.map((item) => (
            <div key={item.title} className="mt-4">
              <h3 className="flex items-center gap-2 text-lg font-bold text-white">
                <TrophyIcon className="h-5 w-5 shrink-0 text-primary_green" />
                {item.title}
              </h3>
              <p className="text-slate-300">{item.detail}</p>
            </div>
          ))}
        </div>
        <div>
          <ServerUtils.Heading>Education</ServerUtils.Heading>
          <h3 className="mt-4 text-lg font-bold text-white">
            {education.degree}
          </h3>
          <p className="mt-1 flex items-center gap-2 text-slate-300">
            <AcademicCapIcon className="h-5 w-5 shrink-0 text-primary_green" />
            {education.school}
          </p>
          <p className="mt-1 flex items-center gap-2 text-slate-300">
            <CalendarDaysIcon className="h-5 w-5 shrink-0 text-primary_green" />
            {education.period}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Experience;
