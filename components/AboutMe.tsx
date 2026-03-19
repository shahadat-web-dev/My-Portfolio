import React from "react";

export default function AboutMe() {
  return (
    <section id="about" className="py-20">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="heading">About Me</h2>
        <p className="mt-6 lg:text-lg text-base" style={{ color: "#BEC1DD" }}>
          Hi — I’m <strong>Shahadat Hossain</strong>. I build modern, scalable web apps
          with Next.js, React, TypeScript and Node.js. I enjoy turning ideas into
          clean, high‑performance code and shipping features people love.
        </p>
        <p className="mt-4 text-sm" style={{ color: "#BEC1DD" }}>
          I started my programming journey at Programming Hero and focus on
          MERN-stack projects, REST APIs, auth flows and production-ready
          deployments. Outside of work I recharge with hiking, reading and
          creative side projects that keep me curious.
        </p>
        <p className="mt-6 text-purple font-semibold">Let’s build something meaningful </p>
      </div>
    </section>
  );
}
