'use client'

import { motion } from "framer-motion";

export default function BlurIn({
  children,
  className = "",
  initialBlur = 10,
  duration = 0.8,
  delay = 0,
  once = true,
}) {
  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        filter: `blur(${initialBlur}px)`,
        scale: 1.1
      }}
      whileInView={{ 
        opacity: 1, 
        filter: "blur(0px)",
        scale: 1
      }}
      viewport={{ once }}
      transition={{ duration, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
