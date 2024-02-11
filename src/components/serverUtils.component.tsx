import Link from "next/link";
import React from "react";

interface IServerUtils {
  Title: React.FC<{
    children: React.ReactNode;
  }>;
  Subtitle1: React.FC<{
    children: React.ReactNode;
  }>;
  Subtitle2: React.FC<{
    children: React.ReactNode;
  }>;
  ViewProjectButton: React.FC<{
    href: string;
  }>;
  Heading: React.FC<{
    children: React.ReactNode;
    className?: string;
  }>;
}

const ServerUtils: IServerUtils = {
  Title: (props) => {
    return (
      <>
        <div className="text-xl lg:text-3xl uppercase tracking-wider font-orbitron font-extrabold text-primary_black ">
          {props.children}
        </div>
      </>
    );
  },
  Subtitle1: (props) => {
    return (
      <>
        <div className="text-2xl tracking-wider font-extrabold text-primary_black ">
          {props.children}
        </div>
      </>
    );
  },
  Subtitle2: (props) => {
    return (
      <>
        <div className="text-lg lg:text-2xl font-bold text-primary_green ">
          {props.children}
        </div>
      </>
    );
  },
  ViewProjectButton: (props) => {
    return (
      <Link href={props.href}>
        <button className="w-full bg-primary_green rounded p-2 text-white font-medium">
          {"View project"}
        </button>
      </Link>
    );
  },
  Heading: (props) => {
    return (
      <h1
        className={`text-primary_green text-2xl font-orbitron font-bold uppercase ${props.className}`}
      >
        {props.children}
      </h1>
    );
  },
};

export default ServerUtils;
