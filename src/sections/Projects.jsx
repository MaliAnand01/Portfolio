import SectionShell from "../components/SectionShell";
import useInView from "../hooks/useInView";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Portfolio Website",
    description:
      "A fast, responsive portfolio with theme switching and smooth animations.",
    tags: ["React", "Tailwind", "UX"],
    url: "https://anandmali.vercel.app/",
  },
  {
    title: "E-commerce Website",
    description:
      "An online store with product listings, shopping cart, and checkout functionality.",
    tags: ["React", "Context", "Reducer"],
    url: "https://itsshopease.netlify.app/",
  },
];

export default function Projects() {
  const [ref, inView] = useInView();

  return (
    <SectionShell
      id="projects"
      title="Projects"
      subtitle="Selected work (replace links with your real projects)."
    >
      <div
        ref={ref}
        className={[
          "grid md:grid-cols-2 gap-6",
          "transition-all duration-700",
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
        ].join(" ")}
      >
        {projects.map((p) => (
          <div key={p.title} className="panel p-6 rounded-2xl">
            <h3 className="text-xl font-bold">{p.title}</h3>
            <p className="text-muted mt-2">{p.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span key={t} className="text-xs px-2 py-1 panel rounded">
                  {t}
                </span>
              ))}
            </div>
            <a
              className="inline-flex items-center gap-2 mt-4 text-accent hover:underline"
              href={p.url}
              target="_blank"
              rel="noreferrer"
            >
              View <ExternalLink size={16} />
            </a>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
