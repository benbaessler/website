import { Link } from "./components/link";
import { MyWork } from "./components/projects";

export default function Home() {
  return (
    <div className="flex justify-center min-h-screen">
      <div className="flex flex-col p-8 sm:p-16 lg:p-24 max-w-3xl w-full gap-8 text-pretty">
        <h1
          className="animate-entrance text-xl font-medium text-foreground"
          data-delay="1"
        >
          Ben Bassler
        </h1>

        <div className="flex flex-col gap-5 text-base leading-relaxed">
          <p className="animate-entrance" data-delay="2">
            I&apos;m a software engineer from Germany. Currently building niche iOS
            apps. Deeply passionate about design and great user experience.
          </p>
        </div>

        <div className="animate-entrance" data-delay="3">
          <MyWork />
        </div>

        <p className="animate-entrance text-base" data-delay="4">
          You can contact me at{" "}
          <Link href="mailto:hi@benbassler.com">hi@benbassler.com</Link>.
        </p>
      </div>
    </div>
  );
}
