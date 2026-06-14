"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const contactRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-heading", {
        scrollTrigger: {
          trigger: ".contact-heading",
          start: "top center+=100",
          toggleActions: "play none none reverse",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".contact-text", {
        scrollTrigger: {
          trigger: ".contact-text",
          start: "top center+=100",
          toggleActions: "play none none reverse",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
      });

      gsap.from(".contact-button", {
        scrollTrigger: {
          trigger: ".contact-button",
          start: "top center+=100",
          toggleActions: "play none none reverse",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        delay: 0.4,
        ease: "power3.out",
      });

      gsap.from(".social-icon", {
        scrollTrigger: {
          trigger: ".social-icon",
          start: "top center+=100",
          toggleActions: "play none none reverse",
        },
        scale: 0,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        delay: 0.6,
        ease: "back.out",
      });
    }, contactRef);

    return () => ctx.revert();
  }, []);

  const handleButtonHover = (e) => {
    gsap.to(e.currentTarget, {
      scale: 1.05,
      duration: 0.3,
      ease: "power2.out",
    });

    gsap.to(e.currentTarget, {
      boxShadow: "0 8px 16px rgba(0, 0, 0, 0.2)",
      duration: 0.3,
    });
  };

  const handleButtonHoverOut = (e) => {
    gsap.to(e.currentTarget, {
      scale: 1,
      boxShadow: "0 0px 0px rgba(0, 0, 0, 0)",
      duration: 0.3,
    });
  };

  const handleSocialHover = (e) => {
    gsap.to(e.currentTarget, {
      y: -8,
      scale: 1.1,
      duration: 0.3,
      ease: "power2.out",
    });

    gsap.to(e.currentTarget, {
      boxShadow: "0 8px 16px rgba(0, 0, 0, 0.2)",
      duration: 0.3,
    });
  };

  const handleSocialHoverOut = (e) => {
    gsap.to(e.currentTarget, {
      y: 0,
      scale: 1,
      boxShadow: "0 0px 0px rgba(0, 0, 0, 0)",
      duration: 0.3,
    });
  };

  return (
    <section
      id="contact"
      ref={contactRef}
      className="scroll-mt-28 py-24 px-6 max-w-4xl mx-auto overflow-hidden"
    >
      <div className="divider-line mb-16"></div>

      <div className="text-center">
        <h2 className="contact-heading text-4xl md:text-5xl font-light mb-8 text-white tracking-tight">
          Let&apos;s Collaborate
        </h2>

        <p className="contact-text text-gray-400 text-lg leading-relaxed mb-12 font-light">
          I&apos;m always interested in new opportunities and exciting projects. Feel free to reach out and let&apos;s build something amazing together.
        </p>

        <div className="contact-text flex flex-col sm:flex-row items-center justify-center gap-3 mb-10 text-sm text-gray-400 font-light">
          <a
            href="mailto:hamzatig05@gmail.com"
            className="hover:text-white transition-colors duration-300"
          >
            <span className="mr-2" aria-hidden="true">&#128231;</span>
            hamzatig05@gmail.com
          </a>

          <span className="hidden sm:inline text-gray-700">|</span>

          <a
            href="https://github.com/Hamza-dev0444"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors duration-300"
          >
            <span className="mr-2" aria-hidden="true">&#128025;</span>
            github.com/Hamza-dev0444
          </a>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
          <a
            href="mailto:hamzatig05@gmail.com"
            className="contact-button px-8 py-3 rounded-lg bg-white text-black font-light text-base hover-scale transition-all duration-300 uppercase tracking-wider"
            onMouseEnter={handleButtonHover}
            onMouseLeave={handleButtonHoverOut}
          >
            <span className="mr-2" aria-hidden="true">&#128231;</span>
            Send Email
          </a>

          <a
            href="https://github.com/Hamza-dev0444"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-button px-8 py-3 rounded-lg border border-gray-400 text-gray-300 font-light text-base hover-scale transition-all duration-300 uppercase tracking-wider"
            onMouseEnter={handleButtonHover}
            onMouseLeave={handleButtonHoverOut}
          >
            <span className="mr-2" aria-hidden="true">&#128025;</span>
            GitHub
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-button px-8 py-3 rounded-lg border border-gray-400 text-gray-300 font-light text-base hover-scale transition-all duration-300 uppercase tracking-wider"
            onMouseEnter={handleButtonHover}
            onMouseLeave={handleButtonHoverOut}
          >
            LinkedIn
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {[
            { icon: "💬", label: "Chat" },
            { icon: "📱", label: "Call" },
            { icon: "📧", label: "Email" },
            { icon: "🌐", label: "Web" },
            { icon: "\u{1F419}", label: "GitHub" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="social-icon p-4 rounded-lg bg-gray-900/40 border border-white/10 cursor-pointer transition-all duration-300 text-2xl"
              onMouseEnter={handleSocialHover}
              onMouseLeave={handleSocialHoverOut}
              title={item.label}
            >
              {item.icon}
            </div>
          ))}
        </div>

        <p className="text-gray-500 text-xs font-light uppercase tracking-widest">
          © 2026 Muhammad Hamza | Built with React, Next.js & GSAP
        </p>
      </div>

      <div className="divider-line mt-16"></div>
    </section>
  );
}
