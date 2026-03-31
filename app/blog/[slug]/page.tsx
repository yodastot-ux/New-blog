"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import { Clock, Calendar, Share2, Bookmark, Heart, ChevronLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

// Mock Data
const MOCK_BLOG = {
  title: "The Future of Web Interfaces: Beyond Glassmorphism",
  author: { name: "Elena Rodriguez", role: "Sr. Lead Designer" },
  date: "Oct 24, 2024",
  readTime: "5 min read",
  category: "Design",
  image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000&auto=format&fit=crop",
  content: `
    <p>We've traversed the flat design era, neumorphism, and recently, the overwhelming tide of glassmorphism. What's next for web interfaces? The answer lies in the "Antigravity Aesthetic"—a blend of z-axis depth, glowing accents, and fluid motion that mimics a zero-gravity environment.</p>
    <h2>Embracing the Z-Axis</h2>
    <p>Traditional web design focuses on horizontal and vertical axes (X and Y). While drop shadows simulate depth, truly engaging next-generation interfaces treat the screen as a 3D canvas. By using backdrop blurs intertwined with dynamic, code-driven lighting (like trailing neon glows), components appear to float freely above the background.</p>
    <blockquote>
      "An interface shouldn't just respond to input; it should react dynamically to the physical space it implies."
    </blockquote>
    <h2>The Role of Neon and Noise</h2>
    <p>A pure black background is striking, but layering a subtle noise texture replicates the physical reality of camera sensors and organic material. When combined with highly saturated neon accents (like #0EA5E9), the resulting contrast is deeply immersive and reduces eye strain compared to harsh whitespace.</p>
    <p>In this tutorial, we will explore styling components using Tailwind CSS to automatically apply these variables and leverage Framer Motion to tie scroll position directly to animation velocity.</p>
  `
};

export default function BlogDetailPage() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  if (!isMounted) return null;

  return (
    <article className="min-h-screen pb-32">
      {/* Sticky Top Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-[100]"
        style={{ scaleX }}
      />

      {/* Hero Header Area */}
      <header className="relative w-full h-[60vh] min-h-[500px] flex items-end pb-16 px-6 lg:px-12 pt-32">
        <div className="absolute inset-0 z-0">
          <Image 
            src={MOCK_BLOG.image} 
            alt="Hero Background" 
            fill 
            className="object-cover opacity-40 mix-blend-screen"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col">
          <Link href="/blog" className="w-min mb-8">
            <AnimatedButton variant="ghost" className="pl-2 flex items-center gap-2">
              <ChevronLeft className="w-4 h-4" /> Back to Blog
            </AnimatedButton>
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">
              {MOCK_BLOG.category}
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-playfair font-bold leading-tight mb-8">
              {MOCK_BLOG.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-white/70 font-inter">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-surface border border-white/10 flex items-center justify-center overflow-hidden relative">
                   <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent opacity-50" />
                   <span className="relative z-10 text-white font-bold">{MOCK_BLOG.author.name.charAt(0)}</span>
                </div>
                <div>
                  <p className="text-white font-medium">{MOCK_BLOG.author.name}</p>
                  <p className="text-xs">{MOCK_BLOG.author.role}</p>
                </div>
              </div>
              
              <div className="h-4 w-px bg-white/20 hidden sm:block" />
              
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {MOCK_BLOG.date}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {MOCK_BLOG.readTime}
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row gap-16 relative">
        
        {/* Floating Sidebar (Sharing/Actions) */}
        <div className="hidden lg:block w-16 shrink-0 relative">
          <motion.div 
            className="sticky top-32 flex flex-col gap-4 items-center bg-surface border border-white/10 p-2 rounded-full backdrop-blur-md"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <button className="p-3 text-white/50 hover:text-accent hover:bg-white/5 rounded-full transition-colors group relative">
              <Heart className="w-5 h-5 group-hover:fill-accent" />
            </button>
            <div className="w-8 h-px bg-white/10" />
            <button className="p-3 text-white/50 hover:text-primary hover:bg-white/5 rounded-full transition-colors">
              <Bookmark className="w-5 h-5" />
            </button>
            <button className="p-3 text-white/50 hover:text-primary hover:bg-white/5 rounded-full transition-colors">
              <Share2 className="w-5 h-5" />
            </button>
          </motion.div>
        </div>

        {/* Article Body */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full max-w-3xl prose prose-invert prose-lg prose-p:text-white/80 prose-headings:font-playfair prose-headings:text-white prose-a:text-primary hover:prose-a:text-primary/80 prose-blockquote:border-l-primary prose-blockquote:bg-surface prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-xl"
          dangerouslySetInnerHTML={{ __html: MOCK_BLOG.content }}
        />
      </div>
    </article>
  );
}
