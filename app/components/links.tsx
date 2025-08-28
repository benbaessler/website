"use client";

import { Link } from "./link";
import { ArrowUpRightIcon } from "@phosphor-icons/react";

export const Links = () => {
  const SocialLink = ({ href, label }: { href: string; label: string }) => (
    <Link href={href} className="group flex items-center gap-1">
      <ArrowUpRightIcon size={20} weight="bold" className="transition-transform duration-200 group-hover:scale-115" />
      {label}
    </Link>
  );

  return (
    <div className="flex flex-col sm:flex-row gap-3  font-sans font-medium text-sm sm:text-base">
      <SocialLink href="https://x.com/basslerben" label="twitter" />
      <SocialLink href="https://farcaster.xyz/benbassler" label="farcaster" />
      <SocialLink href="https://paragraph.com/@benbassler" label="paragraph" />
      <SocialLink href="https://github.com/benbaessler" label="github" />
      <SocialLink href="mailto:hello@benbassler.com" label="email" />
    </div>
  );
};
