import { ExternalLink } from "lucide-react";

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
        <a
          key={project.name}
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-0 transition-colors duration-200"
        >
          <span className="sm:w-44 shrink-0 flex items-center gap-1.5 font-medium text-foreground-text group-hover:text-foreground">
            {project.name}
            <ExternalLink size={14} />
          </span>
          <span className="text-foreground-muted group-hover:text-foreground-text">
            {project.description}
          </span>
        </a>
      ))}
    </div>
  </div>
);

