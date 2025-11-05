'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import VideoGenerator from '@/components/VideoGenerator';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Text to Video Generator
          </h1>
          <p className="text-lg md:text-xl text-white/90">
            Transform your words into stunning animated videos
          </p>
        </motion.div>

        <VideoGenerator />
      </div>
    </main>
  );
}
