import React, { useState } from 'react';
import { motion } from 'framer-motion';
import UploadBox from './UploadBox';

const options = [
  {
    id: 'xray',
    title: 'X-Ray Scan',
    description: 'Upload your scoliosis X-ray for AI analysis',
    badge: 'Recommended',
    features: ['Precise measurement', 'Professional diagnosis', 'Detailed report'],
    image: '🩻', // placeholder
    checklist: ['Clear X-ray image', 'Frontal view', 'High resolution', 'No artifacts'],
  },
  {
    id: 'photo',
    title: 'Body Photo',
    description: 'Take a photo of your posture for initial screening',
    badge: 'Quick Check',
    features: ['Easy to do at home', 'Preliminary assessment', 'No radiation'],
    image: '📸',
    checklist: ['Stand straight', 'Full body visible', 'Good lighting', 'Neutral background'],
  },
];

function UploadChoice() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-medium text-center text-medical-blue mb-8">Choose Upload Type</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {options.map((option) => (
          <motion.div
            key={option.id}
            whileHover={{ scale: 1.02, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className={`bg-white rounded-lg shadow-lg p-6 cursor-pointer border-2 ${
              selected === option.id ? 'border-medical-blue shadow-xl' : 'border-gray-200'
            }`}
            onClick={() => setSelected(option.id)}
          >
            <div className="text-center mb-4">
              <div className="text-6xl mb-2">{option.image}</div>
              <h3 className="text-xl font-medium text-medical-blue">{option.title}</h3>
              <p className="text-gray-600">{option.description}</p>
              <span className="inline-block bg-cyan text-white px-2 py-1 rounded-full text-sm mt-2">
                {option.badge}
              </span>
            </div>
            <ul className="mb-4">
              {option.features.map((feature, index) => (
                <li key={index} className="flex items-center text-sm text-gray-700">
                  <span className="text-green mr-2">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
            <button
              className={`w-full py-2 rounded-md transition-colors ${
                selected === option.id
                  ? 'bg-medical-blue text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {selected === option.id ? 'Selected' : 'Select'}
            </button>
          </motion.div>
        ))}
      </div>
      {selected && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8"
        >
          <UploadBox type={selected} checklist={options.find(o => o.id === selected).checklist} />
        </motion.div>
      )}
    </div>
  );
}

export default UploadChoice;