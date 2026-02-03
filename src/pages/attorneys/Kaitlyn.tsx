import React from 'react';
import { Box, Typography, Container, Grid, Paper, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import MessageIcon from '@mui/icons-material/Message';

const Attorney1: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Julia White | Law Firm</title>
        <meta name="description" content="Meet Julia White, Legal Assistant/Office Manager at Law Firm, providing compassionate client support and administrative excellence." />
      </Helmet>

      {/* Breadcrumb */}
      <Box sx={{ bgcolor: 'background.paper', py: 2, borderBottom: 1, borderColor: 'divider' }}>
        <Container>
          <Typography variant="body2" color="text.secondary">
            Home | Attorneys | Julia White
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Profile Section */}
        <Grid container spacing={6}>
          {/* Image and Contact */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 4, mb: 4 }}>
              <Box
                sx={{
                  width: '100%',
                  height: 400,
                  mb: 3,
                  overflow: 'hidden',
                  '& img': {
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  },
                }}
              >
                <img
                  src="/images/attorney-diverse-2.jpg"
                  alt="Julia White"
                  style={{ borderRadius: '18px', boxShadow: '0 4px 16px rgba(27,54,93,0.10)', transition: 'transform 0.3s' }}
                  onMouseOver={e => (e.currentTarget.style.transform = 'scale(1.05)')}
                  onMouseOut={e => (e.currentTarget.style.transform = 'scale(1)')}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = '/images/attorney-diverse-2.jpg';
                  }}
                />
                <Typography variant="body2" align="center" sx={{ color: 'text.secondary', fontStyle: 'italic', mt: 1 }}>
                  “Justice is my mission.”
                </Typography>
              </Box>
              <Typography variant="h5" gutterBottom>
                Contact Information
              </Typography>
              <Box sx={{ mb: 2 }}>
                <Button
                  component="a"
                  href="tel:9194966562"
                  startIcon={<PhoneIcon />}
                  sx={{ justifyContent: 'flex-start', width: '100%', mb: 1, textTransform: 'none' }}
                >
                  (919) 496-6562
                </Button>
                <Button
                  component="a"
                  href="sms:9197279018"
                  variant="contained"
                  color="secondary"
                  startIcon={<MessageIcon sx={{ color: 'white' }} />}
                  sx={{ width: '100%', mb: 1, textTransform: 'none' }}
                >
                  (919) 727-9018 (Text)
                </Button>
                <Button
                  component="a"
                  href="mailto:julie.taglaw@gmail.com"
                  variant="contained"
                  color="primary"
                  startIcon={<EmailIcon sx={{ color: 'white' }} />}
                  sx={{ width: '100%', mb: 1, textTransform: 'none' }}
                >
                  Email Me
                </Button>
                <Button
                  component="a"
                  href="https://www.linkedin.com/in/julia-white/"
                  target="_blank"
                  rel="noopener noreferrer"
                  startIcon={<LinkedInIcon />}
                  sx={{ justifyContent: 'flex-start', width: '100%', textTransform: 'none' }}
                >
                  LinkedIn Profile
                </Button>
              </Box>
            </Paper>
          </Grid>

          {/* Bio and Experience */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 4, mb: 4 }}>
              <Typography variant="h4" gutterBottom>
                Julia White
              </Typography>
              <Typography variant="h6" color="secondary" gutterBottom>
                Legal Assistant/Office Manager
              </Typography>
              <Typography paragraph color="text.secondary">
                A lifelong North Carolina resident, Julia White brings deep local roots and extensive administrative expertise to our legal team. Having grown up in the communities she now proudly serves across multiple counties, Julia has developed meaningful connections with countless former students and families throughout the region. Her comprehensive background in office administration and client relations makes her an invaluable asset to our firm's operations.
                <br /><br />
                Julia's genuine passion for serving communities across North Carolina drives her commitment to excellence in client care. She finds profound fulfillment in helping clients navigate challenging legal circumstances with confidence and peace of mind. Her warm, compassionate approach and exceptional interpersonal skills transform what can be stressful legal experiences into manageable journeys, ensuring every client feels heard, respected, and supported throughout their legal process.
                <br /><br />
                As the first point of contact for many clients, Julia serves as the cornerstone of our client support system, expertly coordinating case management, facilitating communication, and maintaining the organized, efficient environment essential for delivering outstanding legal representation.
              </Typography>
            </Paper>
            
            {/* Working with Attorney Gardner Section */}
            <Paper sx={{ p: 4, mb: 4 }}>
              <Typography variant="h5" gutterBottom color="primary">
                Working with Attorney Gardner
              </Typography>
              <Typography paragraph color="text.secondary">
                Working alongside T.A. 'Buzzy' Gardner Jr. has been one of the most rewarding experiences of Julia's professional career. She admires his unwavering dedication to clients and deep commitment to justice, noting that Attorney Gardner possesses that rare combination of sharp legal acumen and genuine compassion that makes him an exceptional advocate for clients across multiple North Carolina counties. What truly sets him apart is his ability to make complex legal matters understandable and approachable for clients, taking the time to listen carefully to each person's unique situation and developing tailored strategies that address their specific needs. Julia has witnessed firsthand how his extensive legal knowledge, combined with his local roots and understanding of diverse communities throughout North Carolina, enables him to achieve outstanding results. At Gardner Law, they've created more than just a law firm—they've built a support system for communities across the region, with Attorney Gardner leading by example and demonstrating that quality legal representation should be both accessible and compassionate. His integrity, professionalism, and genuine concern for clients' well-being create the foundation upon which they've built their practice, and Julia considers it an honor to be part of a team that puts clients first and works tirelessly to protect their rights and secure their futures.
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default Attorney1;