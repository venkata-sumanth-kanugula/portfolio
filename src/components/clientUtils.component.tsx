"use client";

import Link from "next/link";
import React from "react";

interface IClientUtils {
  HeaderButton: React.FC<{
    children: React.ReactNode;
    isActive: boolean;
    href: string;
  }>;
}

const ClientUtils: IClientUtils = {
  HeaderButton: (props) => {
    if (props.isActive) {
      return (
        <span className="text-primary_green text-lg  font-bold">
          {props.children}
        </span>
      );
    }
    return (
      <Link href={props.href}>
        <span
          onClick={() => alert("triggered")}
          className="text-slate-400 text-lg font-medium"
        >
          {props.children}
        </span>
      </Link>
    );
  },
};

export default ClientUtils;
