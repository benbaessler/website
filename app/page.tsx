export default function Home() {
  return (
    <div className="flex justify-center">
      <div className="flex flex-col p-8 sm:p-20 max-w-3xl w-full gap-6">
        <h1 className="font-serif text-3xl font-bold">{`Ben Bassler`}</h1>
        <div className="flex flex-col gap-3 font-sans text-md">
          <span>
            I'm a 21-year-old software engineer interested in decentralization,
            design, and psychology. My goal is to create something that changes
            at least 1 billion lives for the better.
          </span>
          <span>
            Taught myself how to code in 2020 and have been building apps ever
            since. I previously worked as a full-stack developer at Morpho Labs
            and Ponder. Today, I'm spending my time building mini apps on
            Farcaster. My most recent project is Dash.
          </span>
          <span>Based in Munich, Germany.</span>
        </div>
      </div>
    </div>
  );
}
