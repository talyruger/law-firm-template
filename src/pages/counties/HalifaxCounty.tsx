import React from 'react';
import { Box, Typography, Container, Paper, Grid } from '@mui/material';
import { Helmet } from 'react-helmet-async';
import { useTheme } from '@mui/material/styles';

const HalifaxCounty: React.FC = () => {
  const theme = useTheme();

  return (
    <>
      <Helmet>
        <title>Halifax County Legal Services | Law Firm</title>
        <meta name="description" content="Expert legal services in Halifax County. Our experienced attorneys provide comprehensive legal representation for residents and businesses in Halifax County, North Carolina." />
      </Helmet>

      <Box 
        sx={{ 
          py: 8,
          backgroundColor: theme.palette.customBackground.light,
        }}
      >
        <Container maxWidth="lg">
          <Typography 
            variant="h1" 
            sx={{ 
              textAlign: 'center', 
              mb: 2,
              color: theme.palette.primary.main,
              fontWeight: 700,
              fontSize: { xs: '2.5rem', md: '3.5rem' },
            }}
          >
            Halifax County Legal Services
          </Typography>
          
          <Typography 
            variant="h6" 
            sx={{ 
              textAlign: 'center', 
              mb: 6,
              color: theme.palette.text.secondary,
              maxWidth: '800px',
              mx: 'auto',
              fontSize: { xs: '1.1rem', md: '1.3rem' },
            }}
          >
            Dedicated to serving the legal needs of Halifax County residents and businesses with professionalism and expertise.
          </Typography>

          <Grid container spacing={4}>
            <Grid item xs={12} md={8}>
              <Paper 
                elevation={3} 
                sx={{ 
                  p: 4, 
                  borderRadius: '12px',
                  backgroundColor: '#ffffff',
                }}
              >
                <Typography variant="h4" sx={{ mb: 3, color: theme.palette.primary.main }}>
                  Serving Halifax County Communities
                </Typography>
                
                <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8 }}>
                  Our law firm is proud to serve the diverse communities throughout Halifax County, including Halifax, Roanoke Rapids, Weldon, Enfield, Hobgood, Hollister, Littleton, Scotland Neck, and Whitakers. We understand the unique legal landscape and needs of Halifax County residents.
                </Typography>

                <Typography variant="h5" sx={{ mb: 2, color: theme.palette.primary.main }}>
                  Our Commitment to Halifax County
                </Typography>
                
                <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8 }}>
                  With years of experience practicing law in Halifax County, we have developed deep connections within the local legal community and a thorough understanding of the county court systems. Our attorneys are familiar with local procedures, judges, and legal practices that help us provide effective representation for our clients.
                </Typography>

                <Typography variant="h5" sx={{ mb: 2, color: theme.palette.primary.main }}>
                  Legal Services We Provide
                </Typography>
                
                <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8 }}>
                  We offer comprehensive legal services to Halifax County residents, including criminal defense, family law, business law, estate planning, and more. Whether you're facing a legal challenge or need proactive legal guidance, our team is here to help you navigate the complexities of the legal system.
                </Typography>

                <Typography variant="h5" sx={{ mb: 2, color: theme.palette.primary.main }}>
                  Why Choose Our Firm
                </Typography>
                
                <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8 }}>
                  Our commitment to Halifax County goes beyond legal representation. We are actively involved in the community and understand the values and priorities of local residents. We provide personalized attention to each case and work tirelessly to achieve the best possible outcomes for our clients.
                </Typography>
              </Paper>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Paper 
                elevation={3} 
                sx={{ 
                  p: 4, 
                  borderRadius: '12px',
                  backgroundColor: '#ffffff',
                  height: '100%',
                }}
              >
                <Typography variant="h4" sx={{ mb: 3, color: theme.palette.primary.main }}>
                  Contact Us
                </Typography>
                
                <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.8 }}>
                  If you need legal assistance in Halifax County, don't hesitate to reach out to our experienced team.
                </Typography>
                
                <Typography variant="body1" sx={{ mb: 1, fontWeight: 600 }}>
                  Phone:
                </Typography>
                <Typography variant="body1" sx={{ mb: 3, color: theme.palette.primary.main }}>
                  (505) 503-4455
                </Typography>
                
                <Typography variant="body1" sx={{ mb: 1, fontWeight: 600 }}>
                  Serving:
                </Typography>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  Halifax, Roanoke Rapids, Weldon, Enfield, and all of Halifax County
                </Typography>
                
                <Typography variant="body1" sx={{ mb: 1, fontWeight: 600 }}>
                  Practice Areas:
                </Typography>
                <Typography variant="body1">
                  Criminal Defense, Family Law, Business Law, Estate Planning
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
};

export default HalifaxCounty;
