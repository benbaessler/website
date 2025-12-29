import { Link } from "./components/link";
import { Projects } from "./components/projects";

export default function Home() {
  return (
    <div className="flex justify-center min-h-screen">
      <div className="flex flex-col p-8 sm:p-16 lg:p-24 max-w-3xl w-full gap-6">
        <h1 className="text-xl font-medium text-foreground">Ben Bassler</h1>

        <div className="flex flex-col gap-4 text-base leading-relaxed text-pretty">
          <p>
            I enjoy creating beautiful web experiences with intention.
            Exploring my interests by trying and learning. Deeply
            passionate about design and great user experience.
          </p>

          <p>
            In the past, I built software at{" "}
            <Link href="https://morpho.org">Morpho Labs</Link> and{" "}
            <Link href="https://ponder.so">Ponder</Link>.
          </p>

          <p className="font-serif italic">
            My goal is to create something that changes at least 1 billion
            lives for the better.
          </p>
        </div>

        <Projects />

        <p className="text-base">
          You can contact me at{" "}
          <Link href="https://x.com/benbassler">@benbassler</Link> or{" "}
          <Link href="mailto:hi@benbassler.com">hi@benbassler.com</Link>.
        </p>
      </div>
    </div>
  );
}
