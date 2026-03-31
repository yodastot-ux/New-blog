"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import { BookOpen, Link as LinkIcon, MessageCircle, Code2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// Mock Data
const AUTHOR = {
  name: "Elena Rodriguez",
  role: "Sr. Lead Designer UX/UI",
  bio: "Exploring the bleeding edge of Web3 interfaces, immersive physical-digital bridges, and Antigravity design. Designing the next web at scale.",
  followers: "12.4K",
  following: 340,
  articles: 42,
  avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
  cover: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000&auto=format&fit=crop",
  social: { twitter: "@elenadesigns", website: "elena.design", github: "elenaui" }
};

export default function AuthorProfile() {
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <main className="min-h-screen pt-20 pb-24 w-full">
      
      {/* Cover Header */}
      <div className="relative w-full h-64 md:h-80 lg:h-96 w-full max-w-7xl mx-auto rounded-b-[3rem] overflow-hidden">
        <Image 
          src={AUTHOR.cover} 
          alt="Cover Pattern" 
          fill 
          className="object-cover opacity-50 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/90" />
      </div>

      <div className="max-w-5xl mx-auto px-6 lg:px-12 -mt-32 relative z-10 flex flex-col md:flex-row gap-8 items-start">
        
        {/* Author Info Card */}
        <GlassCard className="w-full md:w-80 shrink-0 flex flex-col items-center text-center !p-8 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)]">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-surface shadow-[0_0_30px_rgba(14,165,233,0.3)] mb-6 relative">
             <Image src={AUTHOR.avatar} alt={AUTHOR.name} fill className="object-cover" />
          </div>
          
          <h1 className="text-2xl font-playfair font-bold text-white mb-2">{AUTHOR.name}</h1>
          <p className="text-primary font-medium text-sm mb-4">{AUTHOR.role}</p>
          
          <p className="text-white/70 font-inter text-sm mb-6 leading-relaxed">
            {AUTHOR.bio}
          </p>
          
          <div className="flex gap-4 mb-8 w-full justify-center">
            <div className="flex flex-col items-center">
              <span className="font-bold text-white text-lg">{AUTHOR.articles}</span>
              <span className="text-white/40 text-xs">Stories</span>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="flex flex-col items-center">
              <span className="font-bold text-white text-lg">{AUTHOR.followers}</span>
              <span className="text-white/40 text-xs">Followers</span>
            </div>
          </div>
          
          <AnimatedButton 
            variant={isFollowing ? "secondary" : "primary"} 
            className="w-full justify-center py-2.5"
            onClick={() => setIsFollowing(!isFollowing)}
          >
            {isFollowing ? "Following" : "Follow"}
          </AnimatedButton>
          
          <div className="flex justify-center gap-4 mt-6 border-t border-white/10 pt-6 w-full">
            <a href="#" className="p-2 bg-white/5 hover:bg-white/10 hover:text-primary rounded-full transition-colors"><MessageCircle className="w-4 h-4 text-white/60" /></a>
            <a href="#" className="p-2 bg-white/5 hover:bg-white/10 hover:text-primary rounded-full transition-colors"><LinkIcon className="w-4 h-4 text-white/60" /></a>
            <a href="#" className="p-2 bg-white/5 hover:bg-white/10 hover:text-primary rounded-full transition-colors"><Code2 className="w-4 h-4 text-white/60" /></a>
          </div>
        </GlassCard>

        {/* Authored Content Grid */}
        <div className="flex-1 w-full pt-8 md:pt-36">
           <h3 className="text-2xl font-playfair font-bold mb-8 flex items-center gap-3">
             <BookOpen className="w-6 h-6 text-primary" /> Published Stories
           </h3>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
             {/* Dummy Articles mapped */}
             {[1, 2, 3, 4].map((item, i) => (
                <motion.div 
                  key={item}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link href={`/blog/${item}`}>
                    <GlassCard gradientHover className="h-full cursor-pointer flex gap-4 p-4 items-center overflow-visible group">
                       <div className="w-24 h-24 shrink-0 rounded-xl overflow-hidden relative">
                         <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 group-hover:opacity-0 transition-opacity" />
                         <Image src={`https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=200&auto=format&fit=crop`} alt="Post" fill className="object-cover group-hover:scale-110 transition-transform" />
                       </div>
                       <div className="flex-1 min-w-0">
                         <h4 className="font-playfair font-bold text-white text-lg mb-2 truncate group-hover:text-primary transition-colors">
                           The Future of Web Interfaces
                         </h4>
                         <div className="flex items-center justify-between text-xs text-white/50">
                           <span>Oct 24, 2024</span>
                           <span>5 min read</span>
                         </div>
                       </div>
                    </GlassCard>
                  </Link>
                </motion.div>
             ))}
           </div>
        </div>
      </div>
    </main>
  );
}
