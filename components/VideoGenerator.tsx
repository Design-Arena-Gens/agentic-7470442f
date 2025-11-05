'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface VideoScene {
  text: string;
  duration: number;
  style: string;
}

export default function VideoGenerator() {
  const [inputText, setInputText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [currentScene, setCurrentScene] = useState(0);
  const [scenes, setScenes] = useState<VideoScene[]>([]);
  const [selectedStyle, setSelectedStyle] = useState('modern');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const styles = [
    { id: 'modern', name: 'Modern', gradient: 'from-blue-500 to-purple-600' },
    { id: 'neon', name: 'Neon', gradient: 'from-pink-500 to-yellow-500' },
    { id: 'nature', name: 'Nature', gradient: 'from-green-400 to-blue-500' },
    { id: 'sunset', name: 'Sunset', gradient: 'from-orange-500 to-red-600' },
  ];

  const generateVideo = async () => {
    if (!inputText.trim()) return;

    setIsGenerating(true);
    setVideoReady(false);

    // Split text into scenes (by sentences or newlines)
    const sentences = inputText
      .split(/[.!?]\s+|\n+/)
      .filter(s => s.trim().length > 0)
      .map(text => ({
        text: text.trim(),
        duration: Math.max(3, text.length / 20), // Duration based on text length
        style: selectedStyle
      }));

    setScenes(sentences);

    // Simulate generation time
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsGenerating(false);
    setVideoReady(true);
    setCurrentScene(0);
  };

  const playVideo = () => {
    if (scenes.length === 0) return;
    setCurrentScene(0);
    playScene(0);
  };

  const playScene = (index: number) => {
    if (index >= scenes.length) {
      setCurrentScene(0);
      return;
    }

    setCurrentScene(index);

    const timeout = setTimeout(() => {
      playScene(index + 1);
    }, scenes[index].duration * 1000);

    return () => clearTimeout(timeout);
  };

  const downloadVideo = () => {
    if (!canvasRef.current) return;

    // Create a simple canvas-based video frame
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = 1920;
    canvas.height = 1080;

    // Draw current scene
    const scene = scenes[currentScene];
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);

    switch (scene.style) {
      case 'modern':
        gradient.addColorStop(0, '#3b82f6');
        gradient.addColorStop(1, '#9333ea');
        break;
      case 'neon':
        gradient.addColorStop(0, '#ec4899');
        gradient.addColorStop(1, '#eab308');
        break;
      case 'nature':
        gradient.addColorStop(0, '#4ade80');
        gradient.addColorStop(1, '#3b82f6');
        break;
      case 'sunset':
        gradient.addColorStop(0, '#f97316');
        gradient.addColorStop(1, '#dc2626');
        break;
    }

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw text
    ctx.fillStyle = 'white';
    ctx.font = 'bold 80px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const words = scene.text.split(' ');
    let line = '';
    let y = canvas.height / 2 - 100;

    words.forEach((word, i) => {
      const testLine = line + word + ' ';
      const metrics = ctx.measureText(testLine);

      if (metrics.width > canvas.width - 200 && i > 0) {
        ctx.fillText(line, canvas.width / 2, y);
        line = word + ' ';
        y += 100;
      } else {
        line = testLine;
      }
    });
    ctx.fillText(line, canvas.width / 2, y);

    // Convert to image
    canvas.toBlob((blob) => {
      if (blob) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `video-frame-${currentScene + 1}.png`;
        a.click();
        URL.revokeObjectURL(url);
      }
    });
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      {/* Input Section */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-2xl"
      >
        <h2 className="text-2xl font-bold text-white mb-4">Input Text</h2>

        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Enter your text here... Each sentence will become a scene in your video."
          className="w-full h-48 p-4 rounded-lg bg-white/20 text-white placeholder-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 resize-none"
        />

        <div className="mt-6">
          <h3 className="text-lg font-semibold text-white mb-3">Choose Style</h3>
          <div className="grid grid-cols-2 gap-3">
            {styles.map((style) => (
              <button
                key={style.id}
                onClick={() => setSelectedStyle(style.id)}
                className={`p-4 rounded-lg bg-gradient-to-r ${style.gradient} transition-all ${
                  selectedStyle === style.id
                    ? 'ring-4 ring-white scale-105'
                    : 'opacity-60 hover:opacity-100'
                }`}
              >
                <span className="text-white font-semibold">{style.name}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={generateVideo}
          disabled={isGenerating || !inputText.trim()}
          className="mt-6 w-full py-4 px-6 bg-white text-purple-600 font-bold rounded-lg hover:bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
        >
          {isGenerating ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-purple-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating...
            </span>
          ) : (
            'Generate Video'
          )}
        </button>
      </motion.div>

      {/* Video Preview Section */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-2xl"
      >
        <h2 className="text-2xl font-bold text-white mb-4">Video Preview</h2>

        <div className="aspect-video bg-black/30 rounded-lg overflow-hidden mb-4 relative">
          <AnimatePresence mode="wait">
            {videoReady && scenes.length > 0 ? (
              <motion.div
                key={currentScene}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.2 }}
                transition={{ duration: 0.5 }}
                className={`w-full h-full flex items-center justify-center p-8 bg-gradient-to-br ${
                  styles.find(s => s.id === scenes[currentScene].style)?.gradient
                }`}
              >
                <motion.p
                  initial={{ y: 20 }}
                  animate={{ y: 0 }}
                  className="text-white text-2xl md:text-4xl font-bold text-center"
                >
                  {scenes[currentScene].text}
                </motion.p>
              </motion.div>
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <p className="text-white/60 text-lg">
                  {isGenerating ? 'Generating your video...' : 'Your video will appear here'}
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>

        {videoReady && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between text-white mb-2">
              <span>Scene {currentScene + 1} of {scenes.length}</span>
              <span>{scenes[currentScene].duration.toFixed(1)}s</span>
            </div>

            <div className="flex gap-3">
              <button
                onClick={playVideo}
                className="flex-1 py-3 px-6 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-all transform hover:scale-105"
              >
                ▶ Play
              </button>
              <button
                onClick={downloadVideo}
                className="flex-1 py-3 px-6 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-all transform hover:scale-105"
              >
                ⬇ Download Frame
              </button>
            </div>

            <div className="bg-white/20 rounded-lg p-4">
              <h3 className="text-white font-semibold mb-2">Scenes:</h3>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {scenes.map((scene, index) => (
                  <div
                    key={index}
                    className={`p-2 rounded ${
                      index === currentScene
                        ? 'bg-white/30'
                        : 'bg-white/10'
                    }`}
                  >
                    <p className="text-white text-sm truncate">{scene.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        <canvas ref={canvasRef} className="hidden" />
      </motion.div>
    </div>
  );
}
