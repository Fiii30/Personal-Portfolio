import "./App.css";
import Navigation from "./components/navbar.jsx";
import Hero from "./sections/hero/Hero.jsx";
import About from "./sections/about/About.jsx";
import Project from "./sections/project/Project.jsx";
import Contact from "./sections/contact/Contact.jsx";

function App() {
  return (
    <>
      <Navigation />

      <main className="site-content">
        <Hero />

        <About />

        <Project />
        
        <Contact />
      </main>
    </>
  );
}

export default App;
