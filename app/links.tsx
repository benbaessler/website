"use client";

import { Link } from "./link";
import { ArrowUpRightIcon } from "@phosphor-icons/react";

export const Links = () => {
  return (
    <div className="flex flex-col sm:flex-row gap-3  font-sans font-medium text-sm sm:text-base">
      <Link
        href="https://farcaster.xyz/benbassler"
        className="flex items-center gap-1"
      >
        <ArrowUpRightIcon size={20} weight="bold"/>
        farcaster
      </Link>
      <Link
        href="https://paragraph.com/@benbassler"
        className="flex items-center gap-1"
      >
        <ArrowUpRightIcon size={20} weight="bold"/>
        paragraph
      </Link>
      <Link
        href="https://github.com/benbaessler"
        className="flex items-center gap-1"
      >
        <ArrowUpRightIcon size={20} weight="bold"/>
        github
      </Link>
      <Link
        href="mailto:hello@benbassler.com"
        className="flex items-center gap-1"
      >
        <ArrowUpRightIcon size={20} weight="bold"/>
        email
      </Link>
    </div>
  );
};
