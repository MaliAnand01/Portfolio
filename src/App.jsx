import React, { Suspense } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";


const Hero = React.lazy(() => import("./sections/Hero"));
const About = React.lazy(() => import("./sections/About"));
const Projects = React.lazy(() => import("./sections/Projects"));
const Skills = React.lazy(() => import("./sections/Skills"));
const Resume = React.lazy(() => import("./sections/Resume"));
const Contact = React.lazy(() => import("./sections/Contact"));

export default function App() {
  return (
    <ThemeProvider>
      <div className="bg-app min-h-screen">
        <Navbar />

        <Suspense fallback={<div className="p-10 text-center text-muted">Loading…</div>}>
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Resume />
          <Contact />
        </Suspense>
      </div>
    </ThemeProvider>
  );
}
