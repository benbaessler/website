import { Link } from "./components/link";
import { Projects } from "./components/projects";

export default function Home() {
  return (
    <div className="flex justify-center min-h-screen">
      <div className="flex flex-col p-8 sm:p-16 lg:p-24 max-w-3xl w-full gap-8 text-pretty">
        <h1 className="animate-entrance text-xl font-medium text-foreground" data-delay="1">
          Ben Bassler
        </h1>

        <div className="flex flex-col gap-5 text-base leading-relaxed">
          <p className="animate-entrance" data-delay="2">
            I enjoy creating beautiful web experiences with intention.
            Exploring my interests by trying and learning. Deeply
            passionate about design and great user experience.
          </p>

          <p className="animate-entrance" data-delay="2">
            In the past, I built software at{" "}
            <Link href="https://morpho.org" className="underline font-regular">Morpho Labs</Link> and{" "}
            <Link href="https://ponder.social" className="underline font-regular">Ponder</Link>.
          </p>

          <p className="animate-entrance font-serif italic" data-delay="2">
            My goal is to create something that changes at least 1 billion
            lives for the better.
          </p>
        </div>

        <div className="animate-entrance" data-delay="3">
          <Projects />
        </div>

        <p className="animate-entrance text-base" data-delay="4">
          You can contact me at{" "}
          <Link href="https://x.com/benbassler">@benbassler</Link> or{" "}
          <Link href="mailto:hi@benbassler.com">hi@benbassler.com</Link>.
        </p>
      </div>
    </div>
  );
}
