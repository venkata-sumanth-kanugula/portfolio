import React from "react";
import { skills } from "@/data/portfolio";
import ServerUtils from "./serverUtils.component";

const Skills = () => {
  return (
    <section id="skills">
      <ServerUtils.Heading>Skills</ServerUtils.Heading>
      <div className="mt-4 divide-y divide-white/10">
        {skills.map((skill) => (
          <div
            key={skill.group}
            className="reveal grid md:grid-cols-3 gap-3 md:gap-10 py-5"
          >
            <h3 className="text-lg font-bold text-white">{skill.group}</h3>
            <div className="md:col-span-2">
              <ServerUtils.Tags items={skill.items} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
