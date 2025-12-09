import { Link } from "react-scroll"; 
import { useTheme } from "../context/ThemeContext";
import ThemeToggle from "./ThemeToggle";
import logo1 from "../assets/logo1.png";
import logo2 from "../assets/logo2.png";

export default function Navbar() {
  const { theme } = useTheme();

  const items = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "resume", label: "Resume" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-40 panel backdrop-blur">
      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between gap-4">
        <div className="w-40 h-10">
          <img src={theme === "dark" ? logo2 : logo1} alt="" className="object-cover h-full w-full" />
        </div>

        <nav className="hidden md:flex gap-6 text-sm">
          {items.map((it) => (
            <Link
              key={it.id}
              to={it.id}
              smooth
              duration={420}
              className="cursor-pointer hover:text-accent"
            >
              {it.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <span className="text-[12px] text-muted hidden sm:inline">
            {theme === "dark" ? "Dark" : "Light"} mode
          </span>
        </div>
      </div>
    </header>
  );
}
