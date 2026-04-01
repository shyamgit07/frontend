import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import ProgressBar from './ProgressBar';

const steps = [
  {
    title: 'Personal Information',
    description: 'Tell us a bit about yourself',
    illustration: '👤', // placeholder, in real use vector images
    fields: [
      { name: 'age', label: 'Age', type: 'number', required: true },
      { name: 'gender', label: 'Gender', type: 'select', options: ['Male', 'Female', 'Other'], required: true },
    ],
  },
  {
    title: 'Symptoms',
    description: 'Do you experience any of these?',
    illustration: '🤕',
    fields: [
      { name: 'backPain', label: 'Back Pain', type: 'checkbox' },
      { name: 'shoulderUneven', label: 'Uneven Shoulders', type: 'checkbox' },
      { name: 'hipImbalance', label: 'Hip Imbalance', type: 'checkbox' },
    ],
  },
  {
    title: 'Posture Check',
    description: 'How would you describe your posture?',
    illustration: '🧍',
    fields: [
      { name: 'posture', label: 'Posture Type', type: 'radio', options: ['Good', 'Poor', 'Forward Bend'], required: true },
    ],
  },
];

function SurveyWizard({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const onSubmit = (data) => {
    console.log(data);
    nextStep();
  };

  const step = steps[currentStep];

  return (
    <div className="max-w-2xl mx-auto">
      <ProgressBar current={currentStep + 1} total={steps.length} />
      <motion.div
        key={currentStep}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-lg shadow-lg p-6 mt-6"
      >
        <div className="text-center mb-6">
          <div className="text-6xl mb-4">{step.illustration}</div>
          <h2 className="text-2xl font-medium text-medical-blue">{step.title}</h2>
          <p className="text-gray-600">{step.description}</p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          {step.fields.map((field) => (
            <div key={field.name} className="mb-4">
              <label className="block text-sm font-medium text-gray-700">{field.label}</label>
              {field.type === 'number' && (
                <input
                  {...register(field.name, { required: field.required })}
                  type="number"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-medical-blue focus:ring-medical-blue"
                />
              )}
              {field.type === 'select' && (
                <select
                  {...register(field.name, { required: field.required })}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-medical-blue focus:ring-medical-blue"
                >
                  <option value="">Select...</option>
                  {field.options.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              )}
              {field.type === 'checkbox' && (
                <input
                  {...register(field.name)}
                  type="checkbox"
                  className="mt-1"
                />
              )}
              {field.type === 'radio' && (
                <div className="mt-1">
                  {field.options.map((opt) => (
                    <div key={opt}>
                      <input
                        {...register(field.name, { required: field.required })}
                        type="radio"
                        value={opt}
                        className="mr-2"
                      />
                      <label>{opt}</label>
                    </div>
                  ))}
                </div>
              )}
              {errors[field.name] && <span className="text-soft-red text-sm">This field is required</span>}
            </div>
          ))}
          <div className="flex justify-between mt-6">
            <button
              type="button"
              onClick={prevStep}
              disabled={currentStep === 0}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md disabled:opacity-50"
            >
              Back
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-medical-blue text-white rounded-md hover:bg-blue-700"
            >
              {currentStep === steps.length - 1 ? 'Complete' : 'Next'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

export default SurveyWizard;