"use client";

import { LightBulbIcon } from "@heroicons/react/24/solid";
import React from "react";
import ClientUtils from "./clientUtils.component";

const headerLists = [
  { title: "Home", link: "/" },
  { title: "Portfolio", link: "/" },
  { title: "About", link: "/" },
  { title: "Contact", link: "/" },
];

const Header = () => {
  return (
    <div className="bg-body_background w-full h-16 px-12 shadow-md border-b flex items-center justify-between ">
      <div>
        <LightBulbIcon className="w-10 h-10 text-primary_green" />
      </div>
      <ul className="flex gap-5">
        {headerLists.map((item, index) => (
          <li key={index}>
            <ClientUtils.HeaderButton href={item.link} isActive={index === 0}>
              {item.title}
            </ClientUtils.HeaderButton>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Header;
