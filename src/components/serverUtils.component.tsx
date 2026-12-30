import React from "react";
import TechLogo from "./techLogo.component";

interface IChildren {
  children: React.ReactNode;
}

interface IServerUtils {
  Title: React.FC<IChildren>;
  Subtitle2: React.FC<IChildren>;
  Heading: React.FC<IChildren & { className?: string }>;
  Tags: React.FC<{ items: string[] }>;
}

const ServerUtils: IServerUtils = {
  Title: (props) => (
    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-orbitron font-extrabold leading-tight text-white">
      {props.children}
    </h1>
  ),
  Subtitle2: (props) => (
    <p className="text-lg lg:text-2xl font-bold text-primary_green">
      {props.children}
    </p>
  ),
  Heading: (props) => (
    <h2
      className={`reveal-left text-primary_green text-2xl font-orbitron font-bold uppercase ${
        props.className ?? ""
      }`}
    >
      {props.children}
    </h2>
  ),
  Tags: (props) => (
    <ul className="flex flex-wrap gap-2">
      {props.items.map((item, index) => (
        <li
          key={item}
          style={{ "--i": index } as React.CSSProperties}
          className="pop flex items-center gap-2 rounded-md bg-white/10 px-3 py-1.5 text-[15px] text-slate-100"
        >
          <TechLogo name={item} />
          {item}
        </li>
      ))}
    </ul>
  ),
};

export default ServerUtils;
