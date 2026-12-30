import { LightBulbIcon } from "@heroicons/react/24/solid";
import React from "react";

const headerLists = [
  { title: "About", link: "#about" },
  { title: "Work", link: "#work" },
  { title: "Experience", link: "#experience" },
  { title: "Skills", link: "#skills" },
  { title: "Contact", link: "#contact" },
];

const Header = () => {
  return (
    <div className="relative bg-body_background w-full h-16 px-4 sm:px-12 shadow-md border-b border-white/15 flex items-center justify-between">
      <a href="#top" aria-label="Back to top" className="hidden sm:block">
        <LightBulbIcon className="w-10 h-10 text-primary_green" />
      </a>
      <nav aria-label="Main" className="w-full sm:w-auto">
        <ul className="flex justify-between sm:gap-7">
          {headerLists.map((item) => (
            <li key={item.link}>
              <a
                href={item.link}
                className="inline-block py-3 text-slate-300 hover:text-primary_green text-sm sm:text-lg font-medium"
              >
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div
        aria-hidden
        className="scroll-progress absolute inset-x-0 -bottom-px h-0.5 bg-primary_green"
      />
    </div>
  );
};

export default Header;
