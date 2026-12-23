import "./App.css";
import Navigation from "./components/navbar.jsx";
import Hero from "./sections/hero/Hero.jsx";
import About from "./sections/about/About.jsx";
import Project from "./sections/project/Project.jsx";

function App() {
  return (
    <>
      <Navigation />

      <main className="site-content">
        <Hero />

        <About />

        <Project />

        {/* CONTACT */}
        <section
          id="contact"
          className="portfolio-section band-accent p-8 md:p-16 border-t border-ink"
        >
          <p className="mono">04 / CONTACT</p>
          <h2 className="cond title mt-8">CONTACT</h2>
        </section>
      </main>
    </>
  );
}

export default App;
