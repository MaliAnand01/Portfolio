import SectionShell from "../components/SectionShell";
import useInView from "../hooks/useInView";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const [ref, inView] = useInView();

  return (
    <SectionShell id="home" title="Hi, I’m Anand" subtitle="Frontend developer • React • UI/UX • Clean code">
      <div
        ref={ref}
        className={[
          "panel p-8 rounded-2xl flex flex-col md:flex-row gap-8 items-center",
          "transition-all duration-700",
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        ].join(" ")}
      >
        <img
          loading="lazy"
          src="/profile.jpg"
          alt="Your portrait"
          className="w-28 h-28 rounded-full border border-slate-700 object-cover"
        />

        <div className="flex-1">
          <p className="text-lg text-muted">
            I build fast, accessible, and delightful web experiences with React.
          </p>
          <div className="mt-5 flex gap-3 flex-wrap">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg panel hover:ring-accent"
            >
              View projects <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg panel hover:ring-accent"
            >
              Contact me <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
