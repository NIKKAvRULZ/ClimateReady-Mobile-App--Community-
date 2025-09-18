import React, { useEffect, useContext } from 'react';
import { motion } from 'motion/react';
import { AppContext } from '../App';
import { Cloud, Shield, Users } from 'lucide-react';

export function SplashScreen() {
  const context = useContext(AppContext);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      // Check if user exists, if not go to onboarding
      if (!context?.user && !localStorage.getItem('climateready_user')) {
        context?.setCurrentScreen('onboarding');
      } else {
        context?.setCurrentScreen('home');
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [context]);

  return (
    <div className="h-full flex flex-col items-center justify-center bg-gradient-to-br from-blue-400 to-blue-600 text-white p-8">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="mb-8"
      >
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg">
          <div className="relative">
            <Cloud className="w-12 h-12 text-blue-500" />
            <Shield className="w-6 h-6 text-green-500 absolute -bottom-1 -right-1" />
          </div>
        </div>
      </motion.div>

      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="text-3xl mb-2 text-center"
      >
        ClimateReady
      </motion.h1>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="text-lg text-blue-100 text-center mb-8"
      >
        Your Climate Emergency Companion
      </motion.p>

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="flex space-x-4"
      >
        <div className="w-3 h-3 bg-yellow-300 rounded-full animate-pulse"></div>
        <div className="w-3 h-3 bg-yellow-300 rounded-full animate-pulse delay-150"></div>
        <div className="w-3 h-3 bg-yellow-300 rounded-full animate-pulse delay-300"></div>
      </motion.div>
    </div>
  );
}