import React from 'react';
import { motion } from 'motion/react';

export default function AnimatedIllustration() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <motion.div
        className="relative w-full h-full max-w-md"
        initial={{ y: 10 }}
        animate={{ y: [-6, 6, -6] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg viewBox="0 0 260 360" className="w-full h-full drop-shadow-2xl">
          <defs>
            <linearGradient id="bgGrad" x1="0" x2="1">
              <stop offset="0%" stopColor="#EFF6FF" />
              <stop offset="100%" stopColor="#ECFEFF" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="260" height="360" rx="24" fill="url(#bgGrad)" />

          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1] }}
            transition={{ duration: 1.2 }}
          >
            <motion.path
              d="M130 40 C120 80, 125 120, 130 160 C135 200, 130 240, 130 300"
              stroke="#0EA5A4"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.2, ease: 'easeInOut' }}
            />

            {[60, 100, 140, 180, 220, 260, 300].map((y, i) => (
              <motion.circle
                key={i}
                cx={130}
                cy={y}
                r="6"
                fill="#2563EB"
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.1, 0.95] }}
                transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.15 }}
              />
            ))}
          </motion.g>

          <motion.g
            className="opacity-70"
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.6 }}
          >
            <motion.ellipse
              cx="90"
              cy="300"
              rx="48"
              ry="10"
              fill="#A7F3D0"
              opacity={0.18}
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.ellipse
              cx="170"
              cy="300"
              rx="30"
              ry="8"
              fill="#BFDBFE"
              opacity={0.12}
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 3.6, repeat: Infinity }}
            />
          </motion.g>
        </svg>
      </motion.div>
    </div>
  );
}
