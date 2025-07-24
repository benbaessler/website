import { About } from "./components/about";
import { Links } from "./components/links";
import { ThemeToggle } from "./components/theme";
import { Writings } from "./components/writings";

export default function Home() {
  return (
    <div className="flex justify-center">
      <div className="flex flex-col p-8 sm:p-20 max-w-3xl w-full gap-8">
        <div className="flex gap-4 items-center">
          <h1 className="font-serif text-3xl font-semibold">{`Ben Bassler`}</h1>
          <ThemeToggle />
        </div>
        <About />
        <Writings />
        <Links />
      </div>
    </div>
  );
}
