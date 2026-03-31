"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { BookOpen, PenTool, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatedButton } from "./ui/AnimatedButton";

export const Navbar = () => {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setScrolled(latest > 50);
  });

  return (
    <motion.header
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: "-100%", opacity: 0 },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={cn(
        "fixed top-0 inset-x-0 z-50 h-20 transition-all duration-300 flex items-center px-6 lg:px-12",
        scrolled
          ? "bg-background/80 backdrop-blur-lg border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          : "bg-transparent border-transparent"
      )}
    >
      <div className="w-full max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center animate-pulse-glow">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-playfair font-bold tracking-wide text-white group-hover:text-primary transition-colors">
            InsightBlog.
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/blog" className="text-sm text-foreground/80 hover:text-white hover:text-shadow-glow transition-all">
            Explore
          </Link>
          <Link href="/leaderboard" className="text-sm text-foreground/80 hover:text-white hover:text-shadow-glow transition-all">
            Trending
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <button className="text-foreground/70 hover:text-white transition-colors w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10">
            <Search className="w-5 h-5" />
          </button>
          <Link href="/write">
            <AnimatedButton variant="secondary" className="px-5 py-2 text-sm flex gap-2">
              <PenTool className="w-4 h-4" />
              <span className="hidden sm:inline">Write</span>
            </AnimatedButton>
          </Link>
        </div>
      </div>
    </motion.header>
  );
};
