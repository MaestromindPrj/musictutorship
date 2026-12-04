"use client";

import { useEffect, useState } from "react";

export default function CourseScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (totalHeight > 0) {
        const pct = Math.min(
          100,
          Math.max(0, (window.scrollY / totalHeight) * 100)
        );
        setProgress(pct);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <div className="course-daw-progress" aria-hidden="true">
      <div
        className="course-daw-progress-fill"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

export function CourseHeroScrollCue() {
  const handleScrollToCurriculum = (
    e: React.MouseEvent<HTMLAnchorElement>
  ) => {
    e.preventDefault();
    document
      .getElementById("curriculum")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <a
      href="#curriculum"
      onClick={handleScrollToCurriculum}
      className="course-hero-scroll-cue"
    >
      <span className="course-hero-eq" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </span>
      <span className="course-hero-scroll-label">SCROLL FOR CURRICULUM</span>
      <svg
        className="course-hero-scroll-chevron"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
      </svg>
    </a>
  );
}
