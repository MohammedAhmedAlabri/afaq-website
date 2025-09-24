'use client'
import { motion } from "framer-motion";

export default function SlideIn({
  children,
  className = "",
  direction = "down",
  distance = 50,
  duration = 0.6,
  delay = 0,
  once = true,
}) {
  const getInitialPosition = () => {
    switch (direction) {
      case "left": return { opacity: 0, x: -distance };
      case "right": return { opacity: 0, x: distance };
      case "up": return { opacity: 0, y: -distance };
      case "down": return { opacity: 0, y: distance };
      default: return { opacity: 0, x: -distance };
    }
  };

  return (
    <motion.div
      initial={getInitialPosition()}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once }}
      transition={{ duration, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
