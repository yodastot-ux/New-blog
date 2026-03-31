"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Flame, Clock, Tag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const ALL_BLOGS = [
  {
    id: 1,
    title: "The Future of Web Interfaces: Beyond Glassmorphism",
    author: "Elena Rodriguez",
    readTime: "5 min read",
    category: "Design",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000&auto=format&fit=crop",
    date: "Oct 24, 2024",
  },
  {
    id: 2,
    title: "Mastering Framer Motion in Next.js 14",
    author: "David Chen",
    readTime: "8 min read",
    category: "Development",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2000&auto=format&fit=crop",
    date: "Oct 22, 2024",
  },
  {
    id: 3,
    title: "Building the 'Antigravity' Aesthetic",
    author: "Sarah Jenkins",
    readTime: "6 min read",
    category: "UI/UX",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000&auto=format&fit=crop",
    date: "Oct 20, 2024",
  },
  {
    id: 4,
    title: "State Management with Zustand vs Redux",
    author: "Alex Mercer",
    readTime: "10 min read",
    category: "Development",
    image: "https://images.unsplash.com/photo-1551033406-611cf9a28f67?q=80&w=2000&auto=format&fit=crop",
    date: "Oct 18, 2024",
  },
  {
    id: 5,
    title: "The Psychology of Dark Mode Typography",
    author: "Elena Rodriguez",
    readTime: "7 min read",
    category: "Design",
    image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?q=80&w=2000&auto=format&fit=crop",
    date: "Oct 15, 2024",
  },
];

const CATEGORIES = ["All", "Design", "Development", "UI/UX", "Tech"];

export default function BlogListing() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBlogs = ALL_BLOGS.filter((blog) => {
    const matchesCategory = activeCategory === "All" || blog.category === activeCategory;
    const matchesSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen pt-32 pb-24 px-6 lg:px-12 w-full max-w-7xl mx-auto">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-playfair font-bold mb-6"
          >
            Explore <span className="text-primary italic">Stories</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }} 
            className="text-white/60 font-inter max-w-md"
          >
            Discover tutorials, opinions, and deep dives exactly when you need them.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="relative w-full md:w-96"
        >
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
          <input 
            type="text" 
            placeholder="Search articles..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-12 pr-6 text-white placeholder:text-white/40 focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all backdrop-blur-md"
          />
        </motion.div>
      </div>

      {/* Filters */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex flex-wrap gap-3 mb-12"
      >
        {CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              activeCategory === category 
                ? "bg-primary text-white shadow-[0_0_15px_rgba(14,165,233,0.4)]" 
                : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10"
            }`}
          >
            {category}
          </button>
        ))}
      </motion.div>

      {/* Blog Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-[400px]">
        {filteredBlogs.map((blog, index) => (
          <motion.div
            key={blog.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`group rounded-2xl overflow-hidden relative cursor-pointer border border-white/10 bg-white/5 ${
              index % 5 === 0 ? "md:col-span-2 md:row-span-2" : ""
            }`}
          >
             <Link href={`/blog/${blog.id}`} className="block w-full h-full">
               <Image 
                 src={blog.image} 
                 alt={blog.title} 
                 fill 
                 className="object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-60 group-hover:opacity-100"
               />
               <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/80 to-transparent p-6 pt-24 flex flex-col justify-end">
                 <div className="flex items-center gap-2 text-primary mb-3 text-xs font-semibold tracking-wider uppercase">
                   <Tag className="w-3 h-3" />
                   {blog.category}
                 </div>
                 <h2 className={`font-playfair font-bold text-white mb-4 group-hover:text-primary transition-colors ${
                   index % 5 === 0 ? "text-3xl md:text-5xl" : "text-xl md:text-2xl"
                 }`}>
                   {blog.title}
                 </h2>
                 <div className="flex items-center justify-between text-sm text-white/60">
                   <div className="flex items-center gap-2">
                     <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center">
                       <span className="text-[10px] text-accent truncate">{blog.author.charAt(0)}</span>
                     </div>
                     <span>{blog.author}</span>
                   </div>
                   <div className="flex items-center gap-1">
                     <Clock className="w-3 h-3" />
                     {blog.readTime}
                   </div>
                 </div>
               </div>
             </Link>
          </motion.div>
        ))}

        {filteredBlogs.length === 0 && (
          <div className="col-span-full py-20 text-center text-white/50 space-y-4">
            <Flame className="w-12 h-12 mx-auto opacity-20" />
            <p>No stories found matching your criteria.</p>
          </div>
        )}
      </div>
    </main>
  );
}
