"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Star, TrendingUp, Clock } from "lucide-react";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import { GlassCard } from "@/components/ui/GlassCard";
import Link from "next/link";
import Image from "next/image";

const featuredBlogs = [
  {
    id: 1,
    title: "The Future of Web Interfaces: Beyond Glassmorphism",
    author: "Elena Rodriguez",
    readTime: "5 min read",
    category: "Design",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Mastering Framer Motion in Next.js 14",
    author: "David Chen",
    readTime: "8 min read",
    category: "Development",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Building the 'Antigravity' Aesthetic",
    author: "Sarah Jenkins",
    readTime: "6 min read",
    category: "UI/UX",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000&auto=format&fit=crop",
  },
];

export default function Home() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <main className="min-h-screen pt-20 flex flex-col items-center">
      {/* Hero Section */}
      <section className="relative w-full max-w-7xl mx-auto px-6 lg:px-12 py-32 md:py-48 flex flex-col items-center text-center">
        {/* Animated Background Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] -z-10 animate-pulse-glow" />
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-accent/20 rounded-full blur-[100px] -z-10 animate-pulse-glow" style={{ animationDelay: "1s" }} />

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="flex flex-col items-center z-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8"
          >
            <Star className="w-4 h-4 text-accent animate-neon-flicker" />
            <span className="text-sm text-white/80">Experience the next generation of blogging</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-playfair font-bold text-transparent bg-clip-text bg-gradient-to-b from-white via-white/90 to-white/40 mb-8 max-w-4xl tracking-tight leading-[1.1]"
          >
            Defy Gravity with Your Content.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            className="text-lg md:text-xl text-white/60 max-w-2xl mb-12 font-inter font-light"
          >
            A premium space for creators and readers. Immerse yourself in stories with our fluid, anti-gravity reading experience.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-6"
          >
            <Link href="/blog">
              <AnimatedButton variant="primary">
                Explore Blogs <ArrowRight className="w-4 h-4" />
              </AnimatedButton>
            </Link>
            <Link href="/write">
              <AnimatedButton variant="secondary">
                Start Writing
              </AnimatedButton>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Articles Section */}
      <section className="relative w-full max-w-7xl mx-auto px-6 lg:px-12 py-24 z-20">
        <div className="flex items-center justify-between mb-16">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-primary" />
            <h2 className="text-3xl md:text-4xl font-playfair font-bold">Trending Now</h2>
          </div>
          <Link href="/blog" className="text-primary hover:text-white transition-colors flex items-center gap-2 group">
            View all <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredBlogs.map((blog, index) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Link href={`/blog/${blog.id}`}>
                <GlassCard gradientHover className="group h-full flex flex-col cursor-pointer">
                  <div className="relative w-full h-48 md:h-56 rounded-xl overflow-hidden mb-6">
                    <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 group-hover:opacity-0 transition-opacity duration-500" />
                    <Image
                      src={blog.image}
                      alt={blog.title}
                      fill
                      className="object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4 z-20 bg-black/50 backdrop-blur-md border border-white/10 rounded-full px-3 py-1 text-xs text-white">
                      {blog.category}
                    </div>
                  </div>
                  
                  <div className="flex-1 flex flex-col">
                    <h3 className="text-xl md:text-2xl font-playfair font-bold mb-4 group-hover:text-primary transition-colors">
                      {blog.title}
                    </h3>
                    
                    <div className="mt-auto pt-6 flex items-center justify-between text-sm text-white/50 border-t border-white/10">
                      <span className="text-white/80">{blog.author}</span>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {blog.readTime}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="relative w-full max-w-4xl mx-auto px-6 lg:px-12 py-32 z-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <GlassCard className="flex flex-col md:flex-row items-center justify-between p-8 md:p-12 gap-8 text-center md:text-left relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-accent/30 blur-[80px] rounded-full pointer-events-none" />
            
            <div className="max-w-md relative z-10">
              <h2 className="text-3xl font-playfair font-bold mb-4">Stay in the gravity well.</h2>
              <p className="text-white/60 font-inter text-sm md:text-base">
                Join our newsletter for the latest stories, design trends, and platform updates delivered straight to your inbox.
              </p>
            </div>
            
            <form className="w-full md:w-auto flex flex-col sm:flex-row gap-4 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-black/40 border border-white/10 rounded-full px-6 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary focus:bg-white/5 transition-all w-full sm:w-64"
                required
              />
              <AnimatedButton variant="primary" className="py-3 px-6 shrink-0">
                Subscribe
              </AnimatedButton>
            </form>
          </GlassCard>
        </motion.div>
      </section>
    </main>
  );
}
