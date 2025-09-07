import React from "react";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center text-center bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white px-6"
    >
      <h2 className="text-4xl md:text-6xl font-extrabold mb-4">
        Hi, I'm <span className="text-yellow-300">Anuj Sharma</span>
      </h2>
      <p className="text-lg md:text-2xl max-w-2xl mb-6">
        A passionate <span className="text-purple-400">Full Stack Developer</span> 
        who loves building modern, responsive and premium websites.
      </p>
      <div className="flex gap-4">
        <a
          href="#contact"
          className="px-6 py-3 bg-yellow-400 text-black rounded-xl font-semibold hover:bg-yellow-300 transition"
        >
          Contact Me
        </a>
        <a
          href="#about"
          className="px-6 py-3 border border-yellow-400 text-yellow-400 rounded-xl hover:bg-yellow-400 hover:text-black transition"
        >
          Know More
        </a>
      </div>
    </section>
  );
};

export default Hero;
