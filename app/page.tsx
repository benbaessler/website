import { Links } from "./links";
import { Link } from "./link";

export default function Home() {
  return (
    <div className="flex justify-center">
      <div className="flex flex-col p-8 sm:p-20 max-w-3xl w-full gap-8">
        <h1 className="font-serif text-3xl font-bold">{`Ben Bassler`}</h1>
        <div className="flex flex-col gap-4 font-sans text-sm sm:text-base text-wrap">
          <span>
            {`I'm a 21-year-old software engineer interested in
            decentralization, design, and psychology. My goal is to create
            something that changes at least 1 billion lives for the better.`}
          </span>
          <span>
            {`Taught myself how to code in 2020 and have been building ever
            since. I previously worked as a full-stack developer at `}
            <Link
              href="https://morpho.org"
              className="text-blue-700 transition-colors duration-200 hover:text-blue-500"
            >
              Morpho Labs
            </Link>
            {` and `}
            <Link
              href="https://ponder.social"
              className="text-blue-700 transition-colors duration-200 hover:text-blue-500"
            >
              Ponder
            </Link>
            {`. Now, I'm spending my time building my own projects, mainly on
            Farcaster. My most recent project is `}
            <Link
              href="https://farcaster.xyz/~/channel/dash"
              className="text-blue-700 transition-colors duration-200 hover:text-blue-500"
            >
              Dash
            </Link>
            .
          </span>
          <span>Based in Munich, Germany.</span>
        </div>
        <Links />
      </div>
    </div>
  );
}
