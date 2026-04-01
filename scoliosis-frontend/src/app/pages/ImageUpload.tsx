import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { motion } from 'motion/react';
import UploadZoneBeam from '@/components/animations/UploadZoneBeam';
import AIProcessingOverlay from '@/components/animations/AIProcessingOverlay';
import { Upload, CheckCircle, AlertCircle, Loader, Image as ImageIcon } from 'lucide-react';
import type { DetectionMode } from './DetectionMode';

export function ImageUpload() {
  const navigate = useNavigate();
  const location = useLocation();
  const mode = (location.state?.mode as DetectionMode) || 'photo';
  const [image, setImage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<{
    lighting?: boolean;
    visibility?: boolean;
  }>({});

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result as string);
        setUploadStatus({ lighting: true, visibility: true });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result as string);
        setUploadStatus({ lighting: true, visibility: true });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProcess = () => {
    setIsProcessing(true);
    setTimeout(() => {
      navigate('/result', { state: { mode } });
    }, 5000);
  };

  if (isProcessing) {
    return <ProcessingScreen mode={mode} />;
  }

  const isXrayMode = mode === 'xray';

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl lg:text-5xl mb-4">
            {isXrayMode ? 'Upload Spine X-ray' : 'Upload Back Image'}
          </h2>
          <p className="text-lg text-muted-foreground">
            {isXrayMode
              ? 'Upload a clear X-ray image for clinical analysis'
              : 'Follow the guidelines below for accurate AI analysis'}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="bg-white rounded-2xl shadow-xl border border-border p-8">
              <h3 className="text-xl mb-4">
                {isXrayMode ? 'X-ray Requirements' : 'Photo Guidelines'}
              </h3>

              {isXrayMode ? (
                <>
                  <div className="bg-gradient-to-br from-gray-800 to-gray-600 rounded-xl p-8 mb-6">
                    <svg viewBox="0 0 200 300" className="w-full h-64 text-white">
                      <rect x="50" y="20" width="100" height="260" rx="30" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.5" />
                      <line x1="100" y1="40" x2="100" y2="260" stroke="currentColor" strokeWidth="3" />
                      {[50, 80, 110, 140, 170, 200, 230].map((y, i) => (
                        <circle key={i} cx="100" cy={y} r="8" fill="currentColor" opacity="0.6" />
                      ))}
                      <text x="100" y="290" textAnchor="middle" className="text-xs" fill="currentColor">
                        X-ray view
                      </text>
                    </svg>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">Clear X-ray Image</p>
                        <p className="text-sm text-muted-foreground">Spine fully visible from neck to pelvis</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">Front or Side View</p>
                        <p className="text-sm text-muted-foreground">Either AP or lateral projection</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">Good Contrast</p>
                        <p className="text-sm text-muted-foreground">Vertebrae clearly distinguishable</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">Digital Format</p>
                        <p className="text-sm text-muted-foreground">JPG, PNG, or DICOM files accepted</p>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl p-8 mb-6">
                    <svg viewBox="0 0 200 300" className="w-full h-64">
                      <rect x="50" y="30" width="100" height="240" fill="#E5E7EB" rx="10" />
                      <circle cx="100" cy="60" r="20" fill="#9CA3AF" />
                      <line x1="100" y1="80" x2="100" y2="200" stroke="#2563EB" strokeWidth="3" />
                      <line x1="60" y1="110" x2="140" y2="110" stroke="#2563EB" strokeWidth="2" />
                      <line x1="60" y1="160" x2="140" y2="160" stroke="#06B6D4" strokeWidth="2" />
                      <text x="100" y="280" textAnchor="middle" className="text-xs" fill="#64748B">
                        Stand straight, back visible
                      </text>
                    </svg>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">Good Lighting</p>
                        <p className="text-sm text-muted-foreground">Ensure bright, even lighting</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">Full Back Visible</p>
                        <p className="text-sm text-muted-foreground">From neck to lower back</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">Stand Straight</p>
                        <p className="text-sm text-muted-foreground">Natural, relaxed posture</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">Clear Background</p>
                        <p className="text-sm text-muted-foreground">Plain wall works best</p>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className={`rounded-2xl shadow-xl border border-border p-8 ${isXrayMode ? 'bg-gradient-to-br from-gray-900 to-gray-700 text-white' : 'bg-white'}`}>
              <h3 className="text-xl mb-4">Upload Image</h3>

              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${
                  isDragging
                    ? isXrayMode
                      ? 'border-white bg-white/10'
                      : 'border-primary bg-primary/5'
                    : isXrayMode
                    ? 'border-gray-500 hover:border-gray-400'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                {!image ? (
                  <>
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${isXrayMode ? 'bg-white/10' : 'bg-primary/10'}`}>
                      <Upload className={`w-8 h-8 ${isXrayMode ? 'text-white' : 'text-primary'}`} />
                    </div>
                    <h4 className="mb-2">Drag and drop your image</h4>
                    <p className={`text-sm mb-4 ${isXrayMode ? 'text-gray-300' : 'text-muted-foreground'}`}>
                      or click to browse
                    </p>
                    <label className={`inline-block px-6 py-3 rounded-lg cursor-pointer transition-colors ${isXrayMode ? 'bg-white text-gray-900 hover:bg-gray-100' : 'bg-primary text-white hover:bg-primary/90'}`}>
                      Choose File
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileInput}
                        className="hidden"
                      />
                    </label>
                  </>
                ) : (
                  <>
                    <img
                      src={image}
                      alt={isXrayMode ? 'Uploaded X-ray' : 'Uploaded back'}
                      className={`max-h-64 mx-auto rounded-lg mb-4 ${isXrayMode ? 'border-2 border-gray-600' : ''}`}
                    />
                    <button
                      onClick={() => setImage(null)}
                      className={`text-sm hover:underline ${isXrayMode ? 'text-gray-300 hover:text-white' : 'text-muted-foreground hover:text-foreground'}`}
                    >
                      Remove and upload different image
                    </button>
                  </>
                )}
                  {/* decorative upload beam overlay */}
                  <UploadZoneBeam />
              </div>

              {image && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 space-y-3"
                >
                  {isXrayMode ? (
                    <>
                      <div className="flex items-center gap-3 p-4 bg-white/10 text-white rounded-lg">
                        <CheckCircle className="w-5 h-5 flex-shrink-0" />
                        <span className="text-sm font-semibold">Spine detected</span>
                      </div>
                      <div className="flex items-center gap-3 p-4 bg-white/10 text-white rounded-lg">
                        <CheckCircle className="w-5 h-5 flex-shrink-0" />
                        <span className="text-sm font-semibold">Image clarity good</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-3 p-4 bg-accent/10 text-accent rounded-lg">
                        <CheckCircle className="w-5 h-5 flex-shrink-0" />
                        <span className="text-sm font-semibold">Good lighting detected</span>
                      </div>
                      <div className="flex items-center gap-3 p-4 bg-accent/10 text-accent rounded-lg">
                        <CheckCircle className="w-5 h-5 flex-shrink-0" />
                        <span className="text-sm font-semibold">Full back visible</span>
                      </div>
                    </>
                  )}

                  <button
                    onClick={handleProcess}
                    className="w-full mt-6 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl hover:opacity-90 transition-all hover:scale-105 flex items-center justify-center gap-2"
                  >
                    <ImageIcon className="w-5 h-5" />
                    Run AI Detection
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-xl"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-blue-900 mb-1">Privacy Notice</p>
              <p className="text-sm text-blue-800">
                Your images are processed locally and not stored on our servers. This tool provides screening guidance only and should not replace professional medical diagnosis.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function ProcessingScreen({ mode }: { mode: DetectionMode }) {
  const [step, setStep] = useState(0);

  const xraySteps = [
    'Enhancing X-ray contrast',
    'Detecting vertebrae',
    'Measuring Cobb angle',
    'Generating clinical report',
  ];

  const photoSteps = [
    'Detecting body landmarks',
    'Analyzing shoulder alignment',
    'Estimating spinal curve',
    'Generating posture report',
  ];

  const steps = mode === 'xray' ? xraySteps : photoSteps;

  useState(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 1200);
    return () => clearInterval(interval);
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 flex items-center justify-center relative">
      <AIProcessingOverlay />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl shadow-2xl border border-border p-12 max-w-md w-full mx-4"
      >
        <div className="text-center mb-8">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"
          />
          <h3 className="text-2xl mb-2">Processing Image</h3>
          <p className="text-muted-foreground">Please wait while we analyze your scan</p>
        </div>

        <div className="space-y-4">
          {steps.map((stepText, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.3 }}
              className={`flex items-center gap-3 p-4 rounded-lg ${
                idx <= step ? 'bg-accent/10' : 'bg-gray-50'
              }`}
            >
              {idx < step ? (
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
              ) : idx === step ? (
                <Loader className="w-5 h-5 text-primary animate-spin flex-shrink-0" />
              ) : (
                <div className="w-5 h-5 border-2 border-gray-300 rounded-full flex-shrink-0" />
              )}
              <span className={idx <= step ? 'font-semibold' : 'text-muted-foreground'}>
                {stepText}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="mt-6">
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-secondary"
              initial={{ width: '0%' }}
              animate={{ width: `${((step + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
