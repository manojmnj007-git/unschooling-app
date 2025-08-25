import React, { useState, useRef, useEffect } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Box,
  TextField,
  Button,
  Grid,
  Chip,
  Avatar,
  Paper,
  Alert,
  CircularProgress,
} from '@mui/material';
import {
  Send as SendIcon,
  SmartToy as BotIcon,
  Person as PersonIcon,
  Lightbulb as LightbulbIcon,
  Explore as ExploreIcon,
  School as SchoolIcon,
  Refresh as RefreshIcon,
} from '@mui/icons-material';
import axios from 'axios';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  isError?: boolean;
}

interface Topic {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: React.ReactNode;
}

const ChildPage: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi there! I'm your learning buddy! 👋 What would you like to explore today? You can ask me about science, art, nature, space, animals, or anything that makes you curious!",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedTopics: Topic[] = [
    {
      id: '1',
      name: 'Space & Planets',
      category: 'Science',
      description: 'Learn about stars, planets, and the universe',
      icon: <ExploreIcon />,
    },
    {
      id: '2',
      name: 'Animals & Nature',
      category: 'Biology',
      description: 'Discover amazing creatures and ecosystems',
      icon: <SchoolIcon />,
    },
    {
      id: '3',
      name: 'Art & Creativity',
      category: 'Arts',
      description: 'Express yourself through colors and imagination',
      icon: <LightbulbIcon />,
    },
    {
      id: '4',
      name: 'How Things Work',
      category: 'Technology',
      description: 'Understand the world around you',
      icon: <BotIcon />,
    },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Enhanced bot response generation with fallback
  const generateBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('space') || lowerMessage.includes('planet') || lowerMessage.includes('star')) {
      return "Space is amazing! 🌟 Did you know that there are billions of galaxies in the universe? Each galaxy contains millions of stars and planets. What would you like to know about space? We could talk about planets, stars, black holes, or even space travel!";
    }
    
    if (lowerMessage.includes('animal') || lowerMessage.includes('creature') || lowerMessage.includes('pet')) {
      return "Animals are fascinating! 🐾 There are over 8 million species of animals on Earth. From tiny insects to giant whales, each one is unique and special. What kind of animals interest you? We could explore mammals, birds, sea creatures, or even prehistoric animals!";
    }
    
    if (lowerMessage.includes('art') || lowerMessage.includes('draw') || lowerMessage.includes('paint')) {
      return "Art is a wonderful way to express yourself! 🎨 You can create art with pencils, paint, clay, or even digital tools. Art helps us see the world in new ways and share our feelings. What would you like to create? We could try drawing, painting, or making sculptures!";
    }
    
    if (lowerMessage.includes('how') || lowerMessage.includes('work') || lowerMessage.includes('why')) {
      return "Great question! 🤔 Asking 'how' and 'why' is how we learn and discover new things. Scientists, inventors, and curious people like you ask these questions all the time. What specific thing would you like to understand better?";
    }
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      return "Hello there! 😊 I'm so excited to learn with you today! What topic would you like to explore? You can ask me anything that makes you curious!";
    }
    
    // Default encouraging response
    const responses = [
      "That's a really interesting question! 🤔 Let me think about it...",
      "I love your curiosity! 🌟 Tell me more about what you'd like to learn.",
      "What a great topic to explore! 🚀 What specific aspect interests you most?",
      "That's wonderful! 💡 Learning new things is so much fun. What would you like to know first?",
      "I'm excited to help you learn about this! 🎯 Can you tell me more about what you're curious about?"
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
  };

  // Try to get response from backend API first, fallback to local generation
  const getBotResponse = async (userMessage: string): Promise<string> => {
    try {
      // Try to get response from backend API
      const response = await axios.post('http://localhost:3001/api/chat/message', {
        message: userMessage
      }, {
        timeout: 5000 // 5 second timeout
      });
      
      if (response.data && response.data.response) {
        return response.data.response;
      }
    } catch (error) {
      console.log('Backend API not available, using local response generation');
    }
    
    // Fallback to local response generation
    return generateBotResponse(userMessage);
  };

  const handleSendMessage = async () => {
    if (!inputText.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);
    setError(null);

    try {
      // Get bot response
      const botResponse = await getBotResponse(inputText);
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error getting bot response:', error);
      
      // Show error message
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "I'm having trouble thinking right now. Let me try to help you with what I know!",
        sender: 'bot',
        timestamp: new Date(),
        isError: true,
      };
      
      setMessages(prev => [...prev, errorMessage]);
      setError('There was an issue getting a response. Please try again.');
    } finally {
      setIsTyping(false);
    }
  };

  const handleTopicClick = (topic: Topic) => {
    const topicMessage = `I'd like to learn about ${topic.name}! Can you tell me more about it?`;
    setInputText(topicMessage);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const clearError = () => {
    setError(null);
  };

  return (
    <div className="page-container">
      <Container maxWidth="lg">
        <Typography variant="h2" component="h1" textAlign="center" gutterBottom sx={{ color: 'white', mb: 4 }}>
          🚀 Your Learning Adventure Starts Here!
        </Typography>
        
        <Typography variant="h5" component="p" textAlign="center" sx={{ color: 'white', mb: 6, opacity: 0.9 }}>
          Ask me anything you're curious about! I'm here to help you explore the amazing world around us.
        </Typography>

        {error && (
          <Alert 
            severity="warning" 
            onClose={clearError}
            sx={{ mb: 3 }}
            action={
              <Button color="inherit" size="small" onClick={clearError}>
                <RefreshIcon />
              </Button>
            }
          >
            {error}
          </Alert>
        )}

        <Grid container spacing={4}>
          {/* Chat Section */}
          <Grid item xs={12} lg={8}>
            <Card className="chat-container">
              <Typography variant="h4" component="h2" gutterBottom sx={{ color: 'primary.main', mb: 3 }}>
                💬 Chat with Your Learning Buddy
              </Typography>
              
              <Box className="chat-messages">
                {messages.map((message) => (
                  <Box
                    key={message.id}
                    sx={{
                      display: 'flex',
                      justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start',
                      mb: 2,
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 1,
                        maxWidth: '80%',
                      }}
                    >
                      {message.sender === 'bot' && (
                        <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}>
                          <BotIcon />
                        </Avatar>
                      )}
                      <Paper
                        className={`message ${message.sender}`}
                        sx={{
                          background: message.sender === 'user' 
                            ? 'primary.main' 
                            : message.isError 
                              ? '#ffebee' 
                              : 'grey.100',
                          color: message.sender === 'user' 
                            ? 'white' 
                            : message.isError 
                              ? '#c62828' 
                              : 'text.primary',
                          px: 2,
                          py: 1,
                          borderRadius: 3,
                          maxWidth: '100%',
                          wordBreak: 'break-word',
                          border: message.isError ? '1px solid #ffcdd2' : 'none',
                        }}
                      >
                        <Typography variant="body1">{message.text}</Typography>
                        <Typography variant="caption" sx={{ opacity: 0.7, display: 'block', mt: 0.5 }}>
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </Typography>
                      </Paper>
                      {message.sender === 'user' && (
                        <Avatar sx={{ bgcolor: 'secondary.main', width: 32, height: 32 }}>
                          <PersonIcon />
                        </Avatar>
                      )}
                    </Box>
                  </Box>
                ))}
                
                {isTyping && (
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                    <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}>
                      <BotIcon />
                    </Avatar>
                    <Paper
                      sx={{
                        background: 'grey.100',
                        px: 2,
                        py: 1,
                        borderRadius: 3,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                      }}
                    >
                      <CircularProgress size={16} />
                      <Typography variant="body2" sx={{ fontStyle: 'italic' }}>
                        Thinking... 🤔
                      </Typography>
                    </Paper>
                  </Box>
                )}
                
                <div ref={messagesEndRef} />
              </Box>

              <Box className="chat-input">
                <TextField
                  fullWidth
                  variant="outlined"
                  placeholder="Ask me anything you're curious about..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={handleKeyPress}
                  disabled={isTyping}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '25px',
                    },
                  }}
                />
                <Button
                  variant="contained"
                  onClick={handleSendMessage}
                  disabled={!inputText.trim() || isTyping}
                  sx={{
                    borderRadius: '50%',
                    minWidth: '56px',
                    height: '56px',
                    background: 'linear-gradient(45deg, #667eea, #764ba2)',
                  }}
                >
                  {isTyping ? <CircularProgress size={24} color="inherit" /> : <SendIcon />}
                </Button>
              </Box>
            </Card>
          </Grid>

          {/* Topics Section */}
          <Grid item xs={12} lg={4}>
            <Card sx={{ height: 'fit-content' }}>
              <CardContent>
                <Typography variant="h5" component="h3" gutterBottom sx={{ color: 'primary.main', mb: 3 }}>
                  🎯 Explore These Topics
                </Typography>
                
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {suggestedTopics.map((topic) => (
                    <Card
                      key={topic.id}
                      sx={{
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'translateY(-2px)',
                          boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
                        },
                      }}
                      onClick={() => handleTopicClick(topic)}
                    >
                      <CardContent sx={{ py: 2, px: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Box sx={{ color: 'primary.main' }}>{topic.icon}</Box>
                          <Box sx={{ flexGrow: 1 }}>
                            <Typography variant="h6" component="h4" gutterBottom>
                              {topic.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" gutterBottom>
                              {topic.description}
                            </Typography>
                            <Chip
                              label={topic.category}
                              size="small"
                              sx={{ bgcolor: 'primary.light', color: 'white' }}
                            />
                          </Box>
                        </Box>
                      </CardContent>
                    </Card>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </div>
  );
};

export default ChildPage;
