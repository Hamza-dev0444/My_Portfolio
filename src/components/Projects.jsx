"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/data/project";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const projectsRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".projects-heading", {
        scrollTrigger: {
          trigger: ".projects-heading",
          start: "top center+=100",
          toggleActions: "play none none reverse",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".project-card", {
        scrollTrigger: {
          trigger: ".project-card",
          start: "top center+=100",
          toggleActions: "play none none reverse",
        },
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      });
    }, projectsRef);

    return () => ctx.revert();
  }, []);

  const handleCardHover = (e) => {
    const card = e.currentTarget;
    gsap.to(card, {
      y: -8,
      duration: 0.3,
      ease: "power2.out",
    });

    gsap.to(card, {
      boxShadow: "0 12px 24px rgba(0, 0, 0, 0.2)",
      borderColor: "rgba(200, 200, 200, 0.3)",
      duration: 0.3,
    });
  };

  const handleCardHoverOut = (e) => {
    const card = e.currentTarget;
    gsap.to(card, {
      y: 0,
      boxShadow: "0 0px 0px rgba(0, 0, 0, 0)",
      borderColor: "rgba(200, 200, 200, 0.1)",
      duration: 0.3,
    });
  };

  return (
    <section id="projects" ref={projectsRef} className="scroll-mt-28 py-24 px-6">
      <div className="divider-line mb-16"></div>
      <div className="max-w-6xl mx-auto">
        <h2 className="projects-heading text-4xl md:text-5xl font-light mb-16 text-white tracking-tight text-center">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={project.id}
              className="project-card p-8 rounded-lg bg-gray-900/40 border border-white/10 hover-scale overflow-hidden transition-all duration-300 cursor-pointer"
              onMouseEnter={handleCardHover}
              onMouseLeave={handleCardHoverOut}
            >
              <div className="mb-6">
                <h3 className="text-2xl font-light text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-base leading-relaxed font-light">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-md bg-gray-800 text-gray-300 text-xs font-light uppercase border border-gray-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                {project.href ? (
                  <a
                    href={project.href}
                    className="flex-1 px-4 py-2 rounded-md bg-white text-black font-light uppercase text-sm text-center transition-all duration-300 hover:bg-gray-200"
                  >
                    View Project
                  </a>
                ) : (
                  <button className="flex-1 px-4 py-2 rounded-md bg-white text-black font-light uppercase text-sm transition-all duration-300 hover:bg-gray-200">
                    View Project
                  </button>
                )}
                <button className="flex-1 px-4 py-2 rounded-md border border-gray-400 text-gray-300 font-light uppercase text-sm transition-all duration-300 hover:bg-gray-900/50">
                  GitHub
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
      <div className="divider-line mt-16"></div>
    </section>
  );
}
