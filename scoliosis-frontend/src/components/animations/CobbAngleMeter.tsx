import React from 'react';
import { motion } from 'motion/react';

export default function CobbAngleMeter({ angle = 18 }: { angle?: number }) {
  const normalized = Math.min(Math.max(angle, 0), 90);
  const percent = (normalized / 90) * 100;

  return (
    <div className="w-full h-48 flex items-center justify-center">
      <div className="w-40">
        <div className="text-center mb-2 text-muted-foreground">Cobb Angle</div>
        <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-yellow-400 to-red-500"
            initial={{ width: '0%' }}
            animate={{ width: `${percent}%` }}
            transition={{ duration: 0.8 }}
          />
        </div>
        <div className="text-center mt-2 font-bold text-lg">{angle}°</div>
      </div>
    </div>
  );
}
