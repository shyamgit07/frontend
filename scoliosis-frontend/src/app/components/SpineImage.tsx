import React from 'react';
import { motion } from 'motion/react';

export default function SpineImage() {
  return (
    <motion.img
      src="/assets/spine.png"
      alt="Spine illustration"
      className="max-w-[180px] lg:max-w-xs rounded-xl shadow-2xl border border-white/10"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: [0, 1], y: [8, 0, 6, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
    />
  );
}
