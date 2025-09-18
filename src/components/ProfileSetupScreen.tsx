import React, { useState, useContext } from 'react';
import { motion } from 'motion/react';
import { AppContext } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent } from './ui/card';
import { Switch } from './ui/switch';
import { MapPin, Users, Baby, Heart, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function ProfileSetupScreen() {
  const context = useContext(AppContext);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  
  // Form state
  const [address, setAddress] = useState('');
  const [householdType, setHouseholdType] = useState<'family' | 'single' | 'kids' | 'pets'>('family');
  const [alertPreferences, setAlertPreferences] = useState({
    push: true,
    email: true,
    sms: false
  });

  const handleLocationPermission = () => {
    setLoading(true);
    // Mock location permission
    setTimeout(() => {
      setAddress('123 Main St, San Francisco, CA 94102');
      setLoading(false);
      toast.success('Location access granted!');
    }, 1500);
  };

  const handleComplete = () => {
    if (!context?.user) return;

    const updatedUser = {
      ...context.user,
      location: {
        latitude: 37.7749,
        longitude: -122.4194,
        address: address || '123 Main St, San Francisco, CA 94102'
      },
      householdType,
      alertPreferences,
      gamification: {
        ...context.user.gamification,
        points: context.user.gamification.points + 100,
        badges: [...context.user.gamification.badges, 'profile_complete']
      }
    };

    localStorage.setItem('climateready_user', JSON.stringify(updatedUser));
    context.setUser(updatedUser);
    toast.success('Profile setup complete! Welcome to ClimateReady!');
    context.setCurrentScreen('home');
  };

  const householdOptions = [
    { value: 'single', label: 'Just Me', icon: <Users className="w-6 h-6" /> },
    { value: 'family', label: 'Family', icon: <Users className="w-6 h-6" /> },
    { value: 'kids', label: 'Family with Kids', icon: <Baby className="w-6 h-6" /> },
    { value: 'pets', label: 'With Pets', icon: <Heart className="w-6 h-6" /> },
  ] as const;

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-green-50 to-white">
      {/* Header */}
      <div className="flex items-center p-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => step > 1 ? setStep(step - 1) : context?.setCurrentScreen('login')}
          className="rounded-full"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        
        <h1 className="flex-1 text-center">Setup Your Profile</h1>
        
        <div className="text-sm text-gray-500">
          {step}/3
        </div>
      </div>

      {/* Progress bar */}
      <div className="px-4 mb-6">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-green-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      <div className="flex-1 p-6">
        <motion.div
          key={step}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -20, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <MapPin className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h2 className="text-xl mb-2">Your Location</h2>
                <p className="text-gray-600">
                  We need your location to provide accurate weather alerts and emergency information.
                </p>
              </div>

              <Card>
                <CardContent className="p-4">
                  <Label htmlFor="address">Address (Optional)</Label>
                  <Input
                    id="address"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="mt-1 rounded-xl"
                    placeholder="Enter your address manually"
                  />
                </CardContent>
              </Card>

              <Button
                onClick={handleLocationPermission}
                className="w-full rounded-xl bg-green-500 hover:bg-green-600 h-12"
                disabled={loading}
              >
                {loading ? 'Getting Location...' : 'Use Current Location'}
              </Button>

              <Button
                onClick={() => setStep(2)}
                variant="outline"
                className="w-full rounded-xl h-12"
              >
                Continue
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <Users className="w-16 h-16 text-blue-500 mx-auto mb-4" />
                <h2 className="text-xl mb-2">Household Type</h2>
                <p className="text-gray-600">
                  Help us customize emergency checklists and alerts for your household.
                </p>
              </div>

              <div className="space-y-3">
                {householdOptions.map((option) => (
                  <Card
                    key={option.value}
                    className={`cursor-pointer transition-colors ${
                      householdType === option.value 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'hover:bg-gray-50'
                    }`}
                    onClick={() => setHouseholdType(option.value)}
                  >
                    <CardContent className="p-4 flex items-center space-x-3">
                      <div className={`${householdType === option.value ? 'text-blue-500' : 'text-gray-400'}`}>
                        {option.icon}
                      </div>
                      <span className="flex-1">{option.label}</span>
                      <div className={`w-4 h-4 rounded-full border-2 ${
                        householdType === option.value 
                          ? 'border-blue-500 bg-blue-500' 
                          : 'border-gray-300'
                      }`} />
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Button
                onClick={() => setStep(3)}
                className="w-full rounded-xl bg-blue-500 hover:bg-blue-600 h-12"
              >
                Continue
              </Button>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-yellow-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">🔔</span>
                </div>
                <h2 className="text-xl mb-2">Alert Preferences</h2>
                <p className="text-gray-600">
                  Choose how you'd like to receive emergency notifications.
                </p>
              </div>

              <Card>
                <CardContent className="p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Push Notifications</Label>
                      <p className="text-sm text-gray-500">Instant alerts on your device</p>
                    </div>
                    <Switch
                      checked={alertPreferences.push}
                      onCheckedChange={(checked) => 
                        setAlertPreferences(prev => ({ ...prev, push: checked }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Email Alerts</Label>
                      <p className="text-sm text-gray-500">Detailed information via email</p>
                    </div>
                    <Switch
                      checked={alertPreferences.email}
                      onCheckedChange={(checked) => 
                        setAlertPreferences(prev => ({ ...prev, email: checked }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>SMS Notifications</Label>
                      <p className="text-sm text-gray-500">Text messages for critical alerts</p>
                    </div>
                    <Switch
                      checked={alertPreferences.sms}
                      onCheckedChange={(checked) => 
                        setAlertPreferences(prev => ({ ...prev, sms: checked }))
                      }
                    />
                  </div>
                </CardContent>
              </Card>

              <Button
                onClick={handleComplete}
                className="w-full rounded-xl bg-yellow-500 hover:bg-yellow-600 h-12"
              >
                Complete Setup
              </Button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}