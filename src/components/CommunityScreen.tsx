import React, { useContext, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { AppContext } from '../App';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { 
  ArrowLeft, 
  Users, 
  MessageCircle, 
  Send, 
  Plus,
  AlertTriangle,
  Thermometer,
  Zap,
  Clock,
  Heart,
  Share2,
  MapPin
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface ChatMessage {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  message: string;
  timestamp: string;
  category: 'flood' | 'heatwave' | 'earthquake' | 'general';
  location?: string;
  isEmergency?: boolean;
}

interface CommunityPost {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  content: string;
  timestamp: string;
  category: 'flood' | 'heatwave' | 'earthquake' | 'general';
  location: string;
  likes: number;
  replies: number;
  isLiked: boolean;
  isEmergency?: boolean;
}

export function CommunityScreen() {
  const context = useContext(AppContext);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [newPost, setNewPost] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'flood' | 'heatwave' | 'earthquake' | 'general'>('all');
  const [showNewPost, setShowNewPost] = useState(false);

  useEffect(() => {
    // Mock chat messages
    setMessages([
      {
        id: '1',
        userId: '2',
        username: 'Sarah M.',
        avatar: '/api/placeholder/32/32',
        message: 'Anyone else experiencing power outages in the Mission District?',
        timestamp: '2 min ago',
        category: 'general',
        location: 'Mission District, SF',
        isEmergency: false
      },
      {
        id: '2',
        userId: '3',
        username: 'Mike Chen',
        avatar: '/api/placeholder/32/32',
        message: 'URGENT: Major flooding on 19th Ave near Golden Gate Park. Avoid the area!',
        timestamp: '5 min ago',
        category: 'flood',
        location: '19th Ave, SF',
        isEmergency: true
      },
      {
        id: '3',
        userId: '4',
        username: 'Emma Rodriguez',
        avatar: '/api/placeholder/32/32',
        message: 'Cooling center at City Hall is open. Free water and AC for everyone.',
        timestamp: '15 min ago',
        category: 'heatwave',
        location: 'City Hall, SF'
      },
      {
        id: '4',
        userId: '5',
        username: 'David Kim',
        avatar: '/api/placeholder/32/32',
        message: 'Just felt a small tremor. Anyone else? Stay safe everyone!',
        timestamp: '1 hour ago',
        category: 'earthquake',
        location: 'SOMA, SF'
      }
    ]);

    // Mock community posts
    setCommunityPosts([
      {
        id: '1',
        userId: '2',
        username: 'Sarah M.',
        avatar: '/api/placeholder/40/40',
        content: 'PSA: Local grocery stores are running low on water bottles. Costco on 10th St still has some in stock as of 30 min ago. Sharing is caring! 💧',
        timestamp: '1 hour ago',
        category: 'general',
        location: 'SOMA, San Francisco',
        likes: 12,
        replies: 3,
        isLiked: false
      },
      {
        id: '2',
        userId: '6',
        username: 'Alex Thompson',
        avatar: '/api/placeholder/40/40',
        content: 'Emergency shelter update: Moscone Center has space available and is accepting pets. They have medical staff on site and are providing meals. #StaySafe',
        timestamp: '2 hours ago',
        category: 'general',
        location: 'Downtown, San Francisco',
        likes: 28,
        replies: 7,
        isLiked: true,
        isEmergency: true
      },
      {
        id: '3',
        userId: '7',
        username: 'Maria Santos',
        avatar: '/api/placeholder/40/40',
        content: 'Heatwave tips from a local nurse: Stay hydrated, wear light colors, and check on elderly neighbors. If you see signs of heat exhaustion, call 911 immediately.',
        timestamp: '4 hours ago',
        category: 'heatwave',
        location: 'Mission District, San Francisco',
        likes: 45,
        replies: 12,
        isLiked: true
      }
    ]);
  }, []);

  const sendMessage = () => {
    if (!newMessage.trim()) return;

    const message: ChatMessage = {
      id: Date.now().toString(),
      userId: context?.user?.id || 'guest',
      username: context?.user?.name || 'Guest User',
      avatar: '/api/placeholder/32/32',
      message: newMessage,
      timestamp: 'now',
      category: 'general',
      location: context?.user?.location?.address || 'San Francisco, CA'
    };

    setMessages(prev => [message, ...prev]);
    setNewMessage('');
    toast.success('Message sent to community!');
  };

  const createPost = () => {
    if (!newPost.trim()) return;

    const post: CommunityPost = {
      id: Date.now().toString(),
      userId: context?.user?.id || 'guest',
      username: context?.user?.name || 'Guest User',
      avatar: '/api/placeholder/40/40',
      content: newPost,
      timestamp: 'now',
      category: 'general',
      location: context?.user?.location?.address || 'San Francisco, CA',
      likes: 0,
      replies: 0,
      isLiked: false
    };

    setCommunityPosts(prev => [post, ...prev]);
    setNewPost('');
    setShowNewPost(false);
    toast.success('Post shared with community!');
  };

  const likePost = (postId: string) => {
    setCommunityPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          isLiked: !post.isLiked,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1
        };
      }
      return post;
    }));
  };

  const filteredMessages = selectedCategory === 'all' 
    ? messages 
    : messages.filter(msg => msg.category === selectedCategory);

  const filteredPosts = selectedCategory === 'all' 
    ? communityPosts 
    : communityPosts.filter(post => post.category === selectedCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'flood': return <AlertTriangle className="w-4 h-4 text-blue-500" />;
      case 'heatwave': return <Thermometer className="w-4 h-4 text-red-500" />;
      case 'earthquake': return <Zap className="w-4 h-4 text-yellow-500" />;
      default: return <MessageCircle className="w-4 h-4 text-gray-500" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'flood': return 'bg-blue-100 text-blue-800';
      case 'heatwave': return 'bg-red-100 text-red-800';
      case 'earthquake': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => context?.setCurrentScreen('home')}
              className="rounded-full"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-lg">Community</h1>
          </div>
          
          <Button
            size="sm"
            onClick={() => setShowNewPost(true)}
            className="rounded-full bg-blue-500 hover:bg-blue-600"
          >
            <Plus className="w-4 h-4 mr-1" />
            Post
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <Tabs defaultValue="chat" className="h-full">
          <TabsList className="grid w-full grid-cols-2 rounded-none bg-white border-b">
            <TabsTrigger value="chat">Live Chat</TabsTrigger>
            <TabsTrigger value="forum">Community</TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="h-full flex flex-col">
            {/* Category Filter */}
            <div className="p-4 bg-white border-b">
              <div className="flex space-x-2 overflow-x-auto pb-2">
                {[
                  { key: 'all', label: 'All', icon: <Users className="w-3 h-3" /> },
                  { key: 'flood', label: 'Flood', icon: <AlertTriangle className="w-3 h-3" /> },
                  { key: 'heatwave', label: 'Heat', icon: <Thermometer className="w-3 h-3" /> },
                  { key: 'earthquake', label: 'Quake', icon: <Zap className="w-3 h-3" /> },
                  { key: 'general', label: 'General', icon: <MessageCircle className="w-3 h-3" /> }
                ].map(category => (
                  <Button
                    key={category.key}
                    variant={selectedCategory === category.key ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category.key as any)}
                    className="rounded-full whitespace-nowrap text-xs"
                  >
                    {category.icon}
                    <span className="ml-1">{category.label}</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 space-y-3 overflow-y-auto">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                {filteredMessages.map((message) => (
                  <Card 
                    key={message.id} 
                    className={`${message.isEmergency ? 'border-red-200 bg-red-50' : ''}`}
                  >
                    <CardContent className="p-3">
                      <div className="flex items-start space-x-3">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={message.avatar} />
                          <AvatarFallback>{message.username.charAt(0)}</AvatarFallback>
                        </Avatar>
                        
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="text-sm">{message.username}</span>
                            <Badge 
                              variant="secondary" 
                              className={`text-xs ${getCategoryColor(message.category)}`}
                            >
                              {getCategoryIcon(message.category)}
                              <span className="ml-1">{message.category}</span>
                            </Badge>
                            {message.isEmergency && (
                              <Badge variant="destructive" className="text-xs">
                                URGENT
                              </Badge>
                            )}
                          </div>
                          
                          <p className="text-sm text-gray-700 mb-2">{message.message}</p>
                          
                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <div className="flex items-center space-x-1">
                              <MapPin className="w-3 h-3" />
                              <span>{message.location}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Clock className="w-3 h-3" />
                              <span>{message.timestamp}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </motion.div>
            </div>

            {/* Message Input */}
            <div className="p-4 bg-white border-t">
              <div className="flex space-x-2">
                <Input
                  type="text"
                  placeholder="Share emergency updates or ask for help..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  className="flex-1 rounded-xl"
                />
                <Button
                  onClick={sendMessage}
                  size="icon"
                  className="rounded-full bg-blue-500 hover:bg-blue-600"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="forum" className="p-4 space-y-4">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {/* Category Filter */}
              <div className="flex space-x-2 overflow-x-auto pb-2 mb-4">
                {[
                  { key: 'all', label: 'All' },
                  { key: 'general', label: 'General' },
                  { key: 'flood', label: 'Flood' },
                  { key: 'heatwave', label: 'Heat Wave' },
                  { key: 'earthquake', label: 'Earthquake' }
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

              <div className="space-y-4">
                {filteredPosts.map((post) => (
                  <Card 
                    key={post.id} 
                    className={`${post.isEmergency ? 'border-red-200 bg-red-50' : ''}`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={post.avatar} />
                          <AvatarFallback>{post.username.charAt(0)}</AvatarFallback>
                        </Avatar>
                        
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="text-sm">{post.username}</span>
                            <Badge 
                              variant="secondary" 
                              className={`text-xs ${getCategoryColor(post.category)}`}
                            >
                              {post.category}
                            </Badge>
                            {post.isEmergency && (
                              <Badge variant="destructive" className="text-xs">
                                EMERGENCY
                              </Badge>
                            )}
                          </div>
                          
                          <p className="text-sm text-gray-700 mb-3">{post.content}</p>
                          
                          <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                            <div className="flex items-center space-x-1">
                              <MapPin className="w-3 h-3" />
                              <span>{post.location}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Clock className="w-3 h-3" />
                              <span>{post.timestamp}</span>
                            </div>
                          </div>

                          <div className="flex items-center space-x-4">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => likePost(post.id)}
                              className={`h-8 px-2 ${post.isLiked ? 'text-red-500' : 'text-gray-500'}`}
                            >
                              <Heart className={`w-4 h-4 mr-1 ${post.isLiked ? 'fill-current' : ''}`} />
                              {post.likes}
                            </Button>
                            
                            <Button variant="ghost" size="sm" className="h-8 px-2 text-gray-500">
                              <MessageCircle className="w-4 h-4 mr-1" />
                              {post.replies}
                            </Button>
                            
                            <Button variant="ghost" size="sm" className="h-8 px-2 text-gray-500">
                              <Share2 className="w-4 h-4" />
                            </Button>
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

      {/* New Post Modal */}
      {showNewPost && (
        <div className="absolute inset-0 bg-black/50 flex items-end z-50">
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className="w-full bg-white rounded-t-xl p-4"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg">Share with Community</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowNewPost(false)}
              >
                Cancel
              </Button>
            </div>
            
            <Textarea
              placeholder="Share emergency updates, resources, or ask for help..."
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              className="mb-4 min-h-[100px]"
            />
            
            <Button
              onClick={createPost}
              className="w-full rounded-xl bg-blue-500 hover:bg-blue-600"
              disabled={!newPost.trim()}
            >
              Share Post
            </Button>
          </motion.div>
        </div>
      )}
    </div>
  );
}