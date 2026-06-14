"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const aboutRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-heading", {
        scrollTrigger: {
          trigger: ".about-heading",
          start: "top center+=100",
          end: "top center",
          toggleActions: "play none none reverse",
        },
        x: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".about-text", {
        scrollTrigger: {
          trigger: ".about-text",
          start: "top center+=100",
          end: "top center",
          toggleActions: "play none none reverse",
        },
        x: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".about-card", {
        scrollTrigger: {
          trigger: ".about-card",
          start: "top center+=100",
          end: "top center",
          toggleActions: "play none none reverse",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      });
    }, aboutRef);

    return () => ctx.revert();
  }, []);

  const handleCardHover = (e) => {
    gsap.to(e.currentTarget, {
      y: -8,
      duration: 0.3,
      ease: "power2.out",
    });

    gsap.to(e.currentTarget, {
      boxShadow: "0 12px 24px rgba(217, 119, 6, 0.25)",
      borderColor: "rgba(245, 158, 11, 0.4)",
      duration: 0.3,
    });
  };

  const handleCardHoverOut = (e) => {
    gsap.to(e.currentTarget, {
      y: 0,
      boxShadow: "0 0px 0px rgba(217, 119, 6, 0)",
      borderColor: "rgba(217, 119, 6, 0.1)",
      duration: 0.3,
    });
  };

  return (
    <section
      id="about"
      ref={aboutRef}
      className="scroll-mt-28 py-24 px-6 max-w-6xl mx-auto"
    >
      <div className="divider-line mb-16"></div>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div>
          <h2 className="about-heading text-4xl md:text-5xl font-light mb-8 text-white tracking-tight">
            About Me
          </h2>

          <p className="about-text text-gray-400 text-lg leading-relaxed mb-6 font-light">
            I&apos;m I’m Muhammad Hamza, a Full-Stack Developer and digital creator focused on building immersive, high-performance web experiences. I blend creative design with robust development to craft websites and applications that are visually stunning, technically efficient, and user-centered. With expertise spanning both front-end and back-end development, I enjoy bringing ambitious ideas to life through thoughtful interactions, smooth animations, and scalable architectures. Every project is an opportunity to create something memorable, functional, and impactful in the digital world..
          </p>

          <p className="about-text text-gray-400 text-lg leading-relaxed font-light">
            Specialized in React, Next.js, and modern web technologies. Always learning, always creating.
          </p>
        </div>

        <div className="space-y-4">
          {[
            { title: "Frontend Development", desc: "React, Next.js, Tailwind CSS" },
            { title: "UI/UX Design", desc: "Responsive & Accessible" },
            { title: "Performance", desc: "Optimization, Web Vitals" },
            { title: "Best Practices", desc: "Clean Code, Testing" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="about-card p-6 card-glass rounded-lg border border-white/10 hover-scale"
              onMouseEnter={handleCardHover}
              onMouseLeave={handleCardHoverOut}
            >
              <h3 className="text-lg font-light text-white mb-2">
                {item.title}
              </h3>
              <p className="text-gray-500 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="divider-line mt-16"></div>
    </section>
  );
}
