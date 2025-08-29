import React from 'react';
import { Link } from 'react-router-dom';
import {
  Container,
  Typography,
  Button,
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
import VenezuelanLandscapes3D from '../components/VenezuelanLandscapes3D';

const HomePage: React.FC = () => {
  const features = [
    {
      icon: <LightbulbIcon />,
      title: 'Curiosity-Driven Learning',
      description: 'Children explore topics that genuinely interest them, fostering a love for learning that lasts a lifetime.',
      color: '#3b82f6',
    },
    {
      icon: <ExploreIcon />,
      title: 'Multi-Niche Exploration',
      description: 'Access to diverse subjects from science and art to technology and nature, encouraging interdisciplinary thinking.',
      color: '#8b5cf6',
    },
    {
      icon: <PsychologyIcon />,
      title: 'Self-Directed Discovery',
      description: 'Kids learn at their own pace, developing critical thinking and problem-solving skills naturally.',
      color: '#06b6d4',
    },
    {
      icon: <TrendingUpIcon />,
      title: 'Progress Tracking',
      description: 'Monitor learning journeys with detailed analytics and insights into your child\'s educational growth.',
      color: '#10b981',
    },
    {
      icon: <SchoolIcon />,
      title: 'Interactive AI Chat',
      description: 'Engage with our friendly chatbot that answers questions and guides learning adventures.',
      color: '#f59e0b',
    },
    {
      icon: <GroupIcon />,
      title: 'Community Learning',
      description: 'Connect with other families embracing alternative education approaches.',
      color: '#ef4444',
    },
  ];

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      {/* 3D Venezuelan Landscapes Background */}
      <VenezuelanLandscapes3D />
      
      {/* Hero Section - Montfort Style */}
      <Box 
        className="hero-section" 
        sx={{ 
          position: 'relative', 
          zIndex: 2,
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: '0 20px'
        }}
      >
        <Typography 
          variant="h1" 
          component="h1" 
          gutterBottom
          sx={{
            fontSize: { xs: '2.5rem', md: '4rem', lg: '5rem' },
            fontWeight: 700,
            color: 'white',
            textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5)',
            mb: 3
          }}
        >
          Unschooling: Where Curiosity Meets Learning
        </Typography>
        <Typography 
          variant="h5" 
          component="p" 
          gutterBottom
          sx={{
            fontSize: { xs: '1rem', md: '1.25rem' },
            maxWidth: '800px',
            color: 'rgba(255, 255, 255, 0.9)',
            textShadow: '1px 1px 2px rgba(0, 0, 0, 0.3)',
            mb: 6,
            lineHeight: 1.6
          }}
        >
          Empowering children to learn through exploration, discovery, and their natural curiosity.
          No rigid curriculum, just endless possibilities for growth and understanding.
        </Typography>
        <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button
            component={Link}
            to="/child"
            variant="contained"
            size="large"
            sx={{
              background: 'rgba(255, 255, 255, 0.95)',
              color: '#1e293b',
              px: 6,
              py: 2,
              fontSize: '1.1rem',
              fontWeight: 600,
              borderRadius: '50px',
              backdropFilter: 'blur(10px)',
              '&:hover': {
                background: 'rgba(255, 255, 255, 1)',
                transform: 'translateY(-3px)',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
              },
              transition: 'all 0.3s ease',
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
              borderColor: 'rgba(255, 255, 255, 0.8)',
              color: 'white',
              px: 6,
              py: 2,
              fontSize: '1.1rem',
              fontWeight: 600,
              borderRadius: '50px',
              borderWidth: '2px',
              backdropFilter: 'blur(10px)',
              '&:hover': {
                borderColor: 'white',
                background: 'rgba(255, 255, 255, 0.1)',
                transform: 'translateY(-3px)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            View Progress
          </Button>
        </Box>
      </Box>

      {/* Features Section - Montfort Style Sequential Layout */}
      <Box sx={{ position: 'relative', zIndex: 2, py: 12 }}>
        <Container maxWidth="lg">
          <Typography 
            variant="h2" 
            component="h2" 
            textAlign="center" 
            gutterBottom
            sx={{
              fontSize: { xs: '2rem', md: '3rem' },
              fontWeight: 700,
              color: 'white',
              textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5)',
              mb: 2
            }}
          >
            Why Choose Unschooling?
          </Typography>
          <Typography 
            variant="h6" 
            component="p" 
            textAlign="center" 
            sx={{ 
              mb: 10,
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: { xs: '1rem', md: '1.25rem' },
              maxWidth: '600px',
              mx: 'auto'
            }}
          >
            Our approach breaks free from traditional education constraints, allowing children to develop their unique potential.
          </Typography>

          {/* Sequential Feature Cards */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {features.map((feature, index) => (
              <Box
                key={index}
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', md: index % 2 === 0 ? 'row' : 'row-reverse' },
                  alignItems: 'center',
                  gap: 6,
                  opacity: 0,
                  animation: `fadeInUp 0.8s ease-out ${index * 0.2}s forwards`,
                  '@keyframes fadeInUp': {
                    '0%': {
                      opacity: 0,
                      transform: 'translateY(50px)',
                    },
                    '100%': {
                      opacity: 1,
                      transform: 'translateY(0)',
                    },
                  },
                }}
              >
                {/* Feature Icon */}
                <Box
                  sx={{
                    width: { xs: '120px', md: '200px' },
                    height: { xs: '120px', md: '200px' },
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, ${feature.color}, ${feature.color}dd)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: `0 10px 30px ${feature.color}40`,
                    flexShrink: 0,
                  }}
                >
                  <Box sx={{ color: 'white', fontSize: { xs: '3rem', md: '4rem' } }}>
                    {feature.icon}
                  </Box>
                </Box>

                {/* Feature Content */}
                <Card
                  sx={{
                    flex: 1,
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: '20px',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-5px)',
                      boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)',
                    },
                  }}
                >
                  <CardContent sx={{ p: 4, textAlign: { xs: 'center', md: 'left' } }}>
                    <Typography 
                      variant="h4" 
                      component="h3" 
                      gutterBottom 
                      sx={{ 
                        color: '#1e293b', 
                        fontWeight: 700,
                        mb: 2
                      }}
                    >
                      {feature.title}
                    </Typography>
                    <Typography 
                      variant="body1" 
                      sx={{ 
                        color: '#475569', 
                        lineHeight: 1.7,
                        fontSize: '1.1rem'
                      }}
                    >
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Call to Action Section - Montfort Style */}
      <Box sx={{ position: 'relative', zIndex: 2, py: 12 }}>
        <Container maxWidth="md">
          <Card 
            sx={{ 
              background: 'rgba(255, 255, 255, 0.95)', 
              backdropFilter: 'blur(20px)',
              borderRadius: '30px',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              boxShadow: '0 25px 50px rgba(0, 0, 0, 0.1)',
              overflow: 'hidden',
              position: 'relative',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: 'linear-gradient(90deg, #3b82f6, #8b5cf6, #06b6d4, #10b981, #f59e0b, #ef4444)',
              }
            }}
          >
            <CardContent sx={{ py: 8, px: 6, textAlign: 'center' }}>
              <Typography 
                variant="h3" 
                component="h3" 
                gutterBottom
                sx={{ 
                  color: '#1e293b',
                  fontWeight: 700,
                  mb: 3
                }}
              >
                Ready to Transform Learning?
              </Typography>
              <Typography 
                variant="h6" 
                component="p" 
                sx={{ 
                  mb: 6, 
                  color: '#475569',
                  lineHeight: 1.6,
                  fontSize: '1.1rem'
                }}
              >
                Join thousands of families who have discovered the joy of child-led education.
                Start your unschooling journey today!
              </Typography>
              <Button
                component={Link}
                to="/child"
                variant="contained"
                size="large"
                sx={{
                  background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                  color: 'white',
                  px: 8,
                  py: 3,
                  fontSize: '1.2rem',
                  fontWeight: 600,
                  borderRadius: '50px',
                  boxShadow: '0 10px 30px rgba(59, 130, 246, 0.3)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
                    transform: 'translateY(-3px)',
                    boxShadow: '0 15px 35px rgba(59, 130, 246, 0.4)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Begin Your Adventure
              </Button>
            </CardContent>
          </Card>
        </Container>
      </Box>
    </div>
  );
};

export default HomePage;
