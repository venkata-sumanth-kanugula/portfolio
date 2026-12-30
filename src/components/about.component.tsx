import React from "react";
import { profile } from "@/data/portfolio";
import ServerUtils from "./serverUtils.component";

const About = () => {
  return (
    <section id="about">
      <ServerUtils.Heading>About me</ServerUtils.Heading>
      <div className="reveal mt-4 max-w-3xl flex flex-col gap-4 text-slate-300 text-lg">
        {profile.about.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </section>
  );
};

export default About;
