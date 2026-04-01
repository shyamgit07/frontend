import React from 'react';
import { motion } from 'motion/react';

export default function SpineScanAnimation() {
  return (
    <div className="w-full h-full flex items-center justify-center pointer-events-none">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.8, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="w-56 h-80 bg-gradient-to-b from-white/10 to-white/5 rounded-2xl flex items-center justify-center"
      >
        <svg viewBox="0 0 140 320" className="w-40 h-72">
          <motion.path
            d="M70 20 C66 60, 70 100, 70 140 C70 180, 66 220, 70 260"
            stroke="#06b6d4"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
          {[40, 80, 120, 160, 200, 240].map((y, i) => (
            <motion.circle
              key={i}
              cx={70}
              cy={y}
              r="3"
              fill="#2563eb"
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.2, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.15 }}
            />
          ))}
        </svg>
      </motion.div>
    </div>
  );
}
