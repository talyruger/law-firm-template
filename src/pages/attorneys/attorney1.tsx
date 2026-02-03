import React from 'react';
import { Container, Typography, Box, Paper, Grid, Card, CardContent, List, ListItem, ListItemText, Divider, Button } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { Helmet } from 'react-helmet-async';
import { Link as RouterLink } from 'react-router-dom';

const Attorney1: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Buzzy Gardner | Attorney at Law</title>
        <meta name="description" content="Meet Buzzy Gardner, Attorney at Law with over 30 years of experience specializing in child support, family law, and criminal defense." />
      </Helmet>

      {/* Breadcrumb */}
      <Box sx={{ bgcolor: 'background.paper', py: 2, borderBottom: 1, borderColor: 'divider' }}>
        <Container>
          <Typography variant="body2" color="text.secondary">
            <RouterLink to="/" style={{ textDecoration: 'none', color: 'inherit' }}>Home</RouterLink> | 
            <RouterLink to="/about" style={{ textDecoration: 'none', color: 'inherit' }}> About</RouterLink> | 
            Buzzy Gardner
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Grid container spacing={4}>
          {/* Left Column - Photo and Basic Info */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, textAlign: 'center' }}>
              <Box
                component="img"
                src="/images/attorney-diverse-1.jpg"
                alt="Buzzy Gardner"
                sx={{
                  width: '100%',
                  maxWidth: 300,
                  height: 'auto',
                  borderRadius: 2,
                  boxShadow: 3,
                  mb: 3
                }}
              />
              
              <Typography variant="h5" gutterBottom>
                Contact Information
              </Typography>
              <Box sx={{ mb: 2 }}>
                <Button
                  component="a"
                  href="tel:+9194966562"
                  variant="contained"
                  color="primary"
                  startIcon={<PhoneIcon />}
                >
                  (919) 496-6562
                </Button>
                <Button
                  component="a"
                  href="mailto:tagardnerjr@gmail.com"
                  startIcon={<EmailIcon />}
                  sx={{ justifyContent: 'flex-start', width: '100%', mb: 1 }}
                >
                  tagardnerjr@gmail.com
                </Button>
                <Button
                  component="a"
                  href="https://www.linkedin.com/in/buzzy-gardner-53900629/"
                  target="_blank"
                  rel="noopener noreferrer"
                  startIcon={<LinkedInIcon />}
                  sx={{ justifyContent: 'flex-start', width: '100%' }}
                >
                  LinkedIn Profile
                </Button>
              </Box>
              
            </Paper>
          </Grid>

          {/* Right Column - Detailed Information */}
          <Grid item xs={12} md={8}>
            {/* About Section */}
            <Paper sx={{ p: 4, mb: 3 }}>
              <Typography variant="h5" color="primary" gutterBottom sx={{ fontSize: '1.8rem' }}>
                About Buzzy Gardner
              </Typography>
              <Typography variant="body1" paragraph>
                With over 32 years of experience, Buzzy Gardner is a proven trial attorney who wins cases. He specializes in criminal defense, family law, and domestic litigation—fighting aggressively for your rights in courtrooms across North Carolina.
              </Typography>
              <Typography variant="body1" paragraph>
                When you hire Buzzy, you get an attorney who answers your calls at 2 AM if needed. He's handled thousands of cases and knows how to get results. From child support emergencies to complex trials, Buzzy has the experience and dedication to protect what matters most to you.
              </Typography>
              <Typography variant="body1" paragraph>
                Choose Buzzy Gardner for relentless advocacy, proven results, and personal attention. He's not just your lawyer—he's your fighter in the courtroom.
              </Typography>
            </Paper>

            {/* Practice Areas Section */}
            <Paper sx={{ p: 4, mb: 3 }}>
              <Typography variant="h4" gutterBottom color="primary">
                Practice Areas
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Button 
                    component={RouterLink}
                    to="/practice-areas/family-law"
                    sx={{ 
                      textTransform: 'none', 
                      textAlign: 'left',
                      justifyContent: 'flex-start',
                      p: 2,
                      height: '100%',
                      width: '100%',
                      '&:hover': {
                        backgroundColor: 'primary.light',
                        color: 'white'
                      }
                    }}
                  >
                    <Box>
                      <Typography variant="h6" color="primary">Family Law</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Comprehensive family law representation
                      </Typography>
                    </Box>
                  </Button>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Button 
                    component={RouterLink}
                    to="/practice-areas/criminal-defense"
                    sx={{ 
                      textTransform: 'none', 
                      textAlign: 'left',
                      justifyContent: 'flex-start',
                      p: 2,
                      height: '100%',
                      width: '100%',
                      '&:hover': {
                        backgroundColor: 'primary.light',
                        color: 'white'
                      }
                    }}
                  >
                    <Box>
                      <Typography variant="h6" color="primary">Criminal Defense</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Experienced defense attorney for criminal matters
                      </Typography>
                    </Box>
                  </Button>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Button 
                    component={RouterLink}
                    to="/practice-areas/estate-planning"
                    sx={{ 
                      textTransform: 'none', 
                      textAlign: 'left',
                      justifyContent: 'flex-start',
                      p: 2,
                      height: '100%',
                      width: '100%',
                      '&:hover': {
                        backgroundColor: 'primary.light',
                        color: 'white'
                      }
                    }}
                  >
                    <Box>
                      <Typography variant="h6" color="primary">Estate Planning</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Comprehensive estate planning services
                      </Typography>
                    </Box>
                  </Button>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Button 
                    component={RouterLink}
                    to="/practice-areas/business-law"
                    sx={{ 
                      textTransform: 'none', 
                      textAlign: 'left',
                      justifyContent: 'flex-start',
                      p: 2,
                      height: '100%',
                      width: '100%',
                      '&:hover': {
                        backgroundColor: 'primary.light',
                        color: 'white'
                      }
                    }}
                  >
                    <Box>
                      <Typography variant="h6" color="primary">Business Law</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Business legal services and counsel
                      </Typography>
                    </Box>
                  </Button>
                </Grid>
              </Grid>
            </Paper>

            {/* Education and Bar Admissions Section */}
            <Paper sx={{ p: 4 }}>
              <Typography variant="h4" gutterBottom color="primary">
                Education & Bar Admissions
              </Typography>
              <Grid container spacing={4}>
                <Grid item xs={12} md={6}>
                  <Typography variant="h5" gutterBottom color="primary">
                    Education
                  </Typography>
                  <List>
                    <ListItem>
                      <ListItemText 
                        primary="J.D., University of North Carolina School of Law"
                        secondary="Doctor of Jurisprudence"
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemText 
                        primary="B.A., Political Science, University of North Carolina"
                        secondary="Bachelor of Arts"
                      />
                    </ListItem>
                  </List>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="h5" gutterBottom color="primary">
                    Bar Admissions
                  </Typography>
                  <List>
                    <ListItem>
                      <ListItemText primary="North Carolina State Bar" />
                    </ListItem>
                    <ListItem>
                      <ListItemText primary="U.S. District Court, Eastern District of North Carolina" />
                    </ListItem>
                  </List>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default Attorney1;
