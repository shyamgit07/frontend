import React from 'react';
import { motion } from 'motion/react';

export default function UploadZoneBeam() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.25, 0] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        className="absolute left-0 right-0 top-0 bottom-0 flex items-center justify-center"
      >
        <div className="w-full h-1/2 bg-gradient-to-r from-primary/20 via-transparent to-secondary/20 mix-blend-screen" />
      </motion.div>
    </div>
  );
}
