import React from "react";
import { logos } from "@/data/logos";
import TechLogo from "./techLogo.component";

// One entry per logo file: React Native and FCM share their parent's logo.
const names = Object.keys(logos).filter(
  (name, index, all) =>
    name !== "LinkedIn" &&
    all.findIndex((other) => logos[other] === logos[name]) === index,
);
const half = Math.ceil(names.length / 2);
const rows = [names.slice(0, half), names.slice(half)];

const LogoCarousel = () => {
  return (
    <section
      aria-label="Technologies I work with"
      className="mx-[calc(50%-50vw)] flex flex-col gap-4"
    >
      {rows.map((row, index) => (
        <div key={index} className="marquee">
          {/* The second copy makes the loop seamless. */}
          {[false, true].map((isCopy) => (
            <ul
              key={String(isCopy)}
              aria-hidden={isCopy}
              className={`marquee-track ${index % 2 ? "marquee-reverse" : ""} ${
                isCopy ? "marquee-copy" : ""
              }`}
            >
              {row.map((name) => (
                <li
                  key={name}
                  className="flex shrink-0 items-center gap-3 rounded-xl bg-panel px-5 py-4 text-lg font-medium text-white"
                >
                  <TechLogo name={name} size={36} />
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      ))}
      <label className="motion-toggle mx-auto flex cursor-pointer items-center gap-2 py-2 text-slate-300">
        <input
          id="pause-motion"
          type="checkbox"
          className="h-4 w-4 accent-primary_green"
        />
        Pause animation
      </label>
    </section>
  );
};

export default LogoCarousel;
