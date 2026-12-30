import {
  ArrowTrendingUpIcon,
  ChartBarIcon,
  ClockIcon,
  CpuChipIcon,
  ScissorsIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import React from "react";
import type { IProjectVisual } from "@/data/portfolio";
import TechLogo from "./techLogo.component";

const icons = {
  split: ScissorsIcon,
  lazy: ClockIcon,
  memo: CpuChipIcon,
  users: UsersIcon,
  chart: ChartBarIcon,
  growth: ArrowTrendingUpIcon,
};

const Steps: React.FC<Extract<IProjectVisual, { kind: "steps" }>> = ({
  steps,
}) => (
  <ol className="relative flex flex-col gap-7">
    <li
      aria-hidden
      className="grow-line absolute left-6 top-6 bottom-6 w-0.5 -translate-x-1/2 bg-primary_green/40"
    >
      <span className="travel absolute -left-[3px] h-2 w-2 rounded-full bg-primary_green" />
    </li>
    {steps.map((step) => {
      const Icon = step.icon && icons[step.icon];
      return (
        <li key={step.title} className="relative flex items-center gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-primary_green/40 bg-body_background">
            {step.logo && <TechLogo name={step.logo} size={26} />}
            {Icon && <Icon className="h-6 w-6 text-primary_green" />}
          </span>
          <span>
            <span className="block font-bold text-white">{step.title}</span>
            <span className="block text-slate-300">{step.detail}</span>
          </span>
        </li>
      );
    })}
  </ol>
);

const Bars: React.FC<Extract<IProjectVisual, { kind: "bars" }>> = ({
  caption,
  bars,
}) => (
  <div className="flex flex-col gap-6">
    <p className="font-bold text-white">{caption}</p>
    {bars.map((bar) => (
      <div key={bar.logo}>
        <p className="mb-2 flex items-center gap-2.5 text-slate-200">
          <TechLogo name={bar.logo} size={24} />
          {bar.label}
        </p>
        <div className="h-4 rounded-full bg-white/5">
          <div
            className={`grow-bar h-full rounded-full ${
              bar.highlight ? "bg-primary_green" : "bg-slate-500"
            }`}
            style={{ width: `${bar.percent}%` }}
          />
        </div>
      </div>
    ))}
  </div>
);

const ProjectVisual: React.FC<{ visual: IProjectVisual }> = ({ visual }) =>
  visual.kind === "steps" ? <Steps {...visual} /> : <Bars {...visual} />;

export default ProjectVisual;
