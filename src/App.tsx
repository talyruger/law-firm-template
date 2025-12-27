import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import PracticeAreas from './pages/PracticeAreas';
import Contact from './pages/Contact';
import Attorney1 from './pages/attorneys/attorney1';
import Lawrence from './pages/attorneys/Lawrence';
import Kaitlyn from './pages/attorneys/Kaitlyn';
import Charlotte from './pages/attorneys/Charlotte';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Disclaimer from './pages/Disclaimer';
import FAQ from './pages/FAQ';
import WakeCounty from './pages/counties/WakeCounty';
import HalifaxCounty from './pages/counties/HalifaxCounty';
import GranvilleCounty from './pages/counties/GranvilleCounty';
import VanceCounty from './pages/counties/VanceCounty';
import WarrenCounty from './pages/counties/WarrenCounty';
import DurhamCounty from './pages/counties/DurhamCounty';
import PersonCounty from './pages/counties/PersonCounty';
import NewHanoverCounty from './pages/counties/NewHanoverCounty';
import FranklinCounty from './pages/counties/FranklinCounty';
import CriminalDefense from './pages/practice-areas/CriminalDefense';
import FamilyLaw from './pages/practice-areas/FamilyLaw';
import BusinessLaw from './pages/practice-areas/BusinessLaw';
import EstatePlanning from './pages/practice-areas/EstatePlanning';
import { createAppTheme } from './theme/theme';
import { useScrollToElement } from './hooks/useScrollToElement';

function App() {
  // Set default theme to deep purple and font to Roboto
  const theme = createAppTheme('#4A148C', '"Roboto", "Helvetica", "Arial", sans-serif');
  const mainRef = useScrollToElement();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <Box 
          component="main" 
          ref={mainRef}
          sx={{ 
            flexGrow: 1,
            outline: 'none', // Remove focus outline but keep focus functionality
            '&:focus-visible': {
              outline: '2px solid',
              outlineColor: 'primary.main',
              outlineOffset: '-2px',
            }
          }}
          tabIndex={-1} // Make the element focusable
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/practice-areas" element={<PracticeAreas />} />
            <Route path="/practice-areas/criminal-defense" element={<CriminalDefense />} />
            <Route path="/practice-areas/family-law" element={<FamilyLaw />} />
            <Route path="/practice-areas/business-law" element={<BusinessLaw />} />
            <Route path="/practice-areas/estate-planning" element={<EstatePlanning />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/attorneys/attorney1" element={<Attorney1 />} />
            <Route path="/attorneys/attorney2" element={<Kaitlyn />} />
            <Route path="/attorneys/lawrence" element={<Lawrence />} />
            <Route path="/attorneys/attorney3" element={<Charlotte />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/disclaimer" element={<Disclaimer />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/counties/wake-county" element={<WakeCounty />} />
            <Route path="/counties/halifax-county" element={<HalifaxCounty />} />
            <Route path="/counties/granville-county" element={<GranvilleCounty />} />
            <Route path="/counties/vance-county" element={<VanceCounty />} />
            <Route path="/counties/warren-county" element={<WarrenCounty />} />
            <Route path="/counties/durham-county" element={<DurhamCounty />} />
            <Route path="/counties/person-county" element={<PersonCounty />} />
            <Route path="/counties/new-hanover-county" element={<NewHanoverCounty />} />
            <Route path="/counties/franklin-county" element={<FranklinCounty />} />
          </Routes>
        </Box>
        <Footer />
      </Box>
    </ThemeProvider>
  );
}

export default App;