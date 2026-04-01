import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { motion } from 'motion/react';
import { AlertTriangle, TrendingUp, Download, Save, Scan, CheckCircle2, Activity, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { toast } from 'sonner';
import CobbAngleMeter from '@/components/animations/CobbAngleMeter';
import type { DetectionMode } from './DetectionMode';

export function Result() {
  const navigate = useNavigate();
  const location = useLocation();
  const mode = (location.state?.mode as DetectionMode) || 'photo';
  const [saved, setSaved] = useState(false);

  const isXrayMode = mode === 'xray';

  const handleSave = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
    setSaved(true);
    toast.success('Report saved successfully!');
  };

  const handleDownload = () => {
    toast.success('Report downloaded!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-accent rounded-full mb-4">
            <CheckCircle2 className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl lg:text-5xl mb-4">Analysis Complete</h2>
          <p className="text-lg text-muted-foreground">
            Here are your AI-generated results
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="bg-white rounded-2xl shadow-xl border border-border p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl">Detection Results</h3>
                <div className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-lg font-semibold">
                  Moderate Risk
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-6 mb-8">
                <div className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl">
                  <div className="flex items-center gap-2 mb-2 text-primary">
                    <Activity className="w-5 h-5" />
                    <span className="text-sm font-semibold">
                      {isXrayMode ? 'Cobb Angle' : 'Curve Angle'}
                    </span>
                  </div>
                  <div className="text-3xl font-bold text-primary">18°</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {isXrayMode ? 'Measured curvature' : 'Estimated curvature'}
                  </p>
                </div>

                <div className="p-6 bg-gradient-to-br from-yellow-100 to-yellow-50 rounded-xl">
                  <div className="flex items-center gap-2 mb-2 text-yellow-700">
                    <AlertTriangle className="w-5 h-5" />
                    <span className="text-sm font-semibold">
                      {isXrayMode ? 'Severity Level' : 'Risk Level'}
                    </span>
                  </div>
                  <div className="text-3xl font-bold text-yellow-700">Medium</div>
                  <p className="text-xs text-muted-foreground mt-1">Requires monitoring</p>
                </div>

                <div className="p-6 bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-xl">
                  <div className="flex items-center gap-2 mb-2 text-secondary">
                    <TrendingUp className="w-5 h-5" />
                    <span className="text-sm font-semibold">
                      {isXrayMode ? 'Detection Score' : 'Posture Score'}
                    </span>
                  </div>
                  <div className="text-3xl font-bold text-secondary">
                    {isXrayMode ? '92%' : '73/100'}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {isXrayMode ? 'Analysis accuracy' : 'Overall posture'}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold">Key Findings</h4>
                <div className="grid gap-4">
                  {isXrayMode ? (
                    <>
                      <div className="flex items-start gap-3 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-yellow-900">Thoracic Curve Detected</p>
                          <p className="text-sm text-yellow-800 mt-1">
                            Right thoracic curve measuring 18° (Cobb angle) at T7-T10 level
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-yellow-900">Vertebral Rotation Present</p>
                          <p className="text-sm text-yellow-800 mt-1">
                            Mild vertebral rotation detected at the apex of the curve
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-blue-900">Clinical Note</p>
                          <p className="text-sm text-blue-800 mt-1">
                            Curve is within moderate range. Professional follow-up recommended for monitoring
                          </p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-start gap-3 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-yellow-900">Shoulder Imbalance Detected</p>
                          <p className="text-sm text-yellow-800 mt-1">
                            Right shoulder appears 2.3cm higher than left shoulder
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-yellow-900">Hip Asymmetry Detected</p>
                          <p className="text-sm text-yellow-800 mt-1">
                            Left hip appears slightly elevated, suggesting possible pelvic tilt
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-blue-900">Overall Posture</p>
                          <p className="text-sm text-blue-800 mt-1">
                            Good standing posture with minor corrections needed
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-xl border border-border p-8">
              <h3 className="text-2xl mb-6">Visual Analysis</h3>
              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-xl p-8 flex items-center justify-center flex-col gap-6">
                <CobbAngleMeter angle={18} />
                <svg viewBox="0 0 300 400" className="w-full max-w-md">
                  <defs>
                    <linearGradient id="spineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#2563EB" />
                      <stop offset="50%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="#10B981" />
                    </linearGradient>
                  </defs>

                  <motion.path
                    d="M 150 50 Q 140 100, 155 150 Q 170 200, 150 250 Q 135 300, 150 350"
                    stroke="url(#spineGradient)"
                    strokeWidth="6"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                  />

                  <line x1="120" y1="80" x2="180" y2="85" stroke="#EF4444" strokeWidth="2" opacity="0.6" />
                  <line x1="120" y1="180" x2="180" y2="180" stroke="#10B981" strokeWidth="2" opacity="0.6" />

                  {[50, 100, 150, 200, 250, 300, 350].map((y, i) => (
                    <motion.circle
                      key={i}
                      cx={i === 1 ? 140 : i === 3 ? 170 : 150}
                      cy={y}
                      r="5"
                      fill={i === 1 || i === 3 ? '#F59E0B' : '#2563EB'}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.1, type: 'spring' }}
                    />
                  ))}

                  <text x="200" y="85" className="text-xs" fill="#EF4444">
                    Shoulder imbalance
                  </text>
                  <text x="200" y="205" className="text-xs" fill="#F59E0B">
                    Curve apex: 18°
                  </text>
                </svg>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-2xl shadow-xl border border-border p-6">
              <h4 className="font-semibold mb-4">Recommendations</h4>
              <div className="space-y-4">
                <div className="p-4 bg-primary/5 rounded-lg">
                  <p className="font-semibold mb-2">👨‍⚕️ Consult a Doctor</p>
                  <p className="text-sm text-muted-foreground">
                    Schedule an appointment with an orthopedic specialist for professional evaluation
                  </p>
                </div>

                <div className="p-4 bg-accent/10 rounded-lg">
                  <p className="font-semibold mb-2">🧘 Posture Exercises</p>
                  <p className="text-sm text-muted-foreground">
                    Daily stretching and core strengthening exercises can help
                  </p>
                </div>

                <div className="p-4 bg-secondary/10 rounded-lg">
                  <p className="font-semibold mb-2">📊 Regular Monitoring</p>
                  <p className="text-sm text-muted-foreground">
                    Track changes over time with monthly screenings
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl border border-border p-6">
              <h4 className="font-semibold mb-4">Exercise Tips</h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                  <span>Cat-cow stretches (2x daily)</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                  <span>Plank holds (30 seconds)</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                  <span>Bird-dog exercise</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                  <span>Standing back extensions</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                  <span>Hip flexor stretches</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={handleSave}
                disabled={saved}
                className={`w-full px-6 py-3 rounded-xl transition-all flex items-center justify-center gap-2 ${
                  saved
                    ? 'bg-accent text-white'
                    : 'bg-primary text-white hover:bg-primary/90 hover:scale-105'
                }`}
              >
                {saved ? <CheckCircle2 className="w-5 h-5" /> : <Save className="w-5 h-5" />}
                {saved ? 'Report Saved' : 'Save Report'}
              </button>

              <button
                onClick={handleDownload}
                className="w-full px-6 py-3 bg-secondary text-white rounded-xl hover:bg-secondary/90 transition-all hover:scale-105 flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download PDF
              </button>

              <button
                onClick={() => navigate('/mode')}
                className="w-full px-6 py-3 border-2 border-primary text-primary rounded-xl hover:bg-primary/5 transition-colors flex items-center justify-center gap-2"
              >
                <Scan className="w-5 h-5" />
                Scan Another Image
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="p-6 bg-red-50 border border-red-200 rounded-xl"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-red-900 mb-1">Important Medical Disclaimer</p>
              <p className="text-sm text-red-800">
                This AI screening tool is for educational and preliminary assessment purposes only. It does not replace professional medical diagnosis. Please consult with a qualified healthcare provider for accurate diagnosis and treatment recommendations.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
