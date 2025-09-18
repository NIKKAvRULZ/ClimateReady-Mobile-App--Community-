import React, { useState, useContext } from 'react';
import { motion } from 'motion/react';
import { AppContext } from '../App';
import { Bell, Package, Users, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';

interface OnboardingSlide {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  bgColor: string;
}

const slides: OnboardingSlide[] = [
  {
    id: 1,
    title: "Real-time Alerts",
    description: "Get instant notifications about weather emergencies, evacuation orders, and safety updates in your area.",
    icon: <Bell className="w-16 h-16 text-blue-600" />,
    bgColor: "bg-blue-50"
  },
  {
    id: 2,
    title: "Preparedness Toolkit",
    description: "Access emergency checklists, educational content, and earn badges as you build your family's preparedness.",
    icon: <Package className="w-16 h-16 text-green-600" />,
    bgColor: "bg-green-50"
  },
  {
    id: 3,
    title: "Community Support",
    description: "Connect with neighbors, share resources, and get real-time help during climate emergencies.",
    icon: <Users className="w-16 h-16 text-yellow-600" />,
    bgColor: "bg-yellow-50"
  }
];

export function OnboardingScreen() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const context = useContext(AppContext);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      context?.setCurrentScreen('login');
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const skip = () => {
    context?.setCurrentScreen('login');
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 relative overflow-hidden">
        <motion.div
          key={currentSlide}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -20, opacity: 0 }}
          transition={{ duration: 0.4 }}
          className={`h-full flex flex-col items-center justify-center p-8 ${slides[currentSlide].bgColor}`}
        >
          <div className="mb-8">
            {slides[currentSlide].icon}
          </div>
          
          <h2 className="text-2xl mb-4 text-center text-gray-800">
            {slides[currentSlide].title}
          </h2>
          
          <p className="text-gray-600 text-center leading-relaxed">
            {slides[currentSlide].description}
          </p>

          {/* Placeholder for illustration */}
          <div className="w-48 h-32 bg-white/50 rounded-lg mt-8 flex items-center justify-center border-2 border-dashed border-gray-300">
            <span className="text-gray-400">Illustration Placeholder</span>
          </div>
        </motion.div>
      </div>

      {/* Navigation */}
      <div className="p-6 bg-white border-t border-gray-100">
        {/* Dots indicator */}
        <div className="flex justify-center mb-6">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full mx-1 transition-colors ${
                index === currentSlide ? 'bg-blue-500' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>

        {/* Navigation buttons */}
        <div className="flex justify-between items-center">
          <Button
            variant="ghost"
            onClick={skip}
            className="text-gray-500"
          >
            Skip
          </Button>

          <div className="flex space-x-2">
            {currentSlide > 0 && (
              <Button
                variant="outline"
                size="icon"
                onClick={prevSlide}
                className="rounded-full"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
            )}
            
            <Button
              onClick={nextSlide}
              className="rounded-full bg-blue-500 hover:bg-blue-600 px-6"
            >
              {currentSlide === slides.length - 1 ? (
                'Get Started'
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}