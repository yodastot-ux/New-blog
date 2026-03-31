"use client";

import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface AnimatedButtonProps extends HTMLMotionProps<"button"> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
}

export const AnimatedButton = ({ children, className, variant = "primary", ...props }: AnimatedButtonProps) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "relative group overflow-hidden rounded-full font-medium transition-all duration-300",
        variant === "primary" && "bg-primary text-white border-none shadow-[0_0_20px_rgba(14,165,233,0.3)] hover:shadow-[0_0_30px_rgba(14,165,233,0.6)] px-8 py-3",
        variant === "secondary" && "bg-white/10 text-white backdrop-blur-md border border-white/20 hover:border-accent/50 px-8 py-3",
        variant === "ghost" && "bg-transparent text-white/70 hover:text-white hover:bg-white/10 px-4 py-2",
        className
      )}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
      {variant === "primary" && (
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      )}
    </motion.button>
  );
};
