import React from "react";
import ServerUtils from "./serverUtils.component";

const About = () => {
  return (
    <section>
      <div>
        <ServerUtils.Heading>{"ABOUT ME"}</ServerUtils.Heading>
        <p className="text-primary_gray text-xl mt-3">
          {
            "What is Lorem Ipsum? Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum."
          }
        </p>
      </div>
    </section>
  );
};

export default About;
