import { Link } from "./link";

const linkClass =
  "text-blue-700 hover:text-blue-500 transition-colors duration-200 dark:text-blue-500 dark:hover:text-blue-700";

export const About = () => (
  <div className="flex flex-col gap-4 font-sans text-sm sm:text-base text-wrap">
    <span>
      {`I'm a 21-year-old software engineer interested in
  decentralization, design, and psychology. My goal is to create
  something that changes at least 1 billion lives for the better.`}
    </span>
    <span>
      {`Taught myself how to code in 2020 and have been building ever
  since. I previously worked as a full-stack developer at `}
      <Link href="https://morpho.org" className={linkClass}>
        Morpho Labs
      </Link>
      {` and `}
      <Link href="https://ponder.social" className={linkClass}>
        Ponder
      </Link>
      {`. Now, I'm spending my time building my own projects, mainly on
  Farcaster. My most recent project is `}
      <Link href="https://farcaster.xyz/~/channel/dash" className={linkClass}>
        Dash
      </Link>
      .
    </span>
    <span>Based in Munich, Germany.</span>
  </div>
);
