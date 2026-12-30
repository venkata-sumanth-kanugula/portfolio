import React from "react";
import { profile } from "@/data/portfolio";

const Contact = () => {
  return (
    <footer
      id="contact"
      className="reveal bg-panel rounded-xl px-5 py-12 text-center"
    >
      <h2 className="font-orbitron text-2xl font-bold uppercase text-white">
        Contact
      </h2>
      <a
        href={`mailto:${profile.email}`}
        className="mt-4 inline-block text-lg sm:text-2xl font-bold text-primary_green underline underline-offset-4"
      >
        {profile.email}
      </a>
      <p className="mt-2 text-slate-300">{profile.location}</p>
      <div className="mt-4 flex justify-center gap-6 font-bold text-white">
        <a
          className="py-2 underline underline-offset-4"
          href={profile.linkedin}
        >
          LinkedIn
        </a>
        <a className="py-2 underline underline-offset-4" href={profile.github}>
          GitHub
        </a>
      </div>
    </footer>
  );
};

export default Contact;
