import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SplashScreen } from './components/SplashScreen';
import { OnboardingScreen } from './components/OnboardingScreen';
import { LoginScreen } from './components/LoginScreen';
import { ProfileSetupScreen } from './components/ProfileSetupScreen';
import { HomeScreen } from './components/HomeScreen';
import { AlertsScreen } from './components/AlertsScreen';
import { SafeZoneScreen } from './components/SafeZoneScreen';
import { ToolkitScreen } from './components/ToolkitScreen';
import { CommunityScreen } from './components/CommunityScreen';
import { SettingsScreen } from './components/SettingsScreen';

export type Screen = 
  | 'splash' 
  | 'onboarding' 
  | 'login' 
  | 'profile-setup' 
  | 'home' 
  | 'alerts' 
  | 'safe-zone' 
  | 'toolkit' 
  | 'community' 
  | 'settings';

export interface User {
  id: string;
  email: string;
  name: string;
  location: {
    latitude: number;
    longitude: number;
    address: string;
  };
  householdType: 'family' | 'single' | 'kids' | 'pets';
  alertPreferences: {
    push: boolean;
    email: boolean;
    sms: boolean;
  };
  gamification: {
    points: number;
    badges: string[];
    level: number;
  };
}

export interface AppContextType {
  currentScreen: Screen;
  setCurrentScreen: (screen: Screen) => void;
  user: User | null;
  setUser: (user: User | null) => void;
  isGuest: boolean;
  setIsGuest: (isGuest: boolean) => void;
}

export const AppContext = React.createContext<AppContextType | null>(null);

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [user, setUser] = useState<User | null>(null);
  const [isGuest, setIsGuest] = useState(false);

  // Mock user authentication state
  useEffect(() => {
    // Simulate checking for existing user session
    const savedUser = localStorage.getItem('climateready_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setCurrentScreen('home');
    }
  }, []);

  const contextValue: AppContextType = {
    currentScreen,
    setCurrentScreen,
    user,
    setUser,
    isGuest,
    setIsGuest
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen />;
      case 'onboarding':
        return <OnboardingScreen />;
      case 'login':
        return <LoginScreen />;
      case 'profile-setup':
        return <ProfileSetupScreen />;
      case 'home':
        return <HomeScreen />;
      case 'alerts':
        return <AlertsScreen />;
      case 'safe-zone':
        return <SafeZoneScreen />;
      case 'toolkit':
        return <ToolkitScreen />;
      case 'community':
        return <CommunityScreen />;
      case 'settings':
        return <SettingsScreen />;
      default:
        return <SplashScreen />;
    }
  };

  return (
    <AppContext.Provider value={contextValue}>
      <div className="h-screen w-full max-w-md mx-auto bg-white overflow-hidden relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="h-full w-full"
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </div>
    </AppContext.Provider>
  );
}