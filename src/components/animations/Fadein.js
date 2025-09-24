'use client'

import { motion } from "framer-motion";

export default function FadeIn({
  children,
  className = "",
  initial = { opacity: 0, y: 20 },
  animate = { opacity: 1, y: 0 },
  transition = { duration: 0.5 },
  once = true, // Only animate once when first in view
}) {
  return (
    <motion.div
      initial={initial}
      whileInView={animate} // Changed from animate to whileInView
      viewport={{ once }} // Controls if animation repeats
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}

