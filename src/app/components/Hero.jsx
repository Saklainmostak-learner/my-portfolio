export default function Hero() {
  return (
    <section id="home" className="hero min-h-screen px-6 bg-base-100">
      <div className="hero-content text-center">
        <div className="max-w-5xl">
          <div className="badge badge-info badge-outline mb-6">
            Bug to Build
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
            From bugs to builds,
            <br />I turn confusion into working web experiences.
          </h1>

          <p className="mt-6 text-base md:text-xl text-base-content/70 max-w-3xl mx-auto leading-relaxed">
            I’m Saklain Mostak, a frontend developer learning React, Next.js,
            Tailwind CSS, and real-world problem solving by building practical
            web projects.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <a href="#projects" className="btn btn-info rounded-full px-8">
              See My Work
            </a>

            <a
              href="#bug-museum"
              className="btn btn-outline btn-info rounded-full px-8"
            >
              Enter Bug Museum
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
