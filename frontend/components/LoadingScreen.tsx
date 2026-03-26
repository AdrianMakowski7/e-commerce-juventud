'use client';

import { Box, CircularProgress } from '@mui/material';
import { keyframes } from '@mui/system';

const pulse = keyframes`
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.2);
    opacity: 0.7;
  }
`;

const fadeIn = keyframes`
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
`;

export default function LoadingScreen() {
  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        zIndex: 9999,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          animation: `${fadeIn} 0.2s ease-out`,
        }}
      >
        {/* Logo con animación de pulso */}
        <Box
          component="img"
          src="/images/logo.png"
          alt="Logo"
          sx={{
            width: { xs: 120, sm: 140, md: 160 },
            height: { xs: 120, sm: 140, md: 160 },
            objectFit: 'contain',
            animation: `${pulse} 1.5s ease-in-out infinite`,
          }}
        />
      </Box>
    </Box>
  );
}
