import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';

export function SurveyResult() {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);

  useEffect(() => {
    setTimeout(() => setShow(true), 300);
  }, []);

  const riskLevel = 'Moderate';
  const riskColor = riskLevel === 'Low' ? 'text-accent' : riskLevel === 'Moderate' ? 'text-yellow-500' : 'text-red-500';
  const riskBg = riskLevel === 'Low' ? 'bg-accent/10' : riskLevel === 'Moderate' ? 'bg-yellow-500/10' : 'bg-red-500/10';

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatePresence>
          {show && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl shadow-xl border border-border overflow-hidden"
            >
              <div className="p-8 text-center border-b border-border bg-gradient-to-br from-primary/5 to-secondary/5">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="inline-flex w-20 h-20 bg-accent rounded-full items-center justify-center mb-4"
                >
                  <CheckCircle2 className="w-10 h-10 text-white" />
                </motion.div>
                <h2 className="text-3xl mb-2">Survey Complete!</h2>
                <p className="text-muted-foreground">
                  Thank you for completing the screening survey
                </p>
              </div>

              <div className="p-8">
                <div className={`p-6 rounded-2xl ${riskBg} mb-8`}>
                  <div className="flex items-center gap-3 mb-3">
                    <AlertCircle className={`w-6 h-6 ${riskColor}`} />
                    <h3 className="text-xl">Pre-Screen Risk Estimate</h3>
                  </div>
                  <div className={`text-4xl font-bold ${riskColor} mb-2`}>
                    {riskLevel} Risk
                  </div>
                  <p className="text-muted-foreground">
                    Based on your responses, we recommend proceeding with image analysis for a more accurate assessment.
                  </p>
                </div>

                <div className="space-y-4 mb-8">
                  <h4 className="font-semibold">Key Observations:</h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                      <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <p className="text-sm">Your posture assessment indicates some asymmetry</p>
                    </div>
                    <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                      <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <p className="text-sm">Occasional back discomfort reported</p>
                    </div>
                    <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                      <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <p className="text-sm">Visual self-check shows minor irregularities</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-blue-50 rounded-2xl border border-blue-200 mb-8">
                  <h4 className="font-semibold mb-2">Next Step</h4>
                  <p className="text-sm text-muted-foreground">
                    Upload a back image for AI-powered analysis to get a detailed assessment of your spinal curvature.
                  </p>
                </div>

                <button
                  onClick={() => navigate('/mode')}
                  className="w-full px-8 py-4 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all hover:scale-105 flex items-center justify-center gap-2"
                >
                  Continue to Image Upload
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function AnimatePresence({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
