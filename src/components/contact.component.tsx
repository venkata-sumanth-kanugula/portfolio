import { EnvelopeIcon, MapPinIcon } from "@heroicons/react/24/solid";
import React from "react";
import { profile } from "@/data/portfolio";
import TechLogo from "./techLogo.component";

const Contact = () => {
  return (
    <footer
      id="contact"
      className="reveal-footer bg-panel rounded-xl px-5 py-12 text-center"
    >
      <h2 className="font-orbitron text-2xl font-bold uppercase text-white">
        Contact
      </h2>
      <a
        href={`mailto:${profile.email}`}
        className="mt-4 inline-flex items-center gap-3 text-lg sm:text-2xl font-bold text-primary_green underline underline-offset-4"
      >
        <EnvelopeIcon className="h-6 w-6 shrink-0" />
        {profile.email}
      </a>
      <p className="mt-2 flex items-center justify-center gap-2 text-slate-300">
        <MapPinIcon className="h-5 w-5 text-primary_green" />
        {profile.location}
      </p>
      <div className="mt-4 flex justify-center gap-6 font-bold text-white">
        <a
          className="flex items-center gap-2.5 py-2 underline underline-offset-4"
          href={profile.linkedin}
        >
          <TechLogo name="LinkedIn" size={24} />
          LinkedIn
        </a>
        <a
          className="flex items-center gap-2.5 py-2 underline underline-offset-4"
          href={profile.github}
        >
          <TechLogo name="GitHub" size={24} />
          GitHub
        </a>
      </div>
    </footer>
  );
};

export default Contact;
