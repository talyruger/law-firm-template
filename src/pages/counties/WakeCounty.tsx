import React from 'react';
import { Box, Typography, Container, Paper, Grid } from '@mui/material';
import { Helmet } from 'react-helmet-async';
import { useTheme } from '@mui/material/styles';

const WakeCounty: React.FC = () => {
  const theme = useTheme();

  return (
    <>
      <Helmet>
        <title>Wake County Legal Services | Law Firm</title>
        <meta name="description" content="Expert legal services in Wake County. Our experienced attorneys provide comprehensive legal representation for residents and businesses in Wake County, North Carolina." />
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
            Wake County Legal Services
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
            Dedicated to serving the legal needs of Wake County residents and businesses with professionalism and expertise.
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
                  Serving Wake County Communities
                </Typography>
                
                <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8 }}>
                  Our law firm is proud to serve the diverse communities throughout Wake County, including Raleigh, Cary, Apex, Morrisville, Holly Springs, Fuquay-Varina, Garner, Wake Forest, Rolesville, Knightdale, Wendell, and Zebulon. We understand the unique legal landscape and needs of Wake County residents.
                </Typography>

                <Typography variant="h5" sx={{ mb: 2, color: theme.palette.primary.main }}>
                  Our Commitment to Wake County
                </Typography>
                
                <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8 }}>
                  With years of experience practicing law in Wake County, we have developed deep connections within the local legal community and a thorough understanding of the county court systems. Our attorneys are familiar with local judges, court procedures, and the specific challenges that clients face in Wake County.
                </Typography>

                <Typography variant="h5" sx={{ mb: 2, color: theme.palette.primary.main }}>
                  Legal Services We Provide
                </Typography>
                
                <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8 }}>
                  We offer comprehensive legal services across multiple practice areas, including family law, criminal defense, business law, estate planning, and more. Our goal is to provide personalized legal solutions that address the specific needs of Wake County individuals and businesses.
                </Typography>

                <Typography variant="h5" sx={{ mb: 2, color: theme.palette.primary.main }}>
                  Our Commitment to You
                </Typography>
                
                <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8 }}>
                  At Cotten Law Firm, we can provide the one-on-one legal representation you need. Our Wake County traffic ticket lawyer will be your ally throughout your case. When you hire us, you will work directly with attorney Jeremy Cotten, a compassionate advocate who cares about his clients. We will ensure that you understand what's entailed and that your side of the story is heard. Meticulously preparing for your case, we are ready to do everything possible to pursue a just result on your behalf.
                </Typography>
              </Paper>
            </Grid>

            <Grid item xs={12} md={4}>
              <Paper 
                elevation={3} 
                sx={{ 
                  p: 4, 
                  borderRadius: '12px',
                  backgroundColor: theme.palette.customBackground.accent,
                  height: '100%',
                }}
              >
                <Typography variant="h5" sx={{ mb: 3, color: theme.palette.primary.main }}>
                  Why Choose Us?
                </Typography>
                
                <Box sx={{ mb: 3 }}>
                  <Typography variant="h6" sx={{ mb: 1, color: theme.palette.primary.main }}>
                    Local Experience
                  </Typography>
                  <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                    Deep understanding of Wake County courts and legal procedures.
                  </Typography>
                </Box>

                <Box sx={{ mb: 3 }}>
                  <Typography variant="h6" sx={{ mb: 1, color: theme.palette.primary.main }}>
                    Personalized Service
                  </Typography>
                  <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                    Tailored legal strategies for your unique situation.
                  </Typography>
                </Box>

                <Box sx={{ mb: 3 }}>
                  <Typography variant="h6" sx={{ mb: 1, color: theme.palette.primary.main }}>
                    Community Focus
                  </Typography>
                  <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                    Committed to serving and improving Wake County communities.
                  </Typography>
                </Box>

                <Box sx={{ mt: 4 }}>
                  <Typography variant="h6" sx={{ mb: 2, color: theme.palette.primary.main }}>
                    Contact Us
                  </Typography>
                  <Typography variant="body2" sx={{ lineHeight: 1.6, mb: 1 }}>
                    Ready to discuss your legal needs?
                  </Typography>
                  <Typography variant="body2" sx={{ lineHeight: 1.6, fontWeight: 600 }}>
                    Phone: (505) 503-4455
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
};

export default WakeCounty;
