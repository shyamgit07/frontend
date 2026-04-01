import React from 'react';
import { motion } from 'motion/react';

export default function AIProcessingOverlay() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0.9, 0.9, 0] }}
      transition={{ duration: 4, repeat: Infinity }}
      className="absolute inset-0 flex items-center justify-center pointer-events-none"
    >
      <div className="bg-gradient-to-br from-black/20 to-transparent rounded-2xl w-full h-full flex items-center justify-center">
        <motion.div className="text-center text-white">
          <motion.div
            className="mx-auto mb-4 w-16 h-16 border-4 border-white border-t-transparent rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
          />
          <div className="text-lg font-semibold">AI Processing...</div>
        </motion.div>
      </div>
    </motion.div>
  );
}
