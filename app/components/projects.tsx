import { ExternalLink } from "lucide-react";

const items = [
  {
    name: "Dash",
    description: "Mini app for exploring videos on Farcaster",
    href: "https://farcaster.xyz/~/channel/dash",
  },
  {
    name: "Morpho Labs",
    description: "Software Engineer at a decentralized open credit network",
    href: "https://morpho.org/",
  },
  {
    name: "cast.game",
    description: "Prediction game for social posts on Farcaster",
    href: "https://farcaster.xyz/~/channel/castgame",
  },
  {
    name: "Ponder",
    description: "Software Engineer at prediction app on Farcaster",
    href: "https://ponder.social",
  },
];

export const MyWork = () => (
  <div className="flex flex-col gap-4">
    <span className="text-foreground-muted">My work</span>
    <div className="flex flex-col gap-2">
      {items.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-0 transition-colors duration-200"
        >
          <span className="sm:w-44 shrink-0 flex items-center gap-1.5 font-medium text-foreground-text group-hover:text-foreground">
            {item.name}
            <ExternalLink size={14} />
          </span>
          <span className="text-foreground-muted group-hover:text-foreground-text">
            {item.description}
          </span>
        </a>
      ))}
    </div>
  </div>
);
