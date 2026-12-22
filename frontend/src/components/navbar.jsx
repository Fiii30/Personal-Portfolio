import { useEffect, useState } from "react";
import { SunMoon } from "lucide-react";

const navigationItems = [
  {
    id: "home",
    label: "Beranda",
  },
  {
    id: "about",
    label: "About",
  },
  {
    id: "project",
    label: "Project",
  },
  {
    id: "contact",
    label: "Contact",
  },
];

function Navigation() {
  const [theme, setTheme] = useState(() => {
    try {
      const currentTheme = document.documentElement.getAttribute("data-theme");

      if (currentTheme) {
        return currentTheme;
      }

      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    } catch {
      return "light";
    }
  });
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", nextTheme);
    setTheme(nextTheme);

    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      // Tema tetap berubah meskipun storage gagal
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const documentHeight = document.documentElement.scrollHeight;
      const windowHeight = window.innerHeight;
      const maxScroll = documentHeight - windowHeight;

      const progress = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;

      setScrollProgress(progress);

      const sections = navigationItems
        .map((item) => document.getElementById(item.id))
        .filter(Boolean);

      const currentPosition = scrollTop + windowHeight * 0.35;

      let currentSection = "home";

      sections.forEach((section) => {
        if (section.offsetTop <= currentPosition) {
          currentSection = section.id;
        }
      });

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <nav className="navigation">
      {/* Scroll Progress */}
      <div
        className="navigation-progress"
        style={{ height: `${scrollProgress}%` }}
      />

      {/* Logo */}
      <a
        href="#home"
        className="navigation-logo"
        aria-label="Kembali ke Beranda"
      >
        W
      </a>

      {/* Menu Navigasi */}
      <div className="navigation-menu">
        {navigationItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`navigation-link ${
              activeSection === item.id ? "active" : ""
            }`}
            aria-current={activeSection === item.id ? "location" : undefined}
          >
            <span className="navigation-indicator" />
            <span>{item.label}</span>
          </a>
        ))}
      </div>

      <button
        type="button"
        className="navigation-theme"
        onClick={toggleTheme}
        aria-label={
          theme === "light" ? "Aktifkan dark mode" : "Aktifkan light mode"
        }
        title="Ganti tema"
      >
        <SunMoon size={20} strokeWidth={1.5} />
      </button>
    </nav>
  );
}

export default Navigation;
