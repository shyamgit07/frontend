import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router';

type FormData = {
  age: string;
  gender: string;
  height: string;
  weight: string;
  backPain: string;
  muscleFatigue: string;
  clothesFit: string;
  posture: string;
  unevenShoulders: string;
  unevenHips: string;
  headTilt: string;
  forwardBend: string;
  doctorMentioned: string;
  familyHistory: string;
  exercise: string;
  screenTime: string;
};

export function Survey() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    age: '',
    gender: '',
    height: '',
    weight: '',
    backPain: '',
    muscleFatigue: '',
    clothesFit: '',
    posture: '',
    unevenShoulders: '',
    unevenHips: '',
    headTilt: '',
    forwardBend: '',
    doctorMentioned: '',
    familyHistory: '',
    exercise: '',
    screenTime: '',
  });

  const totalSections = 4;
  const progress = ((step + 1) / totalSections) * 100;

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (step < totalSections - 1) {
      setStep(step + 1);
    } else {
      navigate('/survey/result', { state: { formData } });
    }
  };

  const prevStep = () => {
    if (step > 0) setStep(step - 1);
  };

  const renderSection = () => {
    switch (step) {
      case 0:
        return (
          <BasicInfo formData={formData} updateField={updateField} />
        );
      case 1:
        return (
          <Symptoms formData={formData} updateField={updateField} />
        );
      case 2:
        return (
          <VisualCheck formData={formData} updateField={updateField} />
        );
      case 3:
        return (
          <MedicalHistory formData={formData} updateField={updateField} />
        );
      default:
        return null;
    }
  };

  const canProceed = () => {
    switch (step) {
      case 0:
        return formData.age && formData.height && formData.weight;
      case 1:
        return formData.backPain && formData.muscleFatigue && formData.clothesFit && formData.posture;
      case 2:
        return formData.unevenShoulders && formData.unevenHips && formData.headTilt && formData.forwardBend;
      case 3:
        return formData.doctorMentioned && formData.familyHistory && formData.exercise && formData.screenTime;
      default:
        return false;
    }
  };

  const getIllustration = () => {
    switch (step) {
      case 0:
        return <BasicInfoIllustration />;
      case 1:
        return <SymptomsIllustration />;
      case 2:
        return <VisualCheckIllustration />;
      case 3:
        return <MedicalHistoryIllustration />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl border border-border overflow-hidden"
        >
          <div className="p-8 border-b border-border">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl">Screening Survey</h2>
              <span className="text-sm text-muted-foreground">
                Step {step + 1} of {totalSections}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-secondary"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={`illustration-${step}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex items-center justify-center"
              >
                {getIllustration()}
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {renderSection()}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="p-8 border-t border-border flex justify-between">
            <button
              onClick={prevStep}
              disabled={step === 0}
              className={`px-6 py-3 rounded-lg flex items-center gap-2 transition-colors ${
                step === 0
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-100 text-foreground hover:bg-gray-200'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
              Back
            </button>
            <button
              onClick={nextStep}
              disabled={!canProceed()}
              className={`px-6 py-3 rounded-lg flex items-center gap-2 transition-all ${
                canProceed()
                  ? 'bg-primary text-white hover:bg-primary/90 hover:scale-105'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              {step === totalSections - 1 ? 'Complete' : 'Next'}
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function BasicInfo({ formData, updateField }: { formData: FormData; updateField: (field: keyof FormData, value: string) => void }) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl mb-6">Basic Information</h3>
      </div>

      <div>
        <label className="block mb-2">Age Group *</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {['Under 12', '12-18', '19-30', '31+'].map((option) => (
            <button
              key={option}
              onClick={() => updateField('age', option)}
              className={`p-3 rounded-lg border-2 transition-all ${
                formData.age === option
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block mb-2">Gender (Optional)</label>
        <div className="grid grid-cols-3 gap-3">
          {['Male', 'Female', 'Other'].map((option) => (
            <button
              key={option}
              onClick={() => updateField('gender', option)}
              className={`p-3 rounded-lg border-2 transition-all ${
                formData.gender === option
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block mb-2">Height (cm) *</label>
          <input
            type="number"
            value={formData.height}
            onChange={(e) => updateField('height', e.target.value)}
            placeholder="e.g., 165"
            className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <div>
          <label className="block mb-2">Weight (kg) *</label>
          <input
            type="number"
            value={formData.weight}
            onChange={(e) => updateField('weight', e.target.value)}
            placeholder="e.g., 60"
            className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>
    </div>
  );
}

function Symptoms({ formData, updateField }: { formData: FormData; updateField: (field: keyof FormData, value: string) => void }) {
  const questions = [
    { field: 'backPain' as keyof FormData, label: 'Back pain frequency', options: ['Never', 'Rarely', 'Sometimes', 'Often'] },
    { field: 'muscleFatigue' as keyof FormData, label: 'Experience muscle fatigue?', options: ['Yes', 'No', 'Not Sure'] },
    { field: 'clothesFit' as keyof FormData, label: 'Do clothes fit unevenly?', options: ['Yes', 'No', 'Not Sure'] },
    { field: 'posture' as keyof FormData, label: 'Poor sitting posture?', options: ['Yes', 'No', 'Not Sure'] },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl mb-6">Symptoms</h3>
      </div>

      {questions.map((q) => (
        <div key={q.field}>
          <label className="block mb-3">{q.label} *</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {q.options.map((option) => (
              <button
                key={option}
                onClick={() => updateField(q.field, option)}
                className={`p-3 rounded-lg border-2 transition-all ${
                  formData[q.field] === option
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function VisualCheck({ formData, updateField }: { formData: FormData; updateField: (field: keyof FormData, value: string) => void }) {
  const questions = [
    { field: 'unevenShoulders' as keyof FormData, label: 'Uneven shoulders?' },
    { field: 'unevenHips' as keyof FormData, label: 'Uneven hips?' },
    { field: 'headTilt' as keyof FormData, label: 'Head tilt to one side?' },
    { field: 'forwardBend' as keyof FormData, label: 'Back uneven when bending forward?' },
  ];

  const options = ['Yes', 'No', 'Not Sure'];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl mb-6">Visual Self-Check</h3>
        <p className="text-muted-foreground">Stand in front of a mirror and observe your posture</p>
      </div>

      {questions.map((q) => (
        <div key={q.field}>
          <label className="block mb-3">{q.label} *</label>
          <div className="grid grid-cols-3 gap-3">
            {options.map((option) => (
              <button
                key={option}
                onClick={() => updateField(q.field, option)}
                className={`p-3 rounded-lg border-2 transition-all ${
                  formData[q.field] === option
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function MedicalHistory({ formData, updateField }: { formData: FormData; updateField: (field: keyof FormData, value: string) => void }) {
  const questions = [
    { field: 'doctorMentioned' as keyof FormData, label: 'Has a doctor mentioned scoliosis?', options: ['Yes', 'No', 'Not Sure'] },
    { field: 'familyHistory' as keyof FormData, label: 'Family history of scoliosis?', options: ['Yes', 'No', 'Not Sure'] },
    { field: 'exercise' as keyof FormData, label: 'Exercise frequency', options: ['Daily', 'Weekly', 'Monthly', 'Rarely'] },
    { field: 'screenTime' as keyof FormData, label: 'Daily screen time', options: ['< 2 hrs', '2-4 hrs', '4-6 hrs', '6+ hrs'] },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl mb-6">Medical History</h3>
      </div>

      {questions.map((q) => (
        <div key={q.field}>
          <label className="block mb-3">{q.label} *</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {q.options.map((option) => (
              <button
                key={option}
                onClick={() => updateField(q.field, option)}
                className={`p-3 rounded-lg border-2 transition-all ${
                  formData[q.field] === option
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function BasicInfoIllustration() {
  return (
    <div className="flex flex-col items-center justify-center p-8">
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        <svg viewBox="0 0 200 300" className="w-64 h-80">
          <ellipse cx="100" cy="50" rx="30" ry="35" fill="#2563EB" opacity="0.2" />
          <circle cx="100" cy="40" r="25" fill="#2563EB" />
          <rect x="85" y="65" width="30" height="50" rx="15" fill="#06B6D4" />
          <rect x="70" y="115" width="15" height="60" rx="8" fill="#06B6D4" />
          <rect x="115" y="115" width="15" height="60" rx="8" fill="#06B6D4" />
          <rect x="85" y="115" width="30" height="80" rx="15" fill="#10B981" />
          <rect x="75" y="195" width="15" height="70" rx="8" fill="#10B981" />
          <rect x="110" y="195" width="15" height="70" rx="8" fill="#10B981" />
        </svg>
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center text-lg text-muted-foreground mt-4"
      >
        Tell us about yourself
      </motion.p>
    </div>
  );
}

function SymptomsIllustration() {
  return (
    <div className="flex flex-col items-center justify-center p-8">
      <motion.div className="relative">
        <svg viewBox="0 0 200 300" className="w-64 h-80">
          <circle cx="100" cy="40" r="25" fill="#9CA3AF" />
          <rect x="85" y="65" width="30" height="50" rx="15" fill="#D1D5DB" />
          <rect x="85" y="115" width="30" height="80" rx="15" fill="#D1D5DB" />
          <motion.ellipse
            cx="100"
            cy="140"
            rx="35"
            ry="30"
            fill="#EF4444"
            opacity="0.3"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.circle
            cx="100"
            cy="140"
            r="20"
            stroke="#EF4444"
            strokeWidth="2"
            fill="none"
            animate={{ scale: [1, 1.3, 1], opacity: [0.8, 0, 0.8] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <rect x="75" y="195" width="15" height="70" rx="8" fill="#D1D5DB" />
          <rect x="110" y="195" width="15" height="70" rx="8" fill="#D1D5DB" />
        </svg>
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center text-lg text-muted-foreground mt-4"
      >
        Assess your symptoms
      </motion.p>
    </div>
  );
}

function VisualCheckIllustration() {
  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className="grid grid-cols-2 gap-8">
        <div className="text-center">
          <svg viewBox="0 0 100 200" className="w-32 h-64">
            <circle cx="50" cy="25" r="15" fill="#10B981" opacity="0.3" />
            <motion.line
              x1="50"
              y1="40"
              x2="50"
              y2="150"
              stroke="#10B981"
              strokeWidth="4"
              strokeLinecap="round"
              animate={{ opacity: [1, 0.6, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            {[40, 70, 100, 130].map((y, i) => (
              <circle key={i} cx="50" cy={y} r="3" fill="#10B981" />
            ))}
          </svg>
          <p className="text-sm text-accent mt-2">Normal</p>
        </div>
        <div className="text-center">
          <svg viewBox="0 0 100 200" className="w-32 h-64">
            <circle cx="50" cy="25" r="15" fill="#EF4444" opacity="0.3" />
            <motion.path
              d="M 50 40 Q 60 70, 45 100 Q 30 130, 50 150"
              stroke="#EF4444"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
              animate={{ opacity: [1, 0.6, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            />
            {[
              [50, 40],
              [56, 70],
              [45, 100],
              [40, 130],
            ].map((pos, i) => (
              <circle key={i} cx={pos[0]} cy={pos[1]} r="3" fill="#EF4444" />
            ))}
          </svg>
          <p className="text-sm text-red-500 mt-2">Curved</p>
        </div>
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center text-lg text-muted-foreground mt-6"
      >
        Check your posture in the mirror
      </motion.p>
    </div>
  );
}

function MedicalHistoryIllustration() {
  return (
    <div className="flex flex-col items-center justify-center p-8">
      <motion.div className="relative">
        <svg viewBox="0 0 200 300" className="w-64 h-80">
          <circle cx="100" cy="50" r="25" fill="#2563EB" />
          <rect x="85" y="75" width="30" height="40" rx="15" fill="#06B6D4" />
          <polygon points="70,100 80,115 60,115" fill="#E5E7EB" />
          <polygon points="130,100 120,115 140,115" fill="#E5E7EB" />
          <rect x="85" y="115" width="30" height="60" rx="15" fill="#10B981" />
          <rect x="50" y="200" width="100" height="70" rx="10" fill="#F3F4F6" stroke="#2563EB" strokeWidth="2" />
          <motion.g
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <line x1="65" y1="220" x2="135" y2="220" stroke="#2563EB" strokeWidth="2" />
            <line x1="65" y1="235" x2="120" y2="235" stroke="#06B6D4" strokeWidth="2" />
            <line x1="65" y1="250" x2="125" y2="250" stroke="#06B6D4" strokeWidth="2" />
          </motion.g>
          <motion.circle
            cx="75"
            cy="190"
            r="4"
            fill="#10B981"
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
          />
          <motion.circle
            cx="100"
            cy="185"
            r="4"
            fill="#06B6D4"
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
          />
          <motion.circle
            cx="125"
            cy="190"
            r="4"
            fill="#2563EB"
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
          />
        </svg>
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center text-lg text-muted-foreground mt-4"
      >
        Your medical background
      </motion.p>
    </div>
  );
}
