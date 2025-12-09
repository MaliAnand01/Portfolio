import SectionShell from "../components/SectionShell";
import useInView from "../hooks/useInView";

const skills = [
  { group: "Frontend", items: ["React", "JS/TS", "HTML", "CSS", "Tailwind"] },
  { group: "Tools", items: ["Git", "Vite", "VS Code"] },
  { group: "Practices", items: ["Responsive UI", "Accessibility", "Performance"] },
];

export default function Skills() {
  const [ref, inView] = useInView();

  return (
    <SectionShell id="skills" title="Skills" subtitle="What I work with day-to-day.">
      <div
        ref={ref}
        className={[
          "grid md:grid-cols-3 gap-6",
          "transition-all duration-700",
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        ].join(" ")}
      >
        {skills.map((s) => (
          <div key={s.group} className="panel p-6 rounded-2xl">
            <h3 className="font-semibold text-lg">{s.group}</h3>
            <ul className="mt-3 text-muted space-y-1">
              {s.items.map((it) => <li key={it}>• {it}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
