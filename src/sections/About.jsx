import SectionShell from "../components/SectionShell";
import useInView from "../hooks/useInView";

export default function About() {
  const [ref, inView] = useInView();

  return (
    <SectionShell id="about" title="About Me" subtitle="A quick story about what I do and how I work.">
      <div
        ref={ref}
        className={[
          "panel p-8 rounded-2xl transition-all duration-700",
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        ].join(" ")}
      >
        <p className="text-muted leading-relaxed">
          I specialize in building responsive web apps with React, focusing on clean architecture,
          accessibility, and performance (lazy loading, code splitting, and smooth UI).
        </p>
      </div>
    </SectionShell>
  );
}
