import React from "react";
import HowAiIsStealingMusic from "@/components/blog/posts/HowAiIsStealingMusic";
import HowToCreateVst from "@/components/blog/posts/HowToCreateVst";

export interface BlogPost {
  slug: string;
  title: string;
  desc: string;
  category: string;
  tags: string[];
  image: string;
  date: string;
  readTime: string;
  contentComponent: React.ComponentType;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-ai-is-stealing-music-from-artists",
    title: "How AI Is Stealing Music: What Every Producer Needs to Know in 2026",
    desc: "Discover how AI is stealing music from artists, the legal battles shaping the music industry, and what music producers can do to protect their creative work in the era of artificial intelligence.",
    category: "AI & COPYRIGHT",
    tags: ["AI", "COPYRIGHT", "LEGAL", "INDUSTRY INSIGHTS"],
    image: "/images/ai_music_theft.jpeg",
    date: "June 23, 2026",
    readTime: "8 Min Read",
    contentComponent: HowAiIsStealingMusic
  },
  {
    slug: "how-to-create-your-own-vst-plugins-with-ai",
    title: "How to Create Your Own VST Plugins With AI (No Coding Required)",
    desc: "Creating custom VST plugins with AI is now accessible to everyone—not just developers. No C++ or DSP knowledge required. Learn how vibe coding tools like ChatDSP, Pluginmaker.ai, and Amorph can turn your sonic ideas into playable plugins.",
    category: "AI & SOUND DESIGN",
    tags: ["AI", "VIBE CODING", "VST PLUGINS", "SOUND DESIGN"],
    image: "/images/blog2.jpeg",
    date: "July 7, 2026",
    readTime: "6 Min Read",
    contentComponent: HowToCreateVst
  }
];
