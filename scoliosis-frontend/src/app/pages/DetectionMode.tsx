import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Camera, X as XRayIcon, Star, Zap, ArrowRight } from 'lucide-react';

export type DetectionMode = 'xray' | 'photo';

export function DetectionMode() {
  const navigate = useNavigate();
  const [selectedMode, setSelectedMode] = useState<DetectionMode | null>(null);

  const handleContinue = () => {
    if (selectedMode) {
      navigate('/upload', { state: { mode: selectedMode } });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-5xl mb-4">Choose Detection Method</h2>
          <p className="text-lg text-muted-foreground">
            Select the type of image you want to analyze
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -8, scale: 1.02, boxShadow: '0 20px 60px rgba(37, 99, 235, 0.3)' }}
            onClick={() => setSelectedMode('xray')}
            className={`relative p-8 bg-white rounded-2xl shadow-xl border-2 cursor-pointer transition-all ${
              selectedMode === 'xray'
                ? 'border-primary shadow-2xl shadow-primary/20'
                : 'border-border hover:border-primary/50'
            }`}
          >
            {selectedMode === 'xray' && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-3 -right-3 w-8 h-8 bg-primary rounded-full flex items-center justify-center"
              >
                <ArrowRight className="w-5 h-5 text-white" />
              </motion.div>
            )}

            <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/70 rounded-2xl flex items-center justify-center mb-6 mx-auto">
              <XRayIcon className="w-8 h-8 text-white" />
            </div>

            <div className="text-center mb-6">
              <h3 className="text-2xl mb-2">Upload Spine X-ray</h3>
              <p className="text-muted-foreground">
                Higher accuracy clinical screening using X-ray images
              </p>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-primary rounded-full" />
                <span className="text-sm">Precise curvature detection</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-primary rounded-full" />
                <span className="text-sm">Cobb angle estimation</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-primary rounded-full" />
                <span className="text-sm">Medical-style report</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 px-4 py-2 bg-yellow-100 text-yellow-800 rounded-lg">
              <Star className="w-4 h-4 fill-yellow-500" />
              <span className="text-sm font-semibold">High Accuracy</span>
            </div>

            <motion.div
              animate={{
                opacity: [0.5, 1, 0.5],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mt-6"
            >
              <svg viewBox="0 0 200 300" className="w-full h-48 opacity-20">
                <rect x="70" y="20" width="60" height="260" rx="30" fill="none" stroke="currentColor" strokeWidth="2" />
                <line x1="100" y1="40" x2="100" y2="260" stroke="currentColor" strokeWidth="3" />
                {[50, 80, 110, 140, 170, 200, 230].map((y, i) => (
                  <circle key={i} cx="100" cy={y} r="8" fill="currentColor" opacity="0.6" />
                ))}
              </svg>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ y: -8, scale: 1.02, boxShadow: '0 20px 60px rgba(6, 182, 212, 0.3)' }}
            onClick={() => setSelectedMode('photo')}
            className={`relative p-8 bg-white rounded-2xl shadow-xl border-2 cursor-pointer transition-all ${
              selectedMode === 'photo'
                ? 'border-secondary shadow-2xl shadow-secondary/20'
                : 'border-border hover:border-secondary/50'
            }`}
          >
            {selectedMode === 'photo' && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-3 -right-3 w-8 h-8 bg-secondary rounded-full flex items-center justify-center"
              >
                <ArrowRight className="w-5 h-5 text-white" />
              </motion.div>
            )}

            <div className="w-16 h-16 bg-gradient-to-br from-secondary to-secondary/70 rounded-2xl flex items-center justify-center mb-6 mx-auto">
              <Camera className="w-8 h-8 text-white" />
            </div>

            <div className="text-center mb-6">
              <h3 className="text-2xl mb-2">Upload Back Photo</h3>
              <p className="text-muted-foreground">
                Quick posture screening using body image
              </p>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-secondary rounded-full" />
                <span className="text-sm">Shoulder alignment detection</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-secondary rounded-full" />
                <span className="text-sm">Posture asymmetry detection</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-secondary rounded-full" />
                <span className="text-sm">Beginner friendly</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 px-4 py-2 bg-cyan-100 text-cyan-800 rounded-lg">
              <Zap className="w-4 h-4 fill-cyan-500" />
              <span className="text-sm font-semibold">Quick Scan</span>
            </div>

            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="mt-6"
            >
              <svg viewBox="0 0 200 300" className="w-full h-48 opacity-20">
                <ellipse cx="100" cy="50" rx="30" ry="35" fill="currentColor" opacity="0.3" />
                <circle cx="100" cy="40" r="25" fill="currentColor" />
                <rect x="85" y="65" width="30" height="50" rx="15" fill="currentColor" opacity="0.8" />
                <rect x="70" y="115" width="15" height="60" rx="8" fill="currentColor" opacity="0.7" />
                <rect x="115" y="115" width="15" height="60" rx="8" fill="currentColor" opacity="0.7" />
                <rect x="85" y="115" width="30" height="80" rx="15" fill="currentColor" opacity="0.8" />
                <rect x="75" y="195" width="15" height="70" rx="8" fill="currentColor" opacity="0.7" />
                <rect x="110" y="195" width="15" height="70" rx="8" fill="currentColor" opacity="0.7" />
              </svg>
            </motion.div>
          </motion.div>
        </div>

        {selectedMode && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <button
              onClick={handleContinue}
              className="px-12 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl hover:opacity-90 transition-all hover:scale-105 flex items-center justify-center gap-2 mx-auto"
            >
              Continue to Upload
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 p-6 bg-blue-50 border border-blue-200 rounded-xl"
        >
          <p className="text-center text-sm text-blue-900">
            <strong>Note:</strong> Both methods provide screening estimates only. Always consult with a healthcare professional for accurate diagnosis.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
