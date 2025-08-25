import React from 'react';
import { Link } from 'react-router-dom';
import {
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Box,
} from '@mui/material';
import {
  Lightbulb as LightbulbIcon,
  Explore as ExploreIcon,
  Psychology as PsychologyIcon,
  TrendingUp as TrendingUpIcon,
  School as SchoolIcon,
  Group as GroupIcon,
} from '@mui/icons-material';

const HomePage: React.FC = () => {
  const features = [
    {
      icon: <LightbulbIcon />,
      title: 'Curiosity-Driven Learning',
      description: 'Children explore topics that genuinely interest them, fostering a love for learning that lasts a lifetime.',
    },
    {
      icon: <ExploreIcon />,
      title: 'Multi-Niche Exploration',
      description: 'Access to diverse subjects from science and art to technology and nature, encouraging interdisciplinary thinking.',
    },
    {
      icon: <PsychologyIcon />,
      title: 'Self-Directed Discovery',
      description: 'Kids learn at their own pace, developing critical thinking and problem-solving skills naturally.',
    },
    {
      icon: <TrendingUpIcon />,
      title: 'Progress Tracking',
      description: 'Monitor learning journeys with detailed analytics and insights into your child\'s educational growth.',
    },
    {
      icon: <SchoolIcon />,
      title: 'Interactive AI Chat',
      description: 'Engage with our friendly chatbot that answers questions and guides learning adventures.',
    },
    {
      icon: <GroupIcon />,
      title: 'Community Learning',
      description: 'Connect with other families embracing alternative education approaches.',
    },
  ];

  return (
    <div className="page-container">
      {/* Hero Section */}
      <Box className="hero-section">
        <Typography variant="h1" component="h1" gutterBottom>
          Unschooling: Where Curiosity Meets Learning
        </Typography>
        <Typography variant="h5" component="p" gutterBottom>
          Empowering children to learn through exploration, discovery, and their natural curiosity.
          No rigid curriculum, just endless possibilities for growth and understanding.
        </Typography>
        <Box sx={{ mt: 4, display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button
            component={Link}
            to="/child"
            variant="contained"
            size="large"
            sx={{
              background: 'white',
              color: '#667eea',
              px: 4,
              py: 2,
              fontSize: '1.1rem',
              '&:hover': {
                background: '#f8f9fa',
                transform: 'translateY(-2px)',
              },
            }}
          >
            Start Learning Journey
          </Button>
          <Button
            component={Link}
            to="/dashboard"
            variant="outlined"
            size="large"
            sx={{
              borderColor: 'white',
              color: 'white',
              px: 4,
              py: 2,
              fontSize: '1.1rem',
              '&:hover': {
                borderColor: 'white',
                background: 'rgba(255, 255, 255, 0.1)',
              },
            }}
          >
            View Progress
          </Button>
        </Box>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h2" component="h2" textAlign="center" gutterBottom>
          Why Choose Unschooling?
        </Typography>
        <Typography variant="h6" component="p" textAlign="center" color="text.secondary" sx={{ mb: 6 }}>
          Our approach breaks free from traditional education constraints, allowing children to develop their unique potential.
        </Typography>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card 
                className="feature-card"
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  background: 'linear-gradient(135deg, #2c3e50, #34495e)',
                  color: 'white',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 8px 25px rgba(0,0,0,0.3)',
                    transition: 'all 0.3s ease-in-out',
                  },
                  transition: 'all 0.3s ease-in-out',
                }}
              >
                <CardContent sx={{ textAlign: 'center', flexGrow: 1 }}>
                  <Box className="feature-icon" sx={{ color: '#3498db', mb: 2 }}>
                    {feature.icon}
                  </Box>
                  <Typography variant="h5" component="h3" gutterBottom sx={{ color: 'white', fontWeight: 'bold' }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body1" sx={{ color: '#ecf0f1', lineHeight: 1.6 }}>
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Call to Action Section */}
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <Card sx={{ background: 'linear-gradient(45deg, #667eea, #764ba2)', color: 'white' }}>
          <CardContent sx={{ py: 6 }}>
            <Typography variant="h3" component="h3" gutterBottom>
              Ready to Transform Learning?
            </Typography>
            <Typography variant="h6" component="p" sx={{ mb: 4, opacity: 0.9 }}>
              Join thousands of families who have discovered the joy of child-led education.
              Start your unschooling journey today!
            </Typography>
            <Button
              component={Link}
              to="/child"
              variant="contained"
              size="large"
              sx={{
                background: 'white',
                color: '#667eea',
                px: 6,
                py: 2,
                fontSize: '1.2rem',
                '&:hover': {
                  background: '#f8f9fa',
                  transform: 'translateY(-2px)',
                },
              }}
            >
              Begin Your Adventure
            </Button>
          </CardContent>
        </Card>
      </Container>
    </div>
  );
};

export default HomePage;
