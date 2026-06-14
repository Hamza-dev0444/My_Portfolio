"use client";

import { useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import logo from "../assets/logo.jpg";

export default function Navbar() {
  useEffect(() => {
    gsap.from(".navbar-logo", {
      y: -30,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    });

    gsap.from(".navbar-link", {
      y: -20,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      delay: 0.2,
      ease: "power3.out",
    });
  }, []);

  const handleLinkHover = (e) => {
    gsap.to(e.target, {
      color: "#fbbf24",
      duration: 0.3,
      ease: "power2.out",
    });

    gsap.to(e.target, {
      borderBottom: "2px solid #d97706",
      duration: 0.3,
    });
  };

  const handleLinkHoverOut = (e) => {
    gsap.to(e.target, {
      color: "#d1ccc8",
      borderBottom: "2px solid transparent",
      duration: 0.3,
    });
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/50 backdrop-blur-md border-b border-orange-500/20">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <div className="navbar-logo" aria-label="Muhammad Hamza logo">
          <Image
            src={logo}
            alt="Muhammad Hamza logo"
            width={44}
            height={44}
            className="h-11 w-11 rounded-full object-cover ring-2 ring-orange-400/40 shadow-[0_0_22px_rgba(251,146,60,0.24)]"
            priority
          />
        </div>

        <ul className="hidden md:flex gap-8 items-center">
          {["About", "Skills", "Projects", "Contact"].map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="navbar-link text-amber-100/70 cursor-pointer font-light hover:text-amber-200 transition-all duration-300 border-b-2 border-transparent"
                onMouseEnter={handleLinkHover}
                onMouseLeave={handleLinkHoverOut}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <div className="md:hidden text-orange-500 text-2xl cursor-pointer hover:text-amber-400">
          ☰
        </div>
      </div>
    </nav>
  );
}
