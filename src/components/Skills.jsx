"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: "React", level: 95 },
  { name: "Next.js", level: 90 },
  { name: "JavaScript", level: 93 },
  { name: "Tailwind CSS", level: 95 },
  { name: "HTML/CSS", level: 98 },
  { name: "Git", level: 88 },
  { name: "Responsive Design", level: 95 },
  { name: "GSAP", level: 85 },
  { name: "UI/UX", level: 87 },
];

export default function Skills() {
  const skillsRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".skills-heading", {
        scrollTrigger: {
          trigger: ".skills-heading",
          start: "top center+=100",
          toggleActions: "play none none reverse",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".skill-card", {
        scrollTrigger: {
          trigger: ".skill-card",
          start: "top center+=100",
          toggleActions: "play none none reverse",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      });

      gsap.from(".skill-bar", {
        scrollTrigger: {
          trigger: ".skill-bar",
          start: "top center+=100",
          toggleActions: "play none none reverse",
        },
        width: 0,
        duration: 1.5,
        stagger: 0.1,
        ease: "power2.out",
      });
    }, skillsRef);

    return () => ctx.revert();
  }, []);

  const handleCardHover = (e) => {
    const card = e.currentTarget;
    
    gsap.to(card, {
      y: -6,
      duration: 0.3,
      ease: "power2.out",
    });

    gsap.to(card, {
      boxShadow: "0 8px 16px rgba(0, 0, 0, 0.2)",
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
    <section id="skills" ref={skillsRef} className="scroll-mt-28 py-24 px-6 max-w-6xl mx-auto">
      <div className="divider-line mb-16"></div>

      <h2 className="skills-heading text-4xl md:text-5xl font-light mb-16 text-white tracking-tight text-center">
        Skills & Tech Stack
      </h2>

      <div className="grid md:grid-cols-2 gap-12">
      
        <div>
          <h3 className="text-lg font-light mb-8 text-white uppercase tracking-wider">
            Proficiency
          </h3>
          <div className="space-y-6">
            {skills.slice(0, 5).map((skill) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 font-light uppercase text-sm tracking-wider">
                    {skill.name}
                  </span>
                  <span className="text-gray-500 font-light text-sm">{skill.level}%</span>
                </div>
                <div className="h-1 bg-gray-800 rounded-full overflow-hidden border border-gray-700">
                  <div
                    className="skill-bar h-full bg-gray-400 rounded-full"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        
        <div>
          <h3 className="text-lg font-light mb-8 text-white uppercase tracking-wider">
            Tools
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {skills.slice(5).map((skill, idx) => (
              <div
                key={skill.name}
                className="skill-card p-6 rounded-lg bg-gray-900/40 border border-white/10 hover-scale flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300"
                onMouseEnter={handleCardHover}
                onMouseLeave={handleCardHoverOut}
              >
                <p className="text-gray-300 font-light text-sm uppercase tracking-wider">
                  {skill.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="divider-line mt-16"></div>
    </section>
  );
}