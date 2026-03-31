"use client";

import { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { AnimatedButton } from "@/components/ui/AnimatedButton";
import { motion } from "framer-motion";
import { Save, ExternalLink, Image as ImageIcon, Sparkles, X } from "lucide-react";

export default function WriteBlog() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  return (
    <main className="min-h-screen pt-28 pb-32 px-6 lg:px-12 w-full max-w-6xl mx-auto flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-playfair font-bold">Create Story</h1>
        <div className="flex items-center gap-4">
           <button 
             onClick={() => setShowPreview(!showPreview)}
             className="text-sm font-medium text-white/60 hover:text-white transition-colors flex items-center gap-2"
           >
             {showPreview ? <X className="w-4 h-4" /> : <ExternalLink className="w-4 h-4" />}
             {showPreview ? "Close Preview" : "Preview"}
           </button>
           <AnimatedButton variant="primary" className="py-2 px-5 text-sm flex gap-2">
             <Save className="w-4 h-4" /> Publish
           </AnimatedButton>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8 h-[calc(100vh-250px)]">
        
        {/* Editor Area */}
        <GlassCard className={`flex flex-col gap-6 h-full ${showPreview ? "hidden md:flex" : "col-span-1 md:col-span-2"}`}>
          <input
            type="text"
            placeholder="Story Title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="bg-transparent border-none outline-none text-4xl md:text-5xl font-playfair font-bold text-white placeholder:text-white/20 w-full"
          />
          
          <div className="flex items-center gap-2 py-3 border-y border-white/10">
            <button className="p-2 hover:bg-white/10 rounded-lg text-white/60 hover:text-white transition-colors" title="Add Image">
              <ImageIcon className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-white/10 rounded-lg text-accent hover:text-accent/80 transition-colors flex items-center gap-1" title="AI Enhance">
               <Sparkles className="w-4 h-4" /> <span className="text-xs">Enhance</span>
            </button>
          </div>

          <textarea
            placeholder="Write your story here in Markdown..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-white/80 font-inter resize-none placeholder:text-white/20 leading-relaxed text-lg"
          />
        </GlassCard>

        {/* Live Preview Area */}
        {showPreview && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="h-full overflow-y-auto"
          >
             <GlassCard className="h-full bg-background/50 prose prose-invert prose-lg max-w-none prose-headings:font-playfair overflow-y-auto">
               <div className="text-white/40 uppercase tracking-widest text-xs mb-4 font-inter font-bold">Live Preview</div>
               {title ? <h1>{title}</h1> : <h1 className="text-white/20">Story Title</h1>}
               
               {content ? (
                 <div style={{ whiteSpace: "pre-wrap" }}>{content}</div>
               ) : (
                 <p className="text-white/20 italic">Your story will appear here as you type...</p>
               )}
             </GlassCard>
          </motion.div>
        )}
      </div>
    </main>
  );
}
