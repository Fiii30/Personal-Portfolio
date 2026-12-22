import "./App.css";
import Navigation from "./components/navbar.jsx";

function App() {
  return (
    <>
      <Navigation />

      <main className="site-content">
        {/* HOME */}
        <section
          id="home"
          className="portfolio-section bg-paper text-ink p-8 md:p-16"
        >
          <p className="mono mute">01 / HOME</p>
          <h1 className="cond title mt-8">
            MUHAMMAD <br />
            WAFI <br />
            AKRIZKY.
          </h1>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="portfolio-section bg-paper text-ink p-8 md:p-16 border-t border-hair"
        >
          <p className="mono mute">02 / ABOUT</p>
          <h2 className="cond title mt-8">ABOUT</h2> 
        </section>

        {/* PROJECT */}
        <section
          id="project"
          className="portfolio-section bg-paper text-ink p-8 md:p-16 border-t border-hair"
        >
          <p className="mono mute">03 / PROJECT</p>
          <h2 className="cond title mt-8 text-right">PROJECT</h2>
        </section>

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
