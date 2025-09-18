import React, { useContext, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { AppContext } from '../App';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  ArrowLeft, 
  AlertTriangle, 
  Cloud, 
  Bell, 
  MapPin,
  Clock,
  Thermometer,
  Wind,
  Eye,
  Droplets
} from 'lucide-react';

interface WeatherAlert {
  id: string;
  type: 'warning' | 'watch' | 'advisory';
  title: string;
  description: string;
  details: string;
  severity: 'low' | 'medium' | 'high';
  timestamp: string;
  location: string;
  expires: string;
  source: string;
}

interface WeatherData {
  temperature: number;
  humidity: number;
  windSpeed: number;
  visibility: number;
  conditions: string;
  forecast: string;
}

export function AlertsScreen() {
  const context = useContext(AppContext);
  const [alerts, setAlerts] = useState<WeatherAlert[]>([]);
  const [pastAlerts, setPastAlerts] = useState<WeatherAlert[]>([]);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);

  useEffect(() => {
    // Mock current weather alerts
    setAlerts([
      {
        id: '1',
        type: 'warning',
        title: 'Excessive Heat Warning',
        description: 'Dangerously hot conditions with temperatures up to 105°F expected.',
        details: 'An Excessive Heat Warning is issued when heat index values are forecast to be dangerous to human health. Take precautions to avoid heat exhaustion and heat stroke.',
        severity: 'high',
        timestamp: '2 hours ago',
        location: 'San Francisco Bay Area',
        expires: 'Tomorrow 8:00 PM',
        source: 'National Weather Service'
      },
      {
        id: '2',
        type: 'advisory',
        title: 'Air Quality Advisory',
        description: 'Unhealthy air quality due to wildfire smoke in the region.',
        details: 'Air quality is unhealthy for sensitive groups. People with heart or lung disease, older adults, and children should avoid prolonged outdoor activities.',
        severity: 'medium',
        timestamp: '5 hours ago',
        location: 'San Francisco County',
        expires: 'Tonight 11:59 PM',
        source: 'Bay Area Air Quality Management District'
      },
      {
        id: '3',
        type: 'watch',
        title: 'Wind Advisory',
        description: 'Gusty winds expected with speeds up to 40 mph.',
        details: 'Winds this strong can down small trees and large branches. Secure loose outdoor items.',
        severity: 'low',
        timestamp: '1 day ago',
        location: 'Coastal Areas',
        expires: 'Today 6:00 PM',
        source: 'National Weather Service'
      }
    ]);

    // Mock past alerts
    setPastAlerts([
      {
        id: '4',
        type: 'warning',
        title: 'Flash Flood Warning',
        description: 'Flash flooding reported in low-lying areas.',
        details: 'Heavy rainfall caused flash flooding in several areas. Avoid driving through flooded roads.',
        severity: 'high',
        timestamp: '3 days ago',
        location: 'Downtown San Francisco',
        expires: 'Expired',
        source: 'National Weather Service'
      },
      {
        id: '5',
        type: 'watch',
        title: 'Fog Advisory',
        description: 'Dense fog reducing visibility to less than 1/4 mile.',
        details: 'Dense fog significantly reduced visibility. Drive with caution and use low beam headlights.',
        severity: 'low',
        timestamp: '1 week ago',
        location: 'Golden Gate Bridge Area',
        expires: 'Expired',
        source: 'National Weather Service'
      }
    ]);

    // Mock current weather data
    setWeatherData({
      temperature: 75,
      humidity: 65,
      windSpeed: 12,
      visibility: 8,
      conditions: 'Partly Cloudy',
      forecast: 'Sunny with increasing clouds later today'
    });
  }, []);

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'warning': return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'watch': return <Eye className="w-5 h-5 text-yellow-500" />;
      case 'advisory': return <Bell className="w-5 h-5 text-blue-500" />;
      default: return <Cloud className="w-5 h-5 text-gray-500" />;
    }
  };

  const getAlertColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'border-red-200 bg-red-50';
      case 'medium': return 'border-yellow-200 bg-yellow-50';
      case 'low': return 'border-blue-200 bg-blue-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const renderAlert = (alert: WeatherAlert, isPast: boolean = false) => (
    <Card key={alert.id} className={`${getAlertColor(alert.severity)} ${isPast ? 'opacity-75' : ''}`}>
      <CardContent className="p-4">
        <div className="flex items-start space-x-3">
          {getAlertIcon(alert.type)}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm">{alert.title}</h3>
              <Badge 
                className={`text-white text-xs ${getSeverityColor(alert.severity)}`}
              >
                {alert.severity.toUpperCase()}
              </Badge>
            </div>
            
            <p className="text-sm text-gray-700 mb-2">{alert.description}</p>
            <p className="text-xs text-gray-600 mb-3">{alert.details}</p>
            
            <div className="space-y-1 text-xs text-gray-500">
              <div className="flex items-center space-x-1">
                <MapPin className="w-3 h-3" />
                <span>{alert.location}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-3 h-3" />
                <span>Issued {alert.timestamp}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Expires: {alert.expires}</span>
                <span className="text-gray-400">{alert.source}</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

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
          <h1 className="text-lg">Weather Alerts</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <Tabs defaultValue="current" className="h-full">
          <TabsList className="grid w-full grid-cols-3 rounded-none bg-white border-b">
            <TabsTrigger value="current">Current</TabsTrigger>
            <TabsTrigger value="weather">Weather</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          <TabsContent value="current" className="p-4 space-y-4">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {alerts.length > 0 ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm text-gray-600">Active Alerts ({alerts.length})</h2>
                    <Button variant="ghost" size="sm" className="text-blue-500">
                      Refresh
                    </Button>
                  </div>
                  {alerts.map(alert => renderAlert(alert))}
                </div>
              ) : (
                <Card>
                  <CardContent className="p-8 text-center">
                    <Cloud className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-gray-600 mb-2">No Active Alerts</h3>
                    <p className="text-sm text-gray-500">
                      You're all clear! We'll notify you of any new weather alerts.
                    </p>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          </TabsContent>

          <TabsContent value="weather" className="p-4 space-y-4">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {weatherData && (
                <>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Cloud className="w-5 h-5" />
                        <span>Current Conditions</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center mb-4">
                        <div className="text-3xl mb-1">{weatherData.temperature}°F</div>
                        <div className="text-gray-600">{weatherData.conditions}</div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center space-x-2">
                          <Droplets className="w-4 h-4 text-blue-500" />
                          <div>
                            <div className="text-sm text-gray-600">Humidity</div>
                            <div>{weatherData.humidity}%</div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Wind className="w-4 h-4 text-gray-500" />
                          <div>
                            <div className="text-sm text-gray-600">Wind Speed</div>
                            <div>{weatherData.windSpeed} mph</div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Eye className="w-4 h-4 text-green-500" />
                          <div>
                            <div className="text-sm text-gray-600">Visibility</div>
                            <div>{weatherData.visibility} miles</div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Thermometer className="w-4 h-4 text-red-500" />
                          <div>
                            <div className="text-sm text-gray-600">Feels Like</div>
                            <div>{weatherData.temperature + 2}°F</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Forecast</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700">{weatherData.forecast}</p>
                    </CardContent>
                  </Card>
                </>
              )}
            </motion.div>
          </TabsContent>

          <TabsContent value="history" className="p-4 space-y-4">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="space-y-3">
                <h2 className="text-sm text-gray-600">Past Alerts</h2>
                {pastAlerts.map(alert => renderAlert(alert, true))}
              </div>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}