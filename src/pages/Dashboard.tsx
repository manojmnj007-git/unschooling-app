import React, { useState } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Box,
  LinearProgress,
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
  Button,
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  EmojiEvents as TrophyIcon,
  School as SchoolIcon,
  Explore as ExploreIcon,
  Lightbulb as LightbulbIcon,
  Star as StarIcon,
  Timeline as TimelineIcon,
  Psychology as PsychologyIcon,
} from '@mui/icons-material';

interface LearningSession {
  id: string;
  topic: string;
  duration: number; // in minutes
  date: Date;
  questions: number;
  category: string;
}

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  unlocked: boolean;
  progress: number;
}

const Dashboard: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'year'>('week');

  // Mock data - in a real app, this would come from a backend
  const learningSessions: LearningSession[] = [
    {
      id: '1',
      topic: 'Space Exploration',
      duration: 45,
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      questions: 12,
      category: 'Science',
    },
    {
      id: '2',
      topic: 'Animal Kingdom',
      duration: 30,
      date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      questions: 8,
      category: 'Biology',
    },
    {
      id: '3',
      topic: 'Digital Art',
      duration: 60,
      date: new Date(),
      questions: 15,
      category: 'Arts',
    },
    {
      id: '4',
      topic: 'How Computers Work',
      duration: 40,
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      questions: 10,
      category: 'Technology',
    },
  ];

  const achievements: Achievement[] = [
    {
      id: '1',
      name: 'Curious Explorer',
      description: 'Ask 50 questions about different topics',
      icon: <ExploreIcon />,
      unlocked: true,
      progress: 100,
    },
    {
      id: '2',
      name: 'Science Enthusiast',
      description: 'Learn about 10 different science topics',
      icon: <SchoolIcon />,
      unlocked: false,
      progress: 70,
    },
    {
      id: '3',
      name: 'Creative Thinker',
      description: 'Explore 5 different art forms',
      icon: <LightbulbIcon />,
      unlocked: false,
      progress: 40,
    },
    {
      id: '4',
      name: 'Knowledge Seeker',
      description: 'Complete 20 learning sessions',
      icon: <StarIcon />,
      unlocked: false,
      progress: 85,
    },
  ];

  const totalLearningTime = learningSessions.reduce((sum, session) => sum + session.duration, 0);
  const totalQuestions = learningSessions.reduce((sum, session) => sum + session.questions, 0);
  const uniqueTopics = new Set(learningSessions.map(session => session.topic)).size;
  const averageSessionLength = totalLearningTime / learningSessions.length;

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Science': '#667eea',
      'Biology': '#48bb78',
      'Arts': '#ed8936',
      'Technology': '#9f7aea',
    };
    return colors[category] || '#718096';
  };

  return (
    <div className="page-container">
      <Container maxWidth="lg">
        <Typography variant="h2" component="h1" textAlign="center" gutterBottom sx={{ color: 'white', mb: 4 }}>
          📊 Your Learning Dashboard
        </Typography>
        
        <Typography variant="h5" component="p" textAlign="center" sx={{ color: 'white', mb: 6, opacity: 0.9 }}>
          Track your progress and celebrate your achievements in your unschooling journey!
        </Typography>

        {/* Period Selector */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Box sx={{ display: 'inline-flex', bgcolor: 'rgba(255, 255, 255, 0.1)', borderRadius: '25px', p: 0.5 }}>
            {(['week', 'month', 'year'] as const).map((period) => (
              <Button
                key={period}
                variant={selectedPeriod === period ? 'contained' : 'text'}
                onClick={() => setSelectedPeriod(period)}
                sx={{
                  borderRadius: '20px',
                  textTransform: 'capitalize',
                  color: selectedPeriod === period ? 'primary.main' : 'white',
                  bgcolor: selectedPeriod === period ? 'white' : 'transparent',
                  '&:hover': {
                    bgcolor: selectedPeriod === period ? 'white' : 'rgba(255, 255, 255, 0.1)',
                  },
                }}
              >
                {period}
              </Button>
            ))}
          </Box>
        </Box>

        {/* Stats Overview */}
        <Grid container spacing={4} sx={{ mb: 6 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card className="stat-card">
              <CardContent sx={{ textAlign: 'center' }}>
                <Box sx={{ color: 'primary.main', mb: 2 }}>
                  <TimelineIcon sx={{ fontSize: '3rem' }} />
                </Box>
                <Typography className="stat-number" variant="h3">
                  {totalLearningTime}
                </Typography>
                <Typography className="stat-label" variant="h6">
                  Minutes Learned
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card className="stat-card">
              <CardContent sx={{ textAlign: 'center' }}>
                <Box sx={{ color: 'primary.main', mb: 2 }}>
                  <SchoolIcon sx={{ fontSize: '3rem' }} />
                </Box>
                <Typography className="stat-number" variant="h3">
                  {uniqueTopics}
                </Typography>
                <Typography className="stat-label" variant="h6">
                  Topics Explored
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card className="stat-card">
              <CardContent sx={{ textAlign: 'center' }}>
                <Box sx={{ color: 'primary.main', mb: 2 }}>
                  <PsychologyIcon sx={{ fontSize: '3rem' }} />
                </Box>
                <Typography className="stat-number" variant="h3">
                  {totalQuestions}
                </Typography>
                <Typography className="stat-label" variant="h6">
                  Questions Asked
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card className="stat-card">
              <CardContent sx={{ textAlign: 'center' }}>
                <Box sx={{ color: 'primary.main', mb: 2 }}>
                  <TrendingUpIcon sx={{ fontSize: '3rem' }} />
                </Box>
                <Typography className="stat-number" variant="h3">
                  {Math.round(averageSessionLength)}
                </Typography>
                <Typography className="stat-label" variant="h6">
                  Avg. Session (min)
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Grid container spacing={4}>
          {/* Recent Learning Sessions */}
          <Grid item xs={12} lg={8}>
            <Card>
              <CardContent>
                <Typography variant="h4" component="h2" gutterBottom sx={{ color: 'primary.main', mb: 3 }}>
                  🕒 Recent Learning Sessions
                </Typography>
                
                <List>
                  {learningSessions.map((session, index) => (
                    <React.Fragment key={session.id}>
                      <ListItem sx={{ px: 0 }}>
                        <ListItemAvatar>
                          <Avatar sx={{ bgcolor: getCategoryColor(session.category) }}>
                            <SchoolIcon />
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <Typography variant="h6">{session.topic}</Typography>
                              <Chip
                                label={session.category}
                                size="small"
                                sx={{ bgcolor: getCategoryColor(session.category), color: 'white' }}
                              />
                            </Box>
                          }
                          secondary={
                            <Box>
                              <Typography variant="body2" color="text.secondary">
                                {session.date.toLocaleDateString()} • {session.duration} minutes • {session.questions} questions
                              </Typography>
                            </Box>
                          }
                        />
                      </ListItem>
                      {index < learningSessions.length - 1 && <Divider />}
                    </React.Fragment>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>

          {/* Achievements */}
          <Grid item xs={12} lg={4}>
            <Card>
              <CardContent>
                <Typography variant="h4" component="h2" gutterBottom sx={{ color: 'primary.main', mb: 3 }}>
                  🏆 Achievements
                </Typography>
                
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {achievements.map((achievement) => (
                    <Card
                      key={achievement.id}
                      sx={{
                        border: achievement.unlocked ? '2px solid #48bb78' : '2px solid #e2e8f0',
                        opacity: achievement.unlocked ? 1 : 0.8,
                      }}
                    >
                      <CardContent sx={{ py: 2, px: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                          <Box sx={{ color: achievement.unlocked ? '#48bb78' : 'primary.main' }}>
                            {achievement.icon}
                          </Box>
                          <Box sx={{ flexGrow: 1 }}>
                            <Typography variant="h6" component="h4" gutterBottom>
                              {achievement.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" gutterBottom>
                              {achievement.description}
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <LinearProgress
                                variant="determinate"
                                value={achievement.progress}
                                sx={{ flexGrow: 1, height: 8, borderRadius: 4 }}
                              />
                              <Typography variant="caption" color="text.secondary">
                                {achievement.progress}%
                              </Typography>
                            </Box>
                          </Box>
                          {achievement.unlocked && (
                            <TrophyIcon sx={{ color: '#48bb78', fontSize: '2rem' }} />
                          )}
                        </Box>
                      </CardContent>
                    </Card>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Motivation Section */}
        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Card sx={{ background: 'linear-gradient(45deg, #667eea, #764ba2)', color: 'white' }}>
            <CardContent sx={{ py: 4 }}>
              <Typography variant="h4" component="h3" gutterBottom>
                🎉 Amazing Progress!
              </Typography>
              <Typography variant="h6" component="p" sx={{ mb: 3, opacity: 0.9 }}>
                You're doing fantastic! Keep asking questions and exploring what interests you.
                Every question brings you closer to understanding the amazing world around us.
              </Typography>
              <Button
                variant="contained"
                size="large"
                sx={{
                  background: 'white',
                  color: '#667eea',
                  px: 4,
                  py: 2,
                  '&:hover': {
                    background: '#f8f9fa',
                  },
                }}
              >
                Continue Learning
              </Button>
            </CardContent>
          </Card>
        </Box>
      </Container>
    </div>
  );
};

export default Dashboard;
