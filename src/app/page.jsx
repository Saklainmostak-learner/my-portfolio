import Hero from "./components/Hero";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />

      <section id="about" className="min-h-screen px-6 py-24 bg-base-200">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold">About My Journey</h2>
          <p className="mt-4 text-base-content/70">
            About section will be built here.
          </p>
        </div>
      </section>

      <section id="skills" className="min-h-screen px-6 py-24 bg-base-100">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold">Skills Roadmap</h2>
          <p className="mt-4 text-base-content/70">
            Skills section will be built here.
          </p>
        </div>
      </section>

      <section id="projects" className="min-h-screen px-6 py-24 bg-base-200">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold">Projects</h2>
          <p className="mt-4 text-base-content/70">
            Project section will be built here.
          </p>
        </div>
      </section>

      <section id="bug-museum" className="min-h-screen px-6 py-24 bg-base-100">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold">Bug Museum</h2>
          <p className="mt-4 text-base-content/70">
            Bug Museum section will be built here.
          </p>
        </div>
      </section>

      <section id="contact" className="min-h-screen px-6 py-24 bg-base-200">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold">Contact</h2>
          <p className="mt-4 text-base-content/70">
            Contact section will be built here.
          </p>
        </div>
      </section>
    </main>
  );
}
