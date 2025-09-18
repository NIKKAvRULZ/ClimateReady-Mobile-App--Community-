import React, { useContext, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { AppContext } from '../App';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { 
  ArrowLeft, 
  MapPin, 
  Navigation, 
  Phone, 
  AlertCircle,
  Search,
  Shield,
  Clock,
  Users,
  Zap
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';

interface SafeZone {
  id: string;
  name: string;
  type: 'shelter' | 'hospital' | 'police' | 'fire_station' | 'community_center';
  address: string;
  distance: number;
  capacity: number;
  available: boolean;
  phone: string;
  hours: string;
  amenities: string[];
  description: string;
}

export function SafeZoneScreen() {
  const context = useContext(AppContext);
  const [safeZones, setSafeZones] = useState<SafeZone[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sosActive, setSosActive] = useState(false);
  const [sosCountdown, setSosCountdown] = useState(0);

  useEffect(() => {
    // Mock safe zones data
    setSafeZones([
      {
        id: '1',
        name: 'San Francisco Emergency Shelter',
        type: 'shelter',
        address: '123 Mission St, San Francisco, CA 94103',
        distance: 0.5,
        capacity: 200,
        available: true,
        phone: '(415) 555-0123',
        hours: '24/7 during emergencies',
        amenities: ['Food', 'Water', 'Medical Aid', 'Pet-Friendly'],
        description: 'Primary emergency shelter with full services'
      },
      {
        id: '2',
        name: 'UCSF Medical Center',
        type: 'hospital',
        address: '505 Parnassus Ave, San Francisco, CA 94143',
        distance: 1.2,
        capacity: 150,
        available: true,
        phone: '(415) 476-1000',
        hours: '24/7',
        amenities: ['Emergency Care', 'Trauma Center', 'Pharmacy'],
        description: 'Level 1 trauma center with emergency services'
      },
      {
        id: '3',
        name: 'SFPD Central Station',
        type: 'police',
        address: '766 Vallejo St, San Francisco, CA 94133',
        distance: 0.8,
        capacity: 50,
        available: true,
        phone: '(415) 315-2400',
        hours: '24/7',
        amenities: ['Emergency Services', 'Communications'],
        description: 'Police station with emergency coordination'
      },
      {
        id: '4',
        name: 'Fire Station 13',
        type: 'fire_station',
        address: '530 Sansome St, San Francisco, CA 94111',
        distance: 0.6,
        capacity: 30,
        available: true,
        phone: '(415) 558-3200',
        hours: '24/7',
        amenities: ['Fire/Rescue', 'Medical Response', 'Emergency Aid'],
        description: 'Fire station with rescue and medical capabilities'
      },
      {
        id: '5',
        name: 'Community Center - Chinatown',
        type: 'community_center',
        address: '1 Waverly Pl, San Francisco, CA 94108',
        distance: 1.0,
        capacity: 100,
        available: true,
        phone: '(415) 391-0986',
        hours: '8 AM - 10 PM',
        amenities: ['Gathering Space', 'Food Distribution', 'Information'],
        description: 'Community gathering point for local coordination'
      }
    ]);
  }, []);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'shelter': return <Shield className="w-5 h-5 text-blue-500" />;
      case 'hospital': return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'police': return <Shield className="w-5 h-5 text-blue-600" />;
      case 'fire_station': return <Zap className="w-5 h-5 text-red-600" />;
      case 'community_center': return <Users className="w-5 h-5 text-green-500" />;
      default: return <MapPin className="w-5 h-5 text-gray-500" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'shelter': return 'Emergency Shelter';
      case 'hospital': return 'Hospital';
      case 'police': return 'Police Station';
      case 'fire_station': return 'Fire Station';
      case 'community_center': return 'Community Center';
      default: return 'Safe Zone';
    }
  };

  const filteredSafeZones = safeZones.filter(zone =>
    zone.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    zone.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
    getTypeLabel(zone.type).toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSOSPress = () => {
    if (sosActive) return;
    
    setSosCountdown(5);
    const countdown = setInterval(() => {
      setSosCountdown(prev => {
        if (prev <= 1) {
          clearInterval(countdown);
          setSosActive(true);
          activateSOS();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const cancelSOS = () => {
    setSosCountdown(0);
    setSosActive(false);
  };

  const activateSOS = () => {
    // Mock SOS activation
    toast.success('SOS activated! Emergency contacts have been notified with your location.');
    
    // Auto-cancel after 30 seconds for demo
    setTimeout(() => {
      setSosActive(false);
      toast.info('SOS alert cleared');
    }, 30000);
  };

  const getDirections = (zone: SafeZone) => {
    toast.info(`Getting directions to ${zone.name}`);
    // In real app, would open maps app with directions
  };

  const callLocation = (zone: SafeZone) => {
    toast.info(`Calling ${zone.name} at ${zone.phone}`);
    // In real app, would initiate phone call
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm">
        <div className="flex items-center space-x-3 mb-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => context?.setCurrentScreen('home')}
            className="rounded-full"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg">Safe Zones & SOS</h1>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Search safe zones..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 rounded-xl"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* SOS Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className={`border-2 ${sosActive ? 'border-red-500 bg-red-50' : sosCountdown > 0 ? 'border-yellow-500 bg-yellow-50' : 'border-red-200'}`}>
            <CardContent className="p-6 text-center">
              <div className="mb-4">
                <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center text-white text-2xl ${
                  sosActive ? 'bg-red-600 animate-pulse' : 
                  sosCountdown > 0 ? 'bg-yellow-500' : 'bg-red-500'
                }`}>
                  {sosCountdown > 0 ? sosCountdown : 'SOS'}
                </div>
              </div>

              <h3 className="text-lg mb-2">
                {sosActive ? 'SOS ACTIVE' : sosCountdown > 0 ? 'SOS ACTIVATING...' : 'Emergency SOS'}
              </h3>
              
              <p className="text-sm text-gray-600 mb-4">
                {sosActive 
                  ? 'Emergency contacts notified with your location'
                  : sosCountdown > 0 
                  ? 'Release to cancel SOS activation'
                  : 'Hold to send your location to emergency contacts'
                }
              </p>

              {sosActive ? (
                <Button
                  onClick={cancelSOS}
                  variant="outline"
                  className="rounded-full"
                >
                  Clear SOS Alert
                </Button>
              ) : sosCountdown > 0 ? (
                <Button
                  onClick={cancelSOS}
                  variant="outline"
                  className="rounded-full border-yellow-500 text-yellow-600"
                >
                  Cancel ({sosCountdown})
                </Button>
              ) : (
                <Button
                  onMouseDown={handleSOSPress}
                  onTouchStart={handleSOSPress}
                  className="rounded-full bg-red-500 hover:bg-red-600 w-full h-12"
                >
                  Hold for SOS
                </Button>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Map Placeholder */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card>
            <CardContent className="p-0">
              <div className="relative h-48 bg-gray-100 rounded-lg overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1673334562088-ad76500431ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWVyZ2VuY3klMjBzaGVsdGVyJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzU3NTc5MTAwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Emergency map"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <div className="text-center text-white">
                    <MapPin className="w-8 h-8 mx-auto mb-2" />
                    <p className="text-sm">Interactive Map</p>
                    <p className="text-xs opacity-80">Tap to view full map</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Safe Zones List */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg text-gray-800">Nearby Safe Zones</h2>
            <Badge variant="secondary">{filteredSafeZones.length} found</Badge>
          </div>

          <div className="space-y-3">
            {filteredSafeZones.map((zone) => (
              <Card key={zone.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      {getTypeIcon(zone.type)}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-sm">{zone.name}</h3>
                        <Badge 
                          variant={zone.available ? "default" : "secondary"}
                          className="text-xs"
                        >
                          {zone.distance} mi
                        </Badge>
                      </div>
                      
                      <p className="text-xs text-gray-600 mb-2">{getTypeLabel(zone.type)}</p>
                      <p className="text-xs text-gray-600 mb-2">{zone.address}</p>
                      <p className="text-xs text-gray-700 mb-3">{zone.description}</p>
                      
                      <div className="flex items-center space-x-4 text-xs text-gray-500 mb-3">
                        <div className="flex items-center space-x-1">
                          <Users className="w-3 h-3" />
                          <span>{zone.capacity} capacity</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{zone.hours}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1 mb-3">
                        {zone.amenities.slice(0, 3).map((amenity) => (
                          <Badge key={amenity} variant="outline" className="text-xs">
                            {amenity}
                          </Badge>
                        ))}
                        {zone.amenities.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{zone.amenities.length - 3} more
                          </Badge>
                        )}
                      </div>

                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          onClick={() => getDirections(zone)}
                          className="flex-1 rounded-xl bg-blue-500 hover:bg-blue-600"
                        >
                          <Navigation className="w-3 h-3 mr-1" />
                          Directions
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => callLocation(zone)}
                          className="rounded-xl"
                        >
                          <Phone className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}