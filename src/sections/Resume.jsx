import SectionShell from "../components/SectionShell";
import { Download } from "lucide-react";

export default function Resume() {
  return (
    <SectionShell id="resume" title="Resume" subtitle="Download my resume (PDF) for details.">
      <div className="panel p-8 rounded-2xl flex flex-col gap-4">
        <p className="text-muted">
          You can download my updated resume as a PDF.
        </p>

        <a
          href="/resume.pdf"
          download
          className="inline-flex w-fit items-center gap-2 px-4 py-2 rounded-lg panel hover:ring-accent"
        >
          <Download size={18} /> Download Resume
        </a>
      </div>
    </SectionShell>
  );
}
