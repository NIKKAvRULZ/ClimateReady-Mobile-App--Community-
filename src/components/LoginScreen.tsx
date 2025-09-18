import React, { useState, useContext } from 'react';
import { motion } from 'motion/react';
import { AppContext } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { Mail, Phone, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function LoginScreen() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const context = useContext(AppContext);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Mock authentication
    setTimeout(() => {
      const mockUser = {
        id: '1',
        email: email || 'demo@climateready.com',
        name: name || 'Demo User',
        location: {
          latitude: 37.7749,
          longitude: -122.4194,
          address: 'San Francisco, CA'
        },
        householdType: 'family' as const,
        alertPreferences: {
          push: true,
          email: true,
          sms: false
        },
        gamification: {
          points: 250,
          badges: ['first_login', 'profile_complete'],
          level: 1
        }
      };

      localStorage.setItem('climateready_user', JSON.stringify(mockUser));
      context?.setUser(mockUser);
      setLoading(false);
      toast.success(`Welcome ${isLogin ? 'back' : 'to ClimateReady'}!`);
      
      if (isLogin) {
        context?.setCurrentScreen('home');
      } else {
        context?.setCurrentScreen('profile-setup');
      }
    }, 1500);
  };

  const handleGoogleLogin = () => {
    toast.info('Google login would be implemented with Firebase Auth');
    // Mock Google login
    handleSubmit(new Event('submit') as any);
  };

  const handlePhoneLogin = () => {
    toast.info('Phone login would be implemented with Firebase Auth');
  };

  const continueAsGuest = () => {
    context?.setIsGuest(true);
    context?.setCurrentScreen('home');
    toast.success('Continuing as guest - some features may be limited');
  };

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-blue-50 to-white">
      {/* Header */}
      <div className="flex items-center p-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => context?.setCurrentScreen('onboarding')}
          className="rounded-full"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        
        <h1 className="flex-1 text-center">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h1>
      </div>

      <div className="flex-1 p-6">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-white text-xl">🌍</span>
            </div>
            <h2 className="text-xl text-gray-800 mb-2">
              {isLogin ? 'Sign In' : 'Get Started'}
            </h2>
            <p className="text-gray-600">
              {isLogin 
                ? 'Welcome back to ClimateReady' 
                : 'Create your account to stay prepared'
              }
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 mb-6">
            {!isLogin && (
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 rounded-xl"
                  required
                />
              </div>
            )}

            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 rounded-xl"
                required
              />
            </div>

            <div>
              <Label htmlFor="password">Password</Label>
              <div className="relative mt-1">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="rounded-xl pr-10"
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-full"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full rounded-xl bg-blue-500 hover:bg-blue-600 h-12"
              disabled={loading}
            >
              {loading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Create Account')}
            </Button>
          </form>

          {/* Social Login */}
          <div className="space-y-3 mb-6">
            <div className="relative">
              <Separator />
              <span className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white px-2 text-sm text-gray-500">
                or continue with
              </span>
            </div>

            <Button
              type="button"
              variant="outline"
              className="w-full rounded-xl h-12"
              onClick={handleGoogleLogin}
            >
              <Mail className="w-4 h-4 mr-2" />
              Google
            </Button>

            <Button
              type="button"
              variant="outline"
              className="w-full rounded-xl h-12"
              onClick={handlePhoneLogin}
            >
              <Phone className="w-4 h-4 mr-2" />
              Phone Number
            </Button>
          </div>

          {/* Guest Access */}
          <Button
            type="button"
            variant="ghost"
            className="w-full rounded-xl text-gray-600"
            onClick={continueAsGuest}
          >
            Continue as Guest
          </Button>

          {/* Toggle Login/Signup */}
          <div className="text-center mt-6">
            <p className="text-gray-600">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <Button
                type="button"
                variant="link"
                className="p-0 text-blue-500"
                onClick={() => setIsLogin(!isLogin)}
              >
                {isLogin ? 'Sign Up' : 'Sign In'}
              </Button>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}