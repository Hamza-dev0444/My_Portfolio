"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const heroRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-subtitle", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(".hero-title", {
        y: 60,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
      });

      gsap.from(".hero-description", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        delay: 0.4,
        ease: "power3.out",
      });

      gsap.from(".hero-buttons button", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        delay: 0.6,
        stagger: 0.15,
        ease: "power3.out",
      });

      gsap.to(".hero-title", {
        y: -15,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleButtonHover = (e) => {
    gsap.to(e.currentTarget, {
      scale: 1.05,
      duration: 0.3,
      ease: "power2.out",
    });

    gsap.to(e.currentTarget, {
      boxShadow: "0 12px 24px rgba(217, 119, 6, 0.3)",
      duration: 0.3,
    });
  };

  const handleButtonHoverOut = (e) => {
    gsap.to(e.currentTarget, {
      scale: 1,
      boxShadow: "0 0px 0px rgba(217, 119, 6, 0)",
      duration: 0.3,
    });
  };

  return (
    <section
      ref={heroRef}
      className="min-h-screen flex items-center justify-center px-6 pt-20 relative overflow-hidden"
    >
     
      <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full blur-3xl opacity-15 bg-orange-500 -z-10"></div>
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-10 bg-amber-500 -z-10"></div>

      <div className="text-center z-10">
        <p className="hero-subtitle text-amber-200 mb-6 text-sm font-light tracking-widest uppercase">
          Welcome
        </p>

        <h1 className="hero-title text-6xl sm:text-7xl md:text-8xl font-light text-transparent bg-gradient-to-r from-orange-300 via-amber-200 to-yellow-400 bg-clip-text mb-6 tracking-tighter animate-orange-glow drop-shadow-[0_0_28px_rgba(251,191,36,0.28)]">
          Muhammad
          <br />
          Hamza
        </h1>

        <p className="hero-description text-amber-50/80 text-lg md:text-xl mt-8 max-w-2xl mx-auto leading-relaxed font-light">
          A passionate frontend developer crafting beautiful, interactive digital experiences
        </p>

        <div className="hero-buttons mt-12 flex flex-col sm:flex-row justify-center gap-4">
          <button
            onMouseEnter={handleButtonHover}
            onMouseLeave={handleButtonHoverOut}
            className="px-8 py-3 rounded-md bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold text-sm tracking-wider uppercase hover-scale transition-all duration-300"
          >
            View My Work
          </button>

          <button
            onMouseEnter={handleButtonHover}
            onMouseLeave={handleButtonHoverOut}
            className="px-8 py-3 rounded-md border-2 border-orange-500 text-orange-300 font-semibold text-sm tracking-wider uppercase hover:border-amber-400 hover:text-amber-200 hover-scale transition-all duration-300"
          >
            Get In Touch
          </button>
        </div>

        <div className="mt-20 flex justify-center">
          <div className="animate-bounce-soft">
            <svg
              className="w-5 h-5 text-orange-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
