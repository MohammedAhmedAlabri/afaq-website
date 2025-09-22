'use client'

import React from "react"
import { motion } from "framer-motion"

const GradientBackgroundWithSpatter = ({ count , className = "" }) => {
  const particleCount = count || 20;

  return (
    <div className={`bg-gradient-to-br  from-[#003973] via-[#4b6cb7] to-[#182848] w-full h-full overflow-hidden ${className}`}>
      {[...Array(particleCount)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-2 h-2 bg-white/30 rounded-full pointer-events-none"
          style={{
            left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
        }}
        animate={{
          y: [0, -20, 0],
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 3 + Math.random() * 2,
          repeat: Infinity,
          delay: Math.random() * 3,
          ease: "easeInOut",
        }}
      />
    ))}
  </div>
)
}

export default GradientBackgroundWithSpatter
