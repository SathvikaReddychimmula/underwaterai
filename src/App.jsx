import React, { useState } from 'react';
import ImageUploader from './components/ImageUploader';
import QualityMetrics from './components/QualityMetrics';
import ThreatDetector from './components/ThreatDetector';
import ResultsPanel from './components/ResultsPanel';

const App = () => {
  const [originalImage, setOriginalImage] = useState('');
  const [originalFile, setOriginalFile] = useState(null);
  const [enhancementResult, setEnhancementResult] = useState(null);
  const [threats, setThreats] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleImageUpload = async (file) => {
    setIsProcessing(true);
    const imageUrl = URL.createObjectURL(file);
    setOriginalImage(imageUrl);
    setOriginalFile(file);

    // Simulated enhancement
    const result = await new Promise((resolve) =>
      setTimeout(() => resolve({ enhancedImageUrl: imageUrl, metrics: { psnr: 28.5, ssim: 0.88, uiqm: 3.5 }, processingTime: 350 }), 1000)
    );
    setEnhancementResult(result);
    setIsProcessing(false);
  };

  const handleThreatsDetected = (detectedThreats) => setThreats(detectedThreats);

  const resetDashboard = () => {
    setOriginalImage('');
    setOriginalFile(null);
    setEnhancementResult(null);
    setThreats([]);
    setIsProcessing(false);
  };

  return (
    <div className="min-h-screen p-4">
      <h1 className="text-2xl font-bold mb-4">Maritime Security AI System</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-6">
          <ImageUploader onImageUpload={handleImageUpload} isProcessing={isProcessing} />
          {enhancementResult && <QualityMetrics metrics={enhancementResult.metrics} processingTime={enhancementResult.processingTime} />}
          {(originalImage || enhancementResult) && <button onClick={resetDashboard}>Process New Image</button>}
        </div>

        <div className="space-y-6">
          {enhancementResult && originalFile && (
            <ResultsPanel
              originalImageUrl={originalImage}
              enhancedImageUrl={enhancementResult.enhancedImageUrl}
              fileName={originalFile.name}
            />
          )}
        </div>

        <div className="space-y-6">
          {enhancementResult && (
            <ThreatDetector imageUrl={enhancementResult.enhancedImageUrl} onThreatsDetected={handleThreatsDetected} />
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
