import React, { useState } from 'react';
import axios from 'axios';

function UploadBox({ type, checklist }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      setFile(droppedFile);
    }
  };

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);

    try {
      const response = await axios.post('/api/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      console.log('Upload successful:', response.data);
      setUploaded(true);
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-medium text-medical-blue mb-4">Upload Your {type === 'xray' ? 'X-Ray' : 'Photo'}</h3>
      <div className="mb-4">
        <h4 className="font-medium mb-2">Checklist:</h4>
        <ul>
          {checklist.map((item, index) => (
            <li key={index} className="flex items-center text-sm text-gray-700 mb-1">
              <span className="text-green mr-2">✓</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div
        className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-medical-blue transition-colors"
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
      >
        <input
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
          id="file-upload"
        />
        <label htmlFor="file-upload" className="cursor-pointer">
          {file ? (
            <div>
              <p className="text-medical-blue font-medium">{file.name}</p>
              <p className="text-gray-600">Click to change file</p>
            </div>
          ) : (
            <div>
              <p className="text-gray-600">Drag and drop your file here, or click to select</p>
            </div>
          )}
        </label>
      </div>
      {file && (
        <button
          onClick={handleUpload}
          disabled={uploading}
          className="w-full mt-4 py-2 bg-medical-blue text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
        >
          {uploading ? 'Uploading...' : 'Upload and Analyze'}
        </button>
      )}
      {uploaded && (
        <p className="text-green mt-2">Upload successful! Analysis in progress...</p>
      )}
    </div>
  );
}

export default UploadBox;