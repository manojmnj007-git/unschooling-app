import React, { useState } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Button,
  Tabs,
  Tab,
  LinearProgress,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  People as PeopleIcon,
  School as SchoolIcon,
  Psychology as PsychologyIcon,
  Timeline as TimelineIcon,
  EmojiEvents as TrophyIcon,
  Explore as ExploreIcon,
  Lightbulb as LightbulbIcon,
  Star as StarIcon,
  Assessment as AssessmentIcon,
  Insights as InsightsIcon,
  Analytics as AnalyticsIcon,
} from '@mui/icons-material';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

interface UserActivity {
  id: string;
  name: string;
  sessions: number;
  questions: number;
  topics: number;
  lastActive: Date;
  engagement: number;
}

interface TopicAnalytics {
  name: string;
  sessions: number;
  questions: number;
  avgDuration: number;
  popularity: number;
  category: string;
}

interface SystemMetrics {
  totalUsers: number;
  activeUsers: number;
  totalSessions: number;
  avgSessionDuration: number;
  totalQuestions: number;
  systemUptime: number;
  responseTime: number;
}

const FounderDashboard: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  const [timeRange, setTimeRange] = useState('30');

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  // Mock data - in a real app, this would come from a backend
  const systemMetrics: SystemMetrics = {
    totalUsers: 1247,
    activeUsers: 892,
    totalSessions: 5678,
    avgSessionDuration: 34,
    totalQuestions: 23456,
    systemUptime: 99.8,
    responseTime: 0.8,
  };

  const userActivities: UserActivity[] = [
    {
      id: '1',
      name: 'Alex Johnson',
      sessions: 45,
      questions: 156,
      topics: 12,
      lastActive: new Date(),
      engagement: 94,
    },
    {
      id: '2',
      name: 'Sarah Chen',
      sessions: 38,
      questions: 134,
      topics: 10,
      lastActive: new Date(Date.now() - 24 * 60 * 60 * 1000),
      engagement: 87,
    },
    {
      id: '3',
      name: 'Miguel Rodriguez',
      sessions: 42,
      questions: 189,
      topics: 15,
      lastActive: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      engagement: 91,
    },
    {
      id: '4',
      name: 'Emma Wilson',
      sessions: 29,
      questions: 98,
      topics: 8,
      lastActive: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      engagement: 76,
    },
  ];

  const topicAnalytics: TopicAnalytics[] = [
    {
      name: 'Space Exploration',
      sessions: 456,
      questions: 1234,
      avgDuration: 42,
      popularity: 95,
      category: 'Science',
    },
    {
      name: 'Animal Kingdom',
      sessions: 389,
      questions: 987,
      avgDuration: 38,
      popularity: 88,
      category: 'Biology',
    },
    {
      name: 'Digital Art',
      sessions: 234,
      questions: 567,
      avgDuration: 55,
      popularity: 72,
      category: 'Arts',
    },
    {
      name: 'How Computers Work',
      sessions: 198,
      questions: 432,
      avgDuration: 41,
      popularity: 68,
      category: 'Technology',
    },
  ];

  const getEngagementColor = (engagement: number) => {
    if (engagement >= 90) return '#48bb78';
    if (engagement >= 80) return '#ed8936';
    return '#e53e3e';
  };

  const getPopularityColor = (popularity: number) => {
    if (popularity >= 90) return '#48bb78';
    if (popularity >= 80) return '#ed8936';
    if (popularity >= 70) return '#9f7aea';
    return '#718096';
  };

  return (
    <div className="page-container">
      <Container maxWidth="xl">
        <Typography variant="h2" component="h1" textAlign="center" gutterBottom sx={{ color: 'white', mb: 4 }}>
          🚀 Founder Dashboard
        </Typography>
        
        <Typography variant="h5" component="p" textAlign="center" sx={{ color: 'white', mb: 6, opacity: 0.9 }}>
          Comprehensive insights into your unschooling platform's performance and user engagement
        </Typography>

        {/* Time Range Selector */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <FormControl sx={{ minWidth: 200 }}>
            <InputLabel sx={{ color: 'white' }}>Time Range</InputLabel>
            <Select
              value={timeRange}
              label="Time Range"
              onChange={(e) => setTimeRange(e.target.value)}
              sx={{
                color: 'white',
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                },
                '&:hover .MuiOutlinedInput-notchedOutline': {
                  borderColor: 'rgba(255, 255, 255, 0.5)',
                },
                '& .MuiSvgIcon-root': {
                  color: 'white',
                },
              }}
            >
              <MenuItem value="7">Last 7 days</MenuItem>
              <MenuItem value="30">Last 30 days</MenuItem>
              <MenuItem value="90">Last 90 days</MenuItem>
              <MenuItem value="365">Last year</MenuItem>
            </Select>
          </FormControl>
        </Box>

        {/* System Overview Cards */}
        <Grid container spacing={4} sx={{ mb: 6 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card className="stat-card">
              <CardContent sx={{ textAlign: 'center' }}>
                <Box sx={{ color: 'primary.main', mb: 2 }}>
                  <PeopleIcon sx={{ fontSize: '3rem' }} />
                </Box>
                <Typography className="stat-number" variant="h3">
                  {systemMetrics.totalUsers.toLocaleString()}
                </Typography>
                <Typography className="stat-label" variant="h6">
                  Total Users
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {systemMetrics.activeUsers} active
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
                  {systemMetrics.totalSessions.toLocaleString()}
                </Typography>
                <Typography className="stat-label" variant="h6">
                  Learning Sessions
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {systemMetrics.avgSessionDuration} min avg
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
                  {systemMetrics.totalQuestions.toLocaleString()}
                </Typography>
                <Typography className="stat-label" variant="h6">
                  Questions Asked
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Curiosity in action!
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card className="stat-card">
              <CardContent sx={{ textAlign: 'center' }}>
                <Box sx={{ color: 'primary.main', mb: 2 }}>
                  <TimelineIcon sx={{ fontSize: '3rem' }} />
                </Box>
                <Typography className="stat-number" variant="h3">
                  {systemMetrics.systemUptime}%
                </Typography>
                <Typography className="stat-label" variant="h6">
                  System Uptime
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {systemMetrics.responseTime}s response
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Tabs for Different Analytics Views */}
        <Card sx={{ mb: 4 }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs value={tabValue} onChange={handleTabChange} aria-label="dashboard tabs">
              <Tab label="User Analytics" icon={<PeopleIcon />} iconPosition="start" />
              <Tab label="Topic Performance" icon={<SchoolIcon />} iconPosition="start" />
              <Tab label="System Health" icon={<AssessmentIcon />} iconPosition="start" />
              <Tab label="Insights" icon={<InsightsIcon />} iconPosition="start" />
            </Tabs>
          </Box>

          {/* User Analytics Tab */}
          <TabPanel value={tabValue} index={0}>
            <Typography variant="h4" component="h2" gutterBottom sx={{ color: 'primary.main', mb: 3 }}>
              👥 User Engagement Analytics
            </Typography>
            
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>User</TableCell>
                    <TableCell align="center">Sessions</TableCell>
                    <TableCell align="center">Questions</TableCell>
                    <TableCell align="center">Topics</TableCell>
                    <TableCell align="center">Last Active</TableCell>
                    <TableCell align="center">Engagement</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {userActivities.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Avatar sx={{ bgcolor: 'primary.main' }}>
                            {user.name.charAt(0)}
                          </Avatar>
                          <Typography variant="body1" fontWeight={600}>
                            {user.name}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell align="center">{user.sessions}</TableCell>
                      <TableCell align="center">{user.questions}</TableCell>
                      <TableCell align="center">{user.topics}</TableCell>
                      <TableCell align="center">
                        {user.lastActive.toLocaleDateString()}
                      </TableCell>
                      <TableCell align="center">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <LinearProgress
                            variant="determinate"
                            value={user.engagement}
                            sx={{
                              width: 60,
                              height: 8,
                              borderRadius: 4,
                              bgcolor: 'grey.200',
                              '& .MuiLinearProgress-bar': {
                                bgcolor: getEngagementColor(user.engagement),
                              },
                            }}
                          />
                          <Typography variant="body2" color="text.secondary">
                            {user.engagement}%
                          </Typography>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </TabPanel>

          {/* Topic Performance Tab */}
          <TabPanel value={tabValue} index={1}>
            <Typography variant="h4" component="h2" gutterBottom sx={{ color: 'primary.main', mb: 3 }}>
              📚 Topic Performance Analysis
            </Typography>
            
            <Grid container spacing={3}>
              {topicAnalytics.map((topic) => (
                <Grid item xs={12} md={6} key={topic.name}>
                  <Card>
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Box>
                          <Typography variant="h6" component="h3" gutterBottom>
                            {topic.name}
                          </Typography>
                          <Chip
                            label={topic.category}
                            size="small"
                            sx={{ bgcolor: 'primary.light', color: 'white' }}
                          />
                        </Box>
                        <Typography
                          variant="h4"
                          sx={{ color: getPopularityColor(topic.popularity), fontWeight: 700 }}
                        >
                          {topic.popularity}%
                        </Typography>
                      </Box>
                      
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          Popularity Score
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={topic.popularity}
                          sx={{
                            height: 8,
                            borderRadius: 4,
                            bgcolor: 'grey.200',
                            '& .MuiLinearProgress-bar': {
                              bgcolor: getPopularityColor(topic.popularity),
                            },
                          }}
                        />
                      </Box>

                      <Grid container spacing={2}>
                        <Grid item xs={6}>
                          <Typography variant="body2" color="text.secondary">
                            Sessions
                          </Typography>
                          <Typography variant="h6">{topic.sessions}</Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="body2" color="text.secondary">
                            Questions
                          </Typography>
                          <Typography variant="h6">{topic.questions}</Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="body2" color="text.secondary">
                            Avg Duration
                          </Typography>
                          <Typography variant="h6">{topic.avgDuration} min</Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="body2" color="text.secondary">
                            Category
                          </Typography>
                          <Typography variant="h6">{topic.category}</Typography>
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </TabPanel>

          {/* System Health Tab */}
          <TabPanel value={tabValue} index={2}>
            <Typography variant="h4" component="h2" gutterBottom sx={{ color: 'primary.main', mb: 3 }}>
              🔧 System Health & Performance
            </Typography>
            
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h5" component="h3" gutterBottom sx={{ color: 'primary.main' }}>
                      System Metrics
                    </Typography>
                    <List>
                      <ListItem>
                        <ListItemAvatar>
                          <Avatar sx={{ bgcolor: 'success.main' }}>
                            <TimelineIcon />
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary="System Uptime"
                          secondary={`${systemMetrics.systemUptime}% - Excellent performance`}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemAvatar>
                          <Avatar sx={{ bgcolor: 'info.main' }}>
                            <AssessmentIcon />
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary="Response Time"
                          secondary={`${systemMetrics.responseTime} seconds - Fast response`}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemAvatar>
                          <Avatar sx={{ bgcolor: 'warning.main' }}>
                            <PeopleIcon />
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary="Active Users"
                          secondary={`${systemMetrics.activeUsers} users currently online`}
                        />
                      </ListItem>
                    </List>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h5" component="h3" gutterBottom sx={{ color: 'primary.main' }}>
                      Performance Indicators
                    </Typography>
                    <Box sx={{ mb: 3 }}>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        User Growth Rate
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={75}
                        sx={{ height: 12, borderRadius: 6, mb: 2 }}
                      />
                      <Typography variant="body2">75% - Growing steadily</Typography>
                    </Box>
                    
                    <Box sx={{ mb: 3 }}>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Content Engagement
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={88}
                        sx={{ height: 12, borderRadius: 6, mb: 2 }}
                      />
                      <Typography variant="body2">88% - High engagement</Typography>
                    </Box>
                    
                    <Box>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Learning Effectiveness
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={92}
                        sx={{ height: 12, borderRadius: 6, mb: 2 }}
                      />
                      <Typography variant="body2">92% - Excellent results</Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </TabPanel>

          {/* Insights Tab */}
          <TabPanel value={tabValue} index={3}>
            <Typography variant="h4" component="h2" gutterBottom sx={{ color: 'primary.main', mb: 3 }}>
              💡 Key Insights & Recommendations
            </Typography>
            
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <Card sx={{ border: '2px solid #48bb78' }}>
                  <CardContent>
                    <Typography variant="h5" component="h3" gutterBottom sx={{ color: '#48bb78' }}>
                      🎯 Top Performing Areas
                    </Typography>
                    <List>
                      <ListItem>
                        <ListItemAvatar>
                          <Avatar sx={{ bgcolor: '#48bb78' }}>
                            <StarIcon />
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary="Science Topics"
                          secondary="Space exploration shows highest engagement (95%)"
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemAvatar>
                          <Avatar sx={{ bgcolor: '#48bb78' }}>
                            <TrophyIcon />
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary="User Retention"
                          secondary="87% of users return within 7 days"
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemAvatar>
                          <Avatar sx={{ bgcolor: '#48bb78' }}>
                            <LightbulbIcon />
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary="Question Quality"
                          secondary="Average 4.2 questions per session"
                        />
                      </ListItem>
                    </List>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} md={6}>
                <Card sx={{ border: '2px solid #ed8936' }}>
                  <CardContent>
                    <Typography variant="h5" component="h3" gutterBottom sx={{ color: '#ed8936' }}>
                      🚀 Growth Opportunities
                    </Typography>
                    <List>
                      <ListItem>
                        <ListItemAvatar>
                          <Avatar sx={{ bgcolor: '#ed8936' }}>
                            <ExploreIcon />
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary="Expand Art Content"
                          secondary="Digital art shows potential for growth"
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemAvatar>
                          <Avatar sx={{ bgcolor: '#ed8936' }}>
                            <SchoolIcon />
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary="Technology Topics"
                          secondary="Consider adding coding and robotics"
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemAvatar>
                          <Avatar sx={{ bgcolor: '#ed8936' }}>
                            <PsychologyIcon />
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary="Social Learning"
                          secondary="Implement peer-to-peer learning features"
                        />
                      </ListItem>
                    </List>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            {/* Action Items */}
            <Card sx={{ mt: 4, background: 'linear-gradient(45deg, #667eea, #764ba2)', color: 'white' }}>
              <CardContent sx={{ py: 4 }}>
                <Typography variant="h4" component="h3" gutterBottom>
                  🎯 Recommended Actions
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={4}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="h6" gutterBottom>
                        Immediate (1-2 weeks)
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        • Add more interactive content for art topics<br/>
                        • Optimize chatbot responses for technology questions<br/>
                        • Implement user feedback collection
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="h6" gutterBottom>
                        Short-term (1-2 months)
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        • Develop coding and robotics curriculum<br/>
                        • Add collaborative learning features<br/>
                        • Enhance progress tracking analytics
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Box sx={{ textAlign: 'center' }}>
                      <Typography variant="h6" gutterBottom>
                        Long-term (3-6 months)
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        • AI-powered personalized learning paths<br/>
                        • Virtual reality learning experiences<br/>
                        • Global learning community features
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </TabPanel>
        </Card>
      </Container>
    </div>
  );
};

export default FounderDashboard;
