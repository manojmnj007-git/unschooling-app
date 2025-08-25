const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Mock data (in real app, this would come from database)
const mockUsers = [
  { id: 1, name: 'Alex Johnson', sessions: 45, questions: 156, topics: 12, engagement: 94 },
  { id: 2, name: 'Sarah Chen', sessions: 38, questions: 134, topics: 10, engagement: 87 },
  { id: 3, name: 'Miguel Rodriguez', sessions: 42, questions: 189, topics: 15, engagement: 91 },
  { id: 4, name: 'Emma Wilson', sessions: 29, questions: 98, topics: 8, engagement: 76 }
];

const mockTopics = [
  { name: 'Space Exploration', sessions: 456, questions: 1234, popularity: 95, category: 'Science' },
  { name: 'Animal Kingdom', sessions: 389, questions: 987, popularity: 88, category: 'Biology' },
  { name: 'Digital Art', sessions: 234, questions: 567, popularity: 72, category: 'Arts' },
  { name: 'How Computers Work', sessions: 198, questions: 432, popularity: 68, category: 'Technology' }
];

const mockSystemMetrics = {
  totalUsers: 1247,
  activeUsers: 892,
  totalSessions: 5678,
  avgSessionDuration: 34,
  totalQuestions: 23456,
  systemUptime: 99.8,
  responseTime: 0.8
};

// Enhanced AI Chat System
const aiResponses = {
  // Space & Science
  space: {
    keywords: ['space', 'planet', 'star', 'galaxy', 'universe', 'moon', 'sun', 'earth', 'mars', 'jupiter', 'saturn'],
    responses: [
      "Space is absolutely fascinating! 🌟 Did you know that there are over 100 billion galaxies in the observable universe? Each galaxy contains billions of stars and planets. What would you like to explore first - planets in our solar system, distant stars, or maybe black holes?",
      "The universe is mind-bogglingly huge! 🚀 Our Milky Way galaxy alone has over 200 billion stars. We've discovered thousands of exoplanets orbiting other stars. Would you like to learn about space exploration, the planets, or how stars are born?",
      "Space exploration is incredible! 🛸 We've sent robots to Mars, discovered water on other planets, and even found planets that might support life. What interests you most - space travel, astronomy, or the mysteries of the cosmos?"
    ]
  },
  
  // Animals & Nature
  animals: {
    keywords: ['animal', 'creature', 'pet', 'wildlife', 'nature', 'ecosystem', 'species', 'mammal', 'bird', 'fish', 'insect'],
    responses: [
      "Animals are amazing! 🐾 There are over 8 million species of animals on Earth, from tiny microscopic creatures to massive blue whales. Each one has unique adaptations and behaviors. What would you like to explore - mammals, birds, sea creatures, or prehistoric animals?",
      "Nature is full of incredible creatures! 🌿 Did you know that some animals can change colors, others can fly without wings, and some can even regenerate lost body parts? What fascinates you most about the animal kingdom?",
      "The diversity of life on Earth is incredible! 🦋 From the depths of the ocean to the highest mountains, animals have adapted to survive in every environment. Would you like to learn about endangered species, animal behavior, or how animals communicate?"
    ]
  },
  
  // Art & Creativity
  art: {
    keywords: ['art', 'draw', 'paint', 'create', 'imagination', 'creativity', 'design', 'sculpture', 'music', 'dance'],
    responses: [
      "Art is a wonderful way to express yourself! 🎨 You can create art with pencils, paint, clay, digital tools, or even found objects. Art helps us see the world in new ways and share our feelings. What would you like to create today?",
      "Creativity is like a superpower! ✨ Every artist has a unique style and perspective. Art can tell stories, express emotions, and even change how people think. What inspires you - drawing, painting, sculpture, or digital art?",
      "Making art is so much fun! 🖌️ You don't need to be perfect - art is about expressing yourself and having fun! We could try drawing, painting, making collages, or even creating digital art. What sounds exciting to you?"
    ]
  },
  
  // Technology & How Things Work
  technology: {
    keywords: ['how', 'work', 'why', 'technology', 'computer', 'internet', 'machine', 'electricity', 'engine', 'robot'],
    responses: [
      "Great question! 🤔 Asking 'how' and 'why' is how we learn and discover new things. Scientists, inventors, and curious people like you ask these questions all the time. What specific thing would you like to understand better?",
      "Understanding how things work is fascinating! 🔧 Everything from light bulbs to smartphones works because of science and engineering. We could explore electricity, computers, the internet, or how everyday objects function. What interests you most?",
      "Technology is everywhere around us! 💻 From the device you're using right now to the cars on the road, technology makes our lives easier and more fun. What would you like to learn about - computers, the internet, or how machines work?"
    ]
  },
  
  // Learning & Education
  learning: {
    keywords: ['learn', 'study', 'education', 'school', 'knowledge', 'understand', 'teach', 'student'],
    responses: [
      "Learning is one of the most exciting adventures! 📚 Every day, we discover new things about the world and ourselves. What topic makes you most curious? We could explore science, history, art, or anything that interests you!",
      "Education is like having a key to unlock the world's secrets! 🔑 The more you learn, the more you realize how much there is to discover. What would you like to explore today?",
      "Your curiosity is amazing! 🌟 Learning happens everywhere - not just in classrooms. We can learn from books, experiments, nature, art, and even our mistakes. What would you like to discover today?"
    ]
  },

  // Science & Technology
  science: {
    keywords: ['science', 'scientific', 'experiment', 'research', 'discovery', 'invention', 'physics', 'chemistry', 'biology'],
    responses: [
      "Science is amazing! 🔬 It's how we understand the world around us. Scientists ask questions, make observations, and test their ideas through experiments. What area of science interests you - physics, chemistry, biology, or something else?",
      "Scientific discovery is incredible! 🧪 Every day, scientists around the world make new discoveries that help us understand our universe better. What would you like to explore - how things work, living things, or the laws of nature?",
      "Science is all about curiosity and discovery! 🌟 It helps us understand everything from tiny atoms to giant galaxies. What scientific topic would you like to explore today?"
    ]
  },

  // AI & Technology
  ai_tech: {
    keywords: ['artificial intelligence', 'ai', 'machine learning', 'robot', 'computer', 'technology', 'digital', 'smart', 'automation'],
    responses: [
      "Artificial Intelligence is fascinating! 🤖 It's technology that can learn, think, and solve problems like humans do. AI helps us with things like voice assistants, self-driving cars, and even medical diagnosis. What would you like to know about AI?",
      "AI and technology are changing our world! 💻 From smartphones to robots, technology makes our lives easier and more exciting. What aspect of technology interests you - how computers work, robotics, or something else?",
      "Technology is incredible! 🚀 It helps us communicate, learn, and solve problems in new ways. What would you like to explore - how computers work, artificial intelligence, or other technological innovations?"
    ]
  },

  // History & Culture
  history: {
    keywords: ['history', 'historical', 'ancient', 'past', 'culture', 'civilization', 'war', 'peace', 'king', 'queen'],
    responses: [
      "History is fascinating! 📜 It's like a giant storybook about how humans have lived, worked, and created throughout time. What period of history interests you - ancient times, the middle ages, or more recent events?",
      "Learning about the past helps us understand the present! 🏛️ Every culture and civilization has left behind stories, buildings, and artifacts that tell us about how people lived. What would you like to explore?",
      "History is full of amazing stories! 🎭 From great leaders to ordinary people, every era has fascinating tales to tell. What aspect of history would you like to learn about today?"
    ]
  }
};

// Enhanced chat response function with better matching
const generateAIResponse = (message) => {
  const lowerMessage = message.toLowerCase();
  
  // Check for greetings
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return "Hello there! 😊 I'm so excited to learn with you today! What topic would you like to explore? You can ask me about science, art, nature, space, animals, history, or anything that makes you curious!";
  }
  
  // Check for specific topics with better matching - prioritize longer phrases
  let bestMatch = null;
  let bestScore = 0;
  
  for (const [topic, data] of Object.entries(aiResponses)) {
    let score = 0;
    for (const keyword of data.keywords) {
      if (lowerMessage.includes(keyword)) {
        // Longer keywords get higher scores to avoid false matches
        score += keyword.length * 0.1;
        
        // Bonus points for exact word matches
        if (lowerMessage.includes(` ${keyword} `) || lowerMessage.startsWith(keyword) || lowerMessage.endsWith(keyword)) {
          score += 1;
        }
        
        // Extra bonus for multi-word phrases
        if (keyword.includes(' ')) {
          score += 2;
        }
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = topic;
    }
  }
  
  // If we have a good match, use it
  if (bestMatch && bestScore >= 1.0) {
    const data = aiResponses[bestMatch];
    const randomResponse = data.responses[Math.floor(Math.random() * data.responses.length)];
    return randomResponse;
  }
  
  // Check for specific question types
  if (lowerMessage.includes('what is') || lowerMessage.includes('what are')) {
    return "That's a great question! 🤔 I'd love to help you understand that better. Can you tell me more about what you're asking? The more specific you are, the better I can help!";
  }
  
  if (lowerMessage.includes('can you') || lowerMessage.includes('will you')) {
    return "I'd be happy to help! 😊 I know a lot about many topics, and I'm always learning new things. What would you like me to explain or help you with?";
  }
  
  if (lowerMessage.includes('how do') || lowerMessage.includes('how does')) {
    return "Great question! 🔧 Understanding how things work is fascinating. Can you be more specific about what you'd like to understand? We could explore science, technology, nature, or any other topic!";
  }
  
  // Default encouraging responses
  const defaultResponses = [
    "That's a really interesting question! 🤔 Let me think about it... What specific aspect would you like to explore? I know about science, history, art, nature, space, and many other topics!",
    "I love your curiosity! 🌟 Tell me more about what you'd like to learn. The more details you give me, the better I can help! I'm here to explore any topic with you!",
    "What a great topic to explore! 🚀 What specific aspect interests you most? I'm excited to help you discover new things about science, art, history, nature, or anything else!",
    "That's wonderful! 💡 Learning new things is so much fun. What would you like to know first about this topic? I'm here to help you explore and learn!",
    "I'm excited to help you learn about this! 🎯 Can you tell me more about what you're curious about? The more specific you are, the better I can assist you! I know about many different subjects!"
  ];
  
  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
};

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.get('/api/analytics/overview', (req, res) => {
  res.json(mockSystemMetrics);
});

app.get('/api/analytics/users', (req, res) => {
  res.json(mockUsers);
});

app.get('/api/analytics/topics', (req, res) => {
  res.json(mockTopics);
});

app.post('/api/chat/message', (req, res) => {
  const { message } = req.body;
  
  if (!message || typeof message !== 'string') {
    return res.status(400).json({ 
      error: 'Message is required and must be a string',
      timestamp: new Date().toISOString()
    });
  }
  
  // Generate AI-powered response
  const response = generateAIResponse(message);
  
  // Simulate some processing time for realism
  setTimeout(() => {
    res.json({ 
      response, 
      timestamp: new Date().toISOString(),
      messageId: Date.now().toString()
    });
  }, 500 + Math.random() * 1000); // Random delay between 0.5-1.5 seconds
});

app.post('/api/sessions/start', (req, res) => {
  const { userId, topic } = req.body;
  const session = {
    id: Date.now(),
    userId,
    topic,
    startTime: new Date().toISOString(),
    status: 'active'
  };
  res.json(session);
});

app.put('/api/sessions/:id/end', (req, res) => {
  const { id } = req.params;
  const { duration, questions } = req.body;
  const session = {
    id: parseInt(id),
    endTime: new Date().toISOString(),
    duration,
    questions,
    status: 'completed'
  };
  res.json(session);
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Unschooling App Backend running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🔍 Analytics: http://localhost:${PORT}/api/analytics/overview`);
  console.log(`💬 Chat API: http://localhost:${PORT}/api/chat/message`);
  console.log(`✨ AI Chat System: Active and Ready!`);
});

module.exports = app;
