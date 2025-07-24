import { Link } from "./link";

const data = [
  {
    date: "June 24, 2025",
    title: "How decentralized social will actually win",
    href: "https://paragraph.com/@benbassler/how-decentralized-social-actually-wins",
  },
];

export const Writings = () => (
  <div className="flex flex-col gap-6">
    <h1 className="font-serif text-2xl font-semibold">{`Writings`}</h1>
    <div className="flex flex-col gap-4 font-sans text-sm sm:text-base text-wrap">
      {data.map((item, index) => (
        <Link href={item.href} key={index}>
          <div className="flex flex-col gap-2 sm:gap-8 sm:flex-row hover:opacity-70 transition-opacity duration-200">
            <span>{item.date}</span>
            <span className="font-medium">{item.title}</span>
          </div>
        </Link>
      ))}
    </div>
  </div>
);
