import React, { useEffect, useRef } from 'react';
import { fabric } from 'fabric';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

function DesignStudioPage() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvasEl = canvasRef.current;
    if (!canvasEl) return;

    const canvas = new fabric.Canvas(canvasEl, {
      width: 800,
      height: 600,
      backgroundColor: '#f0f0f0'
    });

    // Example: Add a rectangle
    const rect = new fabric.Rect({
      left: 100,
      top: 100,
      fill: 'rgba(255, 99, 71, 0.7)',
      width: 200,
      height: 300,
      angle: 0
    });
    canvas.add(rect);

    return () => {
      canvas.dispose();
    };
  }, []);

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Design Studio
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        Use the canvas below to create your fashion design.
      </Typography>
      <Box sx={{ overflow: 'auto' }}>
        <canvas ref={canvasRef} />
      </Box>
    </Container>
  );
}

export default DesignStudioPage;
