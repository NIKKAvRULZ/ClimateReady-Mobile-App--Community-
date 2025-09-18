import React, { useContext, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { AppContext } from '../App';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Checkbox } from './ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  ArrowLeft, 
  Package, 
  CheckCircle2, 
  Circle, 
  Star,
  Trophy,
  Play,
  Book,
  Users,
  Baby,
  Heart,
  Home
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';

interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
  priority: 'high' | 'medium' | 'low';
  category: string;
}

interface Checklist {
  id: string;
  title: string;
  description: string;
  category: 'family' | 'kids' | 'pets' | 'general';
  items: ChecklistItem[];
  progress: number;
  badge?: string;
}

interface EducationalContent {
  id: string;
  title: string;
  type: 'article' | 'video' | 'guide';
  duration: string;
  description: string;
  completed: boolean;
  points: number;
}

export function ToolkitScreen() {
  const context = useContext(AppContext);
  const [checklists, setChecklists] = useState<Checklist[]>([]);
  const [educationalContent, setEducationalContent] = useState<EducationalContent[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'family' | 'kids' | 'pets' | 'general'>('all');

  useEffect(() => {
    // Mock checklists data
    setChecklists([
      {
        id: '1',
        title: 'Basic Emergency Kit',
        description: 'Essential supplies every household needs',
        category: 'general',
        progress: 60,
        badge: 'emergency_ready',
        items: [
          { id: '1-1', text: 'Water (1 gallon per person per day for 3 days)', completed: true, priority: 'high', category: 'water' },
          { id: '1-2', text: 'Non-perishable food (3-day supply)', completed: true, priority: 'high', category: 'food' },
          { id: '1-3', text: 'Battery-powered or hand crank radio', completed: true, priority: 'high', category: 'communication' },
          { id: '1-4', text: 'Flashlight and extra batteries', completed: false, priority: 'high', category: 'lighting' },
          { id: '1-5', text: 'First aid kit', completed: false, priority: 'high', category: 'medical' },
          { id: '1-6', text: 'Whistle for signaling help', completed: false, priority: 'medium', category: 'safety' },
          { id: '1-7', text: 'Dust masks and plastic sheeting', completed: false, priority: 'medium', category: 'safety' },
          { id: '1-8', text: 'Moist towelettes and garbage bags', completed: false, priority: 'low', category: 'sanitation' },
          { id: '1-9', text: 'Manual can opener', completed: false, priority: 'medium', category: 'tools' },
          { id: '1-10', text: 'Cell phone with chargers and backup battery', completed: true, priority: 'high', category: 'communication' }
        ]
      },
      {
        id: '2',
        title: 'Family Communication Plan',
        description: 'Ensure your family knows how to connect',
        category: 'family',
        progress: 25,
        items: [
          { id: '2-1', text: 'Emergency contact information for all family members', completed: true, priority: 'high', category: 'contact' },
          { id: '2-2', text: 'Out-of-area contact person', completed: false, priority: 'high', category: 'contact' },
          { id: '2-3', text: 'Local meeting places (neighborhood and out-of-area)', completed: false, priority: 'high', category: 'location' },
          { id: '2-4', text: 'Work and school emergency plans', completed: false, priority: 'medium', category: 'plans' }
        ]
      },
      {
        id: '3',
        title: 'Kids Emergency Kit',
        description: 'Special items for children during emergencies',
        category: 'kids',
        progress: 80,
        items: [
          { id: '3-1', text: 'Comfort items (favorite toy, blanket)', completed: true, priority: 'high', category: 'comfort' },
          { id: '3-2', text: 'Games, books, and activities', completed: true, priority: 'medium', category: 'entertainment' },
          { id: '3-3', text: 'Child medications and supplies', completed: true, priority: 'high', category: 'medical' },
          { id: '3-4', text: 'Emergency contact cards for children', completed: true, priority: 'high', category: 'safety' },
          { id: '3-5', text: 'Extra clothes and shoes', completed: false, priority: 'medium', category: 'clothing' }
        ]
      },
      {
        id: '4',
        title: 'Pet Emergency Kit',
        description: 'Don\'t forget your furry family members',
        category: 'pets',
        progress: 40,
        items: [
          { id: '4-1', text: 'Pet food and water (3-day supply)', completed: true, priority: 'high', category: 'food' },
          { id: '4-2', text: 'Pet medications and medical records', completed: true, priority: 'high', category: 'medical' },
          { id: '4-3', text: 'Collar with ID tags and leash/harness', completed: false, priority: 'high', category: 'identification' },
          { id: '4-4', text: 'Pet carrier or crate', completed: false, priority: 'high', category: 'transport' },
          { id: '4-5', text: 'Pet comfort items and toys', completed: false, priority: 'low', category: 'comfort' }
        ]
      }
    ]);

    // Mock educational content
    setEducationalContent([
      {
        id: '1',
        title: 'Understanding Emergency Alerts',
        type: 'article',
        duration: '5 min read',
        description: 'Learn about different types of weather alerts and what actions to take.',
        completed: false,
        points: 50
      },
      {
        id: '2',
        title: 'Creating Your Family Emergency Plan',
        type: 'video',
        duration: '10 min watch',
        description: 'Step-by-step guide to developing a comprehensive family emergency plan.',
        completed: true,
        points: 100
      },
      {
        id: '3',
        title: 'Heat Wave Safety Guide',
        type: 'guide',
        duration: '8 min read',
        description: 'Essential tips for staying safe during extreme heat events.',
        completed: false,
        points: 75
      },
      {
        id: '4',
        title: 'Wildfire Evacuation Basics',
        type: 'video',
        duration: '12 min watch',
        description: 'What to do when wildfire threatens your area.',
        completed: false,
        points: 125
      }
    ]);
  }, []);

  const toggleChecklistItem = (checklistId: string, itemId: string) => {
    setChecklists(prev => prev.map(checklist => {
      if (checklist.id === checklistId) {
        const updatedItems = checklist.items.map(item => {
          if (item.id === itemId) {
            return { ...item, completed: !item.completed };
          }
          return item;
        });
        
        const completedCount = updatedItems.filter(item => item.completed).length;
        const progress = Math.round((completedCount / updatedItems.length) * 100);
        
        // Award points for completion
        if (!checklist.items.find(item => item.id === itemId)?.completed && 
            updatedItems.find(item => item.id === itemId)?.completed) {
          toast.success('Great job! +10 points earned');
          
          // Update user points if available
          if (context?.user) {
            const updatedUser = {
              ...context.user,
              gamification: {
                ...context.user.gamification,
                points: context.user.gamification.points + 10
              }
            };
            localStorage.setItem('climateready_user', JSON.stringify(updatedUser));
            context.setUser(updatedUser);
          }
        }
        
        return { ...checklist, items: updatedItems, progress };
      }
      return checklist;
    }));
  };

  const completeEducationalContent = (contentId: string) => {
    setEducationalContent(prev => prev.map(content => {
      if (content.id === contentId && !content.completed) {
        toast.success(`Completed! +${content.points} points earned`);
        
        // Update user points if available
        if (context?.user) {
          const updatedUser = {
            ...context.user,
            gamification: {
              ...context.user.gamification,
              points: context.user.gamification.points + content.points
            }
          };
          localStorage.setItem('climateready_user', JSON.stringify(updatedUser));
          context.setUser(updatedUser);
        }
        
        return { ...content, completed: true };
      }
      return content;
    }));
  };

  const filteredChecklists = selectedCategory === 'all' 
    ? checklists 
    : checklists.filter(checklist => checklist.category === selectedCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'family': return <Users className="w-4 h-4" />;
      case 'kids': return <Baby className="w-4 h-4" />;  
      case 'pets': return <Heart className="w-4 h-4" />;
      case 'general': return <Home className="w-4 h-4" />;
      default: return <Package className="w-4 h-4" />;
    }
  };

  const getContentIcon = (type: string) => {
    switch (type) {
      case 'video': return <Play className="w-4 h-4" />;
      case 'guide': return <Book className="w-4 h-4" />;
      default: return <Book className="w-4 h-4" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-500';
      case 'medium': return 'text-yellow-500';
      case 'low': return 'text-green-500';
      default: return 'text-gray-500';
    }
  };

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
          <h1 className="text-lg">Preparedness Toolkit</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <Tabs defaultValue="checklists" className="h-full">
          <TabsList className="grid w-full grid-cols-2 rounded-none bg-white border-b">
            <TabsTrigger value="checklists">Checklists</TabsTrigger>
            <TabsTrigger value="education">Education</TabsTrigger>
          </TabsList>

          <TabsContent value="checklists" className="p-4 space-y-4">
            {/* Category Filter */}
            <div className="flex space-x-2 overflow-x-auto pb-2">
              {[
                { key: 'all', label: 'All' },
                { key: 'general', label: 'General' },
                { key: 'family', label: 'Family' },
                { key: 'kids', label: 'Kids' },
                { key: 'pets', label: 'Pets' }
              ].map(category => (
                <Button
                  key={category.key}
                  variant={selectedCategory === category.key ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.key as any)}
                  className="rounded-full whitespace-nowrap"
                >
                  {category.label}
                </Button>
              ))}
            </div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              {filteredChecklists.map((checklist) => (
                <Card key={checklist.id} className="overflow-hidden">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <div className="flex-shrink-0 mt-1">
                          {getCategoryIcon(checklist.category)}
                        </div>
                        <div>
                          <CardTitle className="text-base">{checklist.title}</CardTitle>
                          <p className="text-sm text-gray-600 mt-1">{checklist.description}</p>
                        </div>
                      </div>
                      {checklist.badge && (
                        <Badge variant="secondary" className="ml-2">
                          <Star className="w-3 h-3 mr-1" />
                          Badge
                        </Badge>
                      )}
                    </div>
                    
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-gray-600">Progress</span>
                        <span className={`${checklist.progress === 100 ? 'text-green-600' : 'text-gray-600'}`}>
                          {checklist.items.filter(item => item.completed).length}/{checklist.items.length} completed
                        </span>
                      </div>
                      <Progress value={checklist.progress} className="h-2" />
                    </div>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <div className="space-y-2">
                      {checklist.items.map((item) => (
                        <div key={item.id} className="flex items-start space-x-3 p-2 rounded-lg hover:bg-gray-50">
                          <Checkbox
                            checked={item.completed}
                            onCheckedChange={() => toggleChecklistItem(checklist.id, item.id)}
                            className="mt-0.5"
                          />
                          <div className="flex-1">
                            <p className={`text-sm ${item.completed ? 'line-through text-gray-500' : 'text-gray-700'}`}>
                              {item.text}
                            </p>
                            <div className="flex items-center space-x-2 mt-1">
                              <div className={`w-2 h-2 rounded-full ${getPriorityColor(item.priority).replace('text-', 'bg-')}`} />
                              <span className={`text-xs ${getPriorityColor(item.priority)}`}>
                                {item.priority} priority
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="education" className="p-4 space-y-4">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {/* Hero Image */}
              <Card className="border-0 mb-4">
                <CardContent className="p-0">
                  <div className="relative h-32 rounded-lg overflow-hidden">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1624638760852-8ede1666ab07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWVyZ2VuY3klMjBzdXBwbGllcyUyMGNoZWNrbGlzdHxlbnwxfHx8fDE3NTc1NzkxNjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt="Emergency preparedness education"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="text-center text-white">
                        <Book className="w-8 h-8 mx-auto mb-2" />
                        <h3 className="text-sm">Learn & Earn Points</h3>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-3">
                <h2 className="text-lg text-gray-800">Educational Content</h2>
                
                {educationalContent.map((content) => (
                  <Card 
                    key={content.id} 
                    className={`cursor-pointer transition-all ${
                      content.completed ? 'bg-green-50 border-green-200' : 'hover:shadow-md'
                    }`}
                    onClick={() => !content.completed && completeEducationalContent(content.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                          content.completed ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-600'
                        }`}>
                          {content.completed ? <CheckCircle2 className="w-5 h-5" /> : getContentIcon(content.type)}
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="text-sm">{content.title}</h3>
                            <div className="flex items-center space-x-2">
                              {content.completed && <Trophy className="w-4 h-4 text-yellow-500" />}
                              <Badge variant="secondary" className="text-xs">
                                +{content.points} pts
                              </Badge>
                            </div>
                          </div>
                          
                          <p className="text-xs text-gray-600 mb-2">{content.description}</p>
                          
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500">{content.duration}</span>
                            {content.completed ? (
                              <Badge className="bg-green-500 text-xs">Completed</Badge>
                            ) : (
                              <Button size="sm" variant="ghost" className="text-blue-500 p-0 h-auto text-xs">
                                {content.type === 'video' ? 'Watch' : 'Read'} →
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}