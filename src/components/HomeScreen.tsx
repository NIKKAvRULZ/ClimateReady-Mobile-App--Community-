import React, { useContext, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { AppContext } from '../App';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  Bell, 
  Map, 
  Package, 
  Users, 
  Settings, 
  AlertTriangle, 
  Cloud, 
  Shield,
  Star,
  Trophy,
  ChevronRight
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface WeatherAlert {
  id: string;
  type: 'warning' | 'watch' | 'advisory';
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
  timestamp: string;
}

export function HomeScreen() {
  const context = useContext(AppContext);
  const [currentAlerts, setCurrentAlerts] = useState<WeatherAlert[]>([]);
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    // Set greeting based on time
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 17) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');

    // Mock current alerts
    setCurrentAlerts([
      {
        id: '1',
        type: 'warning',
        title: 'Heat Wave Warning',
        description: 'Excessive heat expected. Temperatures may reach 105°F.',
        severity: 'high',
        timestamp: '2 hours ago'
      },
      {
        id: '2',
        type: 'watch',
        title: 'Air Quality Advisory',
        description: 'Unhealthy air quality due to wildfire smoke.',
        severity: 'medium',
        timestamp: '5 hours ago'
      }
    ]);
  }, []);

  const quickActions = [
    {
      title: 'Safe Zones',
      subtitle: 'Find nearby shelters',
      icon: <Map className="w-6 h-6" />,
      bgColor: 'bg-blue-500',
      screen: 'safe-zone' as const
    },
    {
      title: 'Toolkit',
      subtitle: 'Emergency checklists',
      icon: <Package className="w-6 h-6" />,
      bgColor: 'bg-green-500',
      screen: 'toolkit' as const
    },
    {
      title: 'Community',
      subtitle: 'Connect & share',
      icon: <Users className="w-6 h-6" />,
      bgColor: 'bg-yellow-500',
      screen: 'community' as const
    }
  ];

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'warning': return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'watch': return <Cloud className="w-5 h-5 text-yellow-500" />;
      default: return <Bell className="w-5 h-5 text-blue-500" />;
    }
  };

  const getAlertColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'border-red-200 bg-red-50';
      case 'medium': return 'border-yellow-200 bg-yellow-50';
      default: return 'border-blue-200 bg-blue-50';
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-lg">
              {greeting}, {context?.user?.name || 'Guest'}!
            </h1>
            <p className="text-sm text-gray-600">
              {context?.user?.location?.address || 'Location not set'}
            </p>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => context?.setCurrentScreen('alerts')}
              className="rounded-full relative"
            >
              <Bell className="w-5 h-5" />
              {currentAlerts.length > 0 && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full" />
              )}
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={() => context?.setCurrentScreen('settings')}
              className="rounded-full"
            >
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Weather Status */}
        <Card className="border-0 bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100">Current Weather</p>
                <h3 className="text-xl">75°F - Partly Cloudy</h3>
              </div>
              <Cloud className="w-8 h-8 text-blue-200" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Active Alerts */}
        {currentAlerts.length > 0 && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg text-gray-800">Active Alerts</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => context?.setCurrentScreen('alerts')}
                className="text-blue-500"
              >
                View All <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            <div className="space-y-2">
              {currentAlerts.slice(0, 2).map((alert) => (
                <Card key={alert.id} className={`border ${getAlertColor(alert.severity)}`}>
                  <CardContent className="p-3">
                    <div className="flex items-start space-x-3">
                      {getAlertIcon(alert.type)}
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-sm">{alert.title}</h4>
                          <Badge variant="secondary" className="text-xs">
                            {alert.severity}
                          </Badge>
                        </div>
                        <p className="text-xs text-gray-600 mb-1">{alert.description}</p>
                        <p className="text-xs text-gray-500">{alert.timestamp}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

        {/* Quick Actions */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h2 className="text-lg text-gray-800 mb-3">Quick Actions</h2>
          
          <div className="grid grid-cols-1 gap-3">
            {quickActions.map((action, index) => (
              <Card
                key={action.title}
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => context?.setCurrentScreen(action.screen)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 ${action.bgColor} rounded-full flex items-center justify-center text-white`}>
                      {action.icon}
                    </div>
                    <div className="flex-1">
                      <h3>{action.title}</h3>
                      <p className="text-sm text-gray-600">{action.subtitle}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Gamification */}
        {context?.user && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="text-lg text-gray-800 mb-3">Your Progress</h2>
            
            <Card className="border-0 bg-gradient-to-r from-green-50 to-green-100">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                      <Trophy className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3>Level {context.user.gamification.level}</h3>
                      <p className="text-sm text-gray-600">
                        {context.user.gamification.points} points
                      </p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Next Level</p>
                    <p className="text-xs">250 points needed</p>
                  </div>
                </div>

                <Progress value={60} className="mb-3" />

                <div className="flex items-center justify-between">
                  <div className="flex space-x-1">
                    {context.user.gamification.badges.map((badge, index) => (
                      <div key={badge} className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                        <Star className="w-3 h-3 text-white" />
                      </div>
                    ))}
                  </div>
                  
                  <p className="text-xs text-gray-600">
                    {context.user.gamification.badges.length} badges earned
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Emergency Hero Image */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="border-0">
            <CardContent className="p-0">
              <div className="relative h-32 rounded-lg overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1653058221377-96690fa50146?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWF0aGVyJTIwc3Rvcm0lMjBjbG91ZHN8ZW58MXx8fHwxNzU3NTA1NjQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Weather preparedness"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <div className="text-center text-white">
                    <Shield className="w-8 h-8 mx-auto mb-2" />
                    <h3 className="text-sm">Stay Prepared, Stay Safe</h3>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}