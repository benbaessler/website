import { Link } from "./link";

const projects = [
  {
    name: "Epfiles",
    description: "RAG-powered search tool for the Epstein files",
    href: "https://github.com/benbaessler/epfiles",
  },
  {
    name: "Dash",
    description: "Mini app for exploring videos on Farcaster",
    href: "https://farcaster.xyz/~/channel/dash",
  },
  {
    name: "Mirror Studio",
    description: "Clothing model image generator",
    href: "https://github.com/benbaessler/mirrorstudio",
  },
];

export const Projects = () => (
  <div className="flex flex-col gap-4">
    <span className="text-foreground-muted">Projects</span>
    <div className="flex flex-col gap-2">
      {projects.map((project) => (
        <div
          key={project.name}
          className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-0"
        >
          <Link href={project.href} className="sm:w-40 shrink-0">
            {project.name}
          </Link>
          <span className="text-foreground-muted">{project.description}</span>
        </div>
      ))}
    </div>
  </div>
);

