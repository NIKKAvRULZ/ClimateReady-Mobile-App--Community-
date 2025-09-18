import React, { useContext, useState } from 'react';
import { motion } from 'motion/react';
import { AppContext } from '../App';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { 
  ArrowLeft, 
  User, 
  Bell, 
  Globe, 
  Accessibility, 
  Moon, 
  Shield, 
  HelpCircle,
  LogOut,
  Settings,
  MapPin,
  Smartphone,
  Mail,
  MessageSquare,
  Edit,
  Star,
  Trophy,
  ChevronRight
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function SettingsScreen() {
  const context = useContext(AppContext);
  const [notifications, setNotifications] = useState({
    push: true,
    email: true,
    sms: false,
    emergency: true,
    weather: true,
    community: false
  });
  const [accessibility, setAccessibility] = useState({
    darkMode: false,
    largeText: false,
    highContrast: false,
    screenReader: false
  });

  const handleLogout = () => {
    localStorage.removeItem('climateready_user');
    context?.setUser(null);
    context?.setIsGuest(false);
    context?.setCurrentScreen('login');
    toast.success('Logged out successfully');
  };

  const continueAsGuest = () => {
    context?.setIsGuest(true);
    toast.info('Continuing as guest');
  };

  const updateNotificationSetting = (key: string, value: boolean) => {
    setNotifications(prev => ({ ...prev, [key]: value }));
    toast.success('Notification preferences updated');
  };

  const updateAccessibilitySetting = (key: string, value: boolean) => {
    setAccessibility(prev => ({ ...prev, [key]: value }));
    toast.success('Accessibility settings updated');
  };

  const settingsSections = [
    {
      title: 'Account',
      icon: <User className="w-5 h-5" />,
      items: [
        {
          label: 'Edit Profile',
          description: 'Update your personal information',
          icon: <Edit className="w-4 h-4" />,
          action: () => toast.info('Profile editing would open here')
        },
        {
          label: 'Location Settings',
          description: context?.user?.location?.address || 'Location not set',
          icon: <MapPin className="w-4 h-4" />,
          action: () => toast.info('Location settings would open here')
        }
      ]
    },
    {
      title: 'Notifications',
      icon: <Bell className="w-5 h-5" />,
      items: [
        {
          label: 'Push Notifications',
          description: 'Receive alerts on your device',
          toggle: true,
          value: notifications.push,
          onChange: (value: boolean) => updateNotificationSetting('push', value)
        },
        {
          label: 'Email Notifications',
          description: 'Get updates via email',
          toggle: true,
          value: notifications.email,
          onChange: (value: boolean) => updateNotificationSetting('email', value)
        },
        {
          label: 'SMS Alerts',
          description: 'Text messages for critical alerts',
          toggle: true,
          value: notifications.sms,
          onChange: (value: boolean) => updateNotificationSetting('sms', value)
        },
        {
          label: 'Emergency Alerts',
          description: 'Critical emergency notifications',
          toggle: true,
          value: notifications.emergency,
          onChange: (value: boolean) => updateNotificationSetting('emergency', value)
        },
        {
          label: 'Weather Updates',
          description: 'Daily weather and alert summaries',
          toggle: true,
          value: notifications.weather,
          onChange: (value: boolean) => updateNotificationSetting('weather', value)
        },
        {
          label: 'Community Activity',
          description: 'Messages and community updates',
          toggle: true,
          value: notifications.community,
          onChange: (value: boolean) => updateNotificationSetting('community', value)
        }
      ]
    },
    {
      title: 'Accessibility',
      icon: <Accessibility className="w-5 h-5" />,
      items: [
        {
          label: 'Dark Mode',
          description: 'Use dark theme',
          toggle: true,
          value: accessibility.darkMode,
          onChange: (value: boolean) => updateAccessibilitySetting('darkMode', value)
        },
        {
          label: 'Large Text',
          description: 'Increase text size for better readability',
          toggle: true,
          value: accessibility.largeText,
          onChange: (value: boolean) => updateAccessibilitySetting('largeText', value)
        },
        {
          label: 'High Contrast',
          description: 'Enhance color contrast',
          toggle: true,
          value: accessibility.highContrast,
          onChange: (value: boolean) => updateAccessibilitySetting('highContrast', value)
        },
        {
          label: 'Screen Reader Support',
          description: 'Optimize for screen readers',
          toggle: true,
          value: accessibility.screenReader,
          onChange: (value: boolean) => updateAccessibilitySetting('screenReader', value)
        }
      ]
    },
    {
      title: 'Support',
      icon: <HelpCircle className="w-5 h-5" />,
      items: [
        {
          label: 'Help Center',
          description: 'Get help and support',
          icon: <HelpCircle className="w-4 h-4" />,
          action: () => toast.info('Help center would open here')
        },
        {
          label: 'Contact Support',
          description: 'Get in touch with our team',
          icon: <MessageSquare className="w-4 h-4" />,
          action: () => toast.info('Support contact would open here')
        },
        {
          label: 'Privacy Policy',
          description: 'Learn about data protection',
          icon: <Shield className="w-4 h-4" />,
          action: () => toast.info('Privacy policy would open here')
        }
      ]
    }
  ];

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm">
        <div className="flex items-center space-x-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => context?.setCurrentScreen('home')}
            className="rounded-full"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg">Settings</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* User Profile Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card>
            <CardContent className="p-4">
              {context?.user ? (
                <div className="flex items-center space-x-4">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src="/api/placeholder/64/64" />
                    <AvatarFallback className="text-lg">
                      {context.user.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <h3 className="text-lg">{context.user.name}</h3>
                    <p className="text-sm text-gray-600">{context.user.email}</p>
                    <div className="flex items-center space-x-2 mt-2">
                      <div className="flex items-center space-x-1 text-sm text-gray-500">
                        <Trophy className="w-4 h-4 text-yellow-500" />
                        <span>Level {context.user.gamification.level}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-sm text-gray-500">
                        <Star className="w-4 h-4 text-blue-500" />
                        <span>{context.user.gamification.points} points</span>
                      </div>
                    </div>
                  </div>
                  
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <Edit className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <div className="text-center py-4">
                  <h3 className="text-lg mb-2">Guest User</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Sign in to access all features and save your preferences
                  </p>
                  <div className="space-y-2">
                    <Button
                      onClick={() => context?.setCurrentScreen('login')}
                      className="w-full rounded-xl bg-blue-500 hover:bg-blue-600"
                    >
                      Sign In
                    </Button>
                    <Button
                      onClick={continueAsGuest}
                      variant="ghost"
                      className="w-full rounded-xl"
                    >
                      Continue as Guest
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Settings Sections */}
        {settingsSections.map((section, sectionIndex) => (
          <motion.div
            key={section.title}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: sectionIndex * 0.1 }}
          >
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center space-x-2 text-base">
                  {section.icon}
                  <span>{section.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-1">
                  {section.items.map((item, itemIndex) => (
                    <div key={itemIndex}>
                      <div className="flex items-center justify-between py-3">
                        <div className="flex items-center space-x-3 flex-1">
                          {item.icon && (
                            <div className="flex-shrink-0 text-gray-500">
                              {item.icon}
                            </div>
                          )}
                          <div className="flex-1">
                            <Label className="text-sm">{item.label}</Label>
                            <p className="text-xs text-gray-500 mt-0.5">
                              {item.description}
                            </p>
                          </div>
                        </div>
                        
                        {item.toggle ? (
                          <Switch
                            checked={item.value}
                            onCheckedChange={item.onChange}
                          />
                        ) : (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={item.action}
                            className="rounded-full w-8 h-8"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                      {itemIndex < section.items.length - 1 && <Separator />}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}

        {/* App Information */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card>
            <CardContent className="p-4">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-blue-500 rounded-full mx-auto flex items-center justify-center mb-3">
                  <span className="text-white text-xl">🌍</span>
                </div>
                <h3 className="text-lg">ClimateReady</h3>
                <p className="text-sm text-gray-600">Version 1.0.0</p>
                <p className="text-xs text-gray-500">
                  Your Climate Emergency Companion
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Logout Button */}
        {context?.user && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Button
              onClick={handleLogout}
              variant="outline"
              className="w-full rounded-xl text-red-600 border-red-200 hover:bg-red-50"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </motion.div>
        )}

        {/* Bottom Padding */}
        <div className="h-4" />
      </div>
    </div>
  );
}