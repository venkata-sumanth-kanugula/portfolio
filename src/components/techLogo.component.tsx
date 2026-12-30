import Image from "next/image";
import React from "react";
import { logos } from "@/data/logos";

// Decorative: always shown next to the technology's name.
const TechLogo: React.FC<{ name: string; size?: number }> = ({
  name,
  size = 20,
}) => {
  const file = logos[name];
  if (!file) return null;
  return (
    <Image
      src={`/logos/${file}.svg`}
      width={size}
      height={size}
      alt=""
      unoptimized
      className="shrink-0 object-contain"
      style={{ width: size, height: size }}
    />
  );
};

export default TechLogo;
