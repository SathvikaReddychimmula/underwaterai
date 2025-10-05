import React, { useState, useEffect, useRef } from 'react';

const getThreatColor = (type) => ({
  submarine: '#ef4444',
  mine: '#f97316',
  drone: '#eab308',
  diver: '#22c55e',
  unknown: '#8b5cf6'
}[type] || '#000');

const getThreatIcon = (type) => ({
  submarine: '🚢',
  mine: '💣',
  drone: '🚁',
  diver: '🤿',
  unknown: '❓'
}[type] || '❓');

const ThreatDetector = ({ imageUrl, onThreatsDetected }) => {
  const [threats, setThreats] = useState([]);
  const [isDetecting, setIsDetecting] = useState(false);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (imageUrl) performThreatDetection();
  }, [imageUrl]);

  const detectThreats = async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const threatTypes = ['submarine', 'mine', 'drone', 'diver', 'unknown'];
        const numThreats = Math.floor(Math.random() * 3) + 1;
        const results = [];
        for (let i = 0; i < numThreats; i++) {
          const type = threatTypes[Math.floor(Math.random() * threatTypes.length)];
          const confidence = 0.6 + Math.random() * 0.35;
          results.push({ type, confidence, bbox: { x: Math.random() * 0.6, y: Math.random() * 0.6, width: 0.1 + Math.random() * 0.2, height: 0.1 + Math.random() * 0.2 } });
        }
        resolve(results);
      }, 1500);
    });
  };

  const performThreatDetection = async () => {
    setIsDetecting(true);
    const detected = await detectThreats();
    setThreats(detected);
    onThreatsDetected(detected);
    drawBoundingBoxes(detected);
    setIsDetecting(false);
  };

  const drawBoundingBoxes = (detected) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      detected.forEach((threat) => {
        const { x, y, width, height } = threat.bbox;
        ctx.strokeStyle = getThreatColor(threat.type);
        ctx.lineWidth = 3;
        ctx.strokeRect(x * canvas.width, y * canvas.height, width * canvas.width, height * canvas.height);
      });
    };
    img.src = imageUrl;
  };

  return <canvas ref={canvasRef} style={{ maxWidth: '100%', border: '1px solid black', height: '300px' }} />;
};

export default ThreatDetector;
