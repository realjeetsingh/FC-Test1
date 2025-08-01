import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';

function HomePage() {
  return (
    <Container maxWidth="md" sx={{ textAlign: 'center', mt: 8 }}>
      <Typography variant="h2" gutterBottom>
        FashionCraft
      </Typography>
      <Typography variant="h5" gutterBottom>
        From Imagination to Fabrication
      </Typography>
      <Typography variant="body1" sx={{ mb: 4 }}>
        Create, customize, and share your own fashion designs. Start from scratch, remix parts, or use ready-made templates.
      </Typography>
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
        <Button component={RouterLink} to="/design" variant="contained" color="primary" size="large">
          Launch Design Studio
        </Button>
      </Box>
    </Container>
  );
}

export default HomePage;
