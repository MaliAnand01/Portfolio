import SectionShell from "../components/SectionShell";
import { Mail, Github, Linkedin } from "lucide-react";

export default function Contact() {
  return (
    <SectionShell id="contact" title="Contact" subtitle="Let’s build something together.">
      <div className="panel p-8 rounded-2xl grid gap-4 md:grid-cols-3">
        <a className="flex items-center gap-2 panel p-4 rounded-lg hover:ring-accent" href="mailto:anandsundesha@gmail.com">
          <Mail size={18} /> Email
        </a>
        <a className="flex items-center gap-2 panel p-4 rounded-lg hover:ring-accent" href="https://github.com/MaliAnand01" target="_blank" rel="noreferrer">
          <Github size={18} /> GitHub
        </a>
        <a className="flex items-center gap-2 panel p-4 rounded-lg hover:ring-accent" href="https://www.linkedin.com/in/anand-mali/" target="_blank" rel="noreferrer">
          <Linkedin size={18} /> LinkedIn
        </a>
      </div>
    </SectionShell>
  );
}
