import { EnvelopeIcon, MapPinIcon } from "@heroicons/react/24/solid";
import React from "react";
import { coreStack, profile, stats } from "@/data/portfolio";
import ServerUtils from "./serverUtils.component";
import TechLogo from "./techLogo.component";

const secondaryButton =
  "flex items-center gap-2.5 rounded-md border border-slate-500 px-5 py-2.5 font-bold text-white hover:border-primary_green hover:text-primary_green";

const SubHeader = () => {
  return (
    <section className="pt-6 lg:pt-12">
      <div className="hero-exit grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <div className="rise flex flex-col gap-4">
          <ServerUtils.Title>{profile.name}</ServerUtils.Title>
          <ServerUtils.Subtitle2>{profile.role}</ServerUtils.Subtitle2>
          <p className="text-slate-300 text-lg max-w-xl">{profile.intro}</p>
          <p className="flex items-center gap-2 text-slate-300">
            <MapPinIcon className="h-5 w-5 text-primary_green" />
            {profile.location}
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="flex items-center gap-2.5 rounded-md border border-primary_green bg-primary_green px-5 py-2.5 font-bold text-primary_black hover:brightness-110"
            >
              <EnvelopeIcon className="h-5 w-5" />
              Contact me
            </a>
            <a href={profile.linkedin} className={secondaryButton}>
              <TechLogo name="LinkedIn" />
              LinkedIn
            </a>
            <a href={profile.github} className={secondaryButton}>
              <TechLogo name="GitHub" />
              GitHub
            </a>
          </div>
        </div>
        <dl className="rounded-xl bg-panel px-4 sm:px-6 divide-y divide-white/10">
          {coreStack.map((row, rowIndex) => (
            <div
              key={row.layer}
              className="rise py-4 sm:flex sm:items-center"
              style={{ "--i": rowIndex + 1 } as React.CSSProperties}
            >
              <dt className="mb-3 sm:mb-0 sm:w-24 shrink-0 font-bold text-white">
                {row.layer}
              </dt>
              <dd className="grid grid-cols-4 gap-2 grow">
                {row.items.map((item, index) => (
                  <span
                    key={item}
                    className="flex flex-col items-center gap-2 text-center text-xs sm:text-[13px] leading-tight text-slate-300"
                  >
                    <span
                      className="float"
                      style={
                        { "--i": rowIndex + index * 1.5 } as React.CSSProperties
                      }
                    >
                      <TechLogo name={item} size={34} />
                    </span>
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <dl className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="reveal flex flex-col-reverse justify-end"
          >
            <dt className="mt-1 text-slate-300">{stat.label}</dt>
            <dd className="font-orbitron text-3xl lg:text-4xl font-bold text-primary_green">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default SubHeader;
