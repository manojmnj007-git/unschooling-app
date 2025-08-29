import React, { useState, useRef, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  TextField,
  Button,
  Card,
  CardContent,
  Paper,
  LinearProgress,
  Avatar,
  Grid,
  Chip,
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

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const ChildPage: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi there! I'm your learning buddy! 👋 What would you like to explore today? You can ask me about science, art, nature, space, animals, or anything that makes you curious!",
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate bot response (replacing axios call)
    setTimeout(() => {
      const botResponse = generateBotResponse(inputText);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        isUser: false,
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const generateBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    if (input.includes('space') || input.includes('planet') || input.includes('star')) {
      return "🚀 Space is amazing! Did you know that there are billions of galaxies in the universe? Each galaxy contains millions of stars like our Sun. What fascinates you most about space?";
    }
    
    if (input.includes('animal') || input.includes('pet') || input.includes('dog') || input.includes('cat')) {
      return "🐾 Animals are incredible! They come in all shapes and sizes. Some animals can fly, some can swim, and some can even change colors! What's your favorite animal and why?";
    }
    
    if (input.includes('art') || input.includes('draw') || input.includes('paint')) {
      return "🎨 Art is a wonderful way to express yourself! You can create art with pencils, paint, clay, or even digital tools. What kind of art would you like to make today?";
    }
    
    if (input.includes('science') || input.includes('experiment') || input.includes('chemistry')) {
      return "🔬 Science is all about asking questions and finding answers! We can do simple experiments with things you find at home. What would you like to discover?";
    }
    
    if (input.includes('math') || input.includes('number') || input.includes('count')) {
      return "🔢 Math is everywhere! We use it to count, measure, and solve puzzles. Numbers can be fun when we play games with them. What math problem would you like to solve?";
    }
    
    if (input.includes('book') || input.includes('story') || input.includes('read')) {
      return "📚 Stories take us to amazing places! We can read about adventures, learn about history, or imagine new worlds. What kind of story interests you?";
    }
    
    if (input.includes('music') || input.includes('song') || input.includes('instrument')) {
      return "🎵 Music is like magic for our ears! We can make music with our voices, instruments, or even everyday objects. What kind of music do you enjoy?";
    }
    
    if (input.includes('nature') || input.includes('plant') || input.includes('tree')) {
      return "🌱 Nature is full of wonders! Plants grow from tiny seeds, trees provide oxygen, and flowers come in beautiful colors. What in nature would you like to explore?";
    }
    
    if (input.includes('computer') || input.includes('technology') || input.includes('robot')) {
      return "💻 Technology helps us do amazing things! Computers can solve problems, create art, and even help us learn. What would you like to know about technology?";
    }
    
    if (input.includes('sport') || input.includes('game') || input.includes('play')) {
      return "⚽ Playing games and sports is fun and healthy! We can play alone or with friends. Games help us learn teamwork and strategy. What game would you like to play?";
    }
    
    // Default response for unknown topics
    return "That's an interesting question! I'm here to help you learn about many things. Can you tell me more about what you'd like to explore?";
  };

  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSendMessage();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: Date.now().toString(),
        text: "Hi there! I'm your learning buddy! 👋 What would you like to explore today? You can ask me about science, art, nature, space, animals, or anything that makes you curious!",
        isUser: false,
        timestamp: new Date(),
      },
    ]);
    setError(null);
  };

  const suggestedTopics = [
    { icon: <ExploreIcon />, text: "Tell me about space", color: "#3b82f6" },
    { icon: <SchoolIcon />, text: "How do plants grow?", color: "#10b981" },
    { icon: <LightbulbIcon />, text: "What is electricity?", color: "#f59e0b" },
  ];

  return (
    <div className="page-container">
      <Container maxWidth="lg">
        <Typography variant="h2" component="h1" textAlign="center" gutterBottom sx={{ color: 'white', mb: 4 }}>
          🧠 Learning Buddy Chat
        </Typography>
        
        <Typography variant="h5" component="p" textAlign="center" sx={{ color: 'white', mb: 6, opacity: 0.9 }}>
          Ask me anything! I'm here to help you learn and explore the world around you.
        </Typography>

        {/* Suggested Topics */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h6" component="h3" gutterBottom sx={{ color: 'white', mb: 2 }}>
            💡 Try asking about:
          </Typography>
          <Grid container spacing={2}>
            {suggestedTopics.map((topic, index) => (
              <Grid item xs={12} sm={4} key={index}>
                <Chip
                  icon={topic.icon}
                  label={topic.text}
                  onClick={() => setInputText(topic.text)}
                  sx={{
                    background: topic.color,
                    color: 'white',
                    fontSize: '0.9rem',
                    height: 'auto',
                    padding: '12px 16px',
                    '&:hover': {
                      background: topic.color,
                      opacity: 0.8,
                    },
                  }}
                />
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Chat Container */}
        <Card className="chat-container">
          <CardContent>
            {/* Messages */}
            <Box className="chat-messages">
              {messages.map((message) => (
                <Box
                  key={message.id}
                  sx={{
                    display: 'flex',
                    justifyContent: message.isUser ? 'flex-end' : 'flex-start',
                    mb: 2,
                    alignItems: 'flex-start',
                    gap: 1,
                  }}
                >
                  {!message.isUser && (
                    <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}>
                      <BotIcon />
                    </Avatar>
                  )}
                  <Paper
                    className={`message ${message.isUser ? 'user' : 'bot'}`}
                    sx={{
                      background: message.isUser 
                        ? 'primary.main' 
                        : 'grey.100',
                      color: message.isUser 
                        ? 'white' 
                        : 'text.primary',
                      px: 2,
                      py: 1,
                      borderRadius: 2,
                      maxWidth: '70%',
                      wordBreak: 'break-word',
                    }}
                  >
                    <Typography variant="body1">
                      {message.text}
                    </Typography>
                    <Typography 
                      variant="caption" 
                      sx={{ 
                        opacity: 0.7, 
                        display: 'block', 
                        mt: 0.5 
                      }}
                    >
                      {message.timestamp.toLocaleTimeString()}
                    </Typography>
                  </Paper>
                  {message.isUser && (
                    <Avatar sx={{ bgcolor: 'secondary.main', width: 32, height: 32 }}>
                      <PersonIcon />
                    </Avatar>
                  )}
                </Box>
              ))}
              
              {isTyping && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}>
                    <BotIcon />
                  </Avatar>
                  <Paper sx={{ px: 2, py: 1, borderRadius: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography variant="body2">Thinking</Typography>
                      <LinearProgress sx={{ width: 60, height: 4 }} />
                    </Box>
                  </Paper>
                </Box>
              )}
              
              <div ref={messagesEndRef} />
            </Box>

            {/* Input Area */}
            <Box className="chat-input">
              <TextField
                fullWidth
                multiline
                rows={2}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about science, art, nature, space, animals, or anything that interests you!"
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 3,
                  },
                }}
              />
              <Button
                variant="contained"
                onClick={handleSendMessage}
                disabled={!inputText.trim() || isTyping}
                sx={{
                  borderRadius: 3,
                  px: 3,
                  minWidth: 'auto',
                }}
              >
                <SendIcon />
              </Button>
            </Box>

            {/* Clear Chat Button */}
            <Box sx={{ textAlign: 'center', mt: 2 }}>
              <Button
                variant="outlined"
                onClick={clearChat}
                startIcon={<RefreshIcon />}
                sx={{
                  borderRadius: 3,
                  px: 3,
                }}
              >
                Clear Chat
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </div>
  );
};

export default ChildPage;
