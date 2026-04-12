'use client';
import React from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

export default function ForgotPassword({
  onClose,
  onBackToLogin,
}: {
  onClose: () => void;
  onBackToLogin: () => void;
}) {
  return (
    <Box sx={{ p: 4, position: 'relative' }}>
      <IconButton onClick={onClose} sx={{ position: 'absolute', top: 8, right: 8 }}>
        <CloseIcon />
      </IconButton>

      <Typography
        variant="h6"
        fontWeight={700}
        textAlign="center"
        sx={{ color: '#673ab7', mb: 3 }}
      >
        Forgot Password
      </Typography>

      <Typography
        variant="body2"
        textAlign="center"
        sx={{ mb: 3, color: 'gray' }}
      >
        Enter your registered email to reset your password.
      </Typography>

      <TextField label="Email Address" type="email" fullWidth sx={{ mb: 3 }} />

      <Button
        fullWidth
        variant="contained"
        sx={{
          bgcolor: '#673ab7',
          '&:hover': { bgcolor: '#512da8' },
        }}
      >
        Send Reset Link
      </Button>

      <Typography
        variant="body2"
        textAlign="center"
        sx={{ mt: 3, color: 'gray', cursor: 'pointer' }}
        onClick={onBackToLogin}
      >
        ← Back to Login
      </Typography>
    </Box>
  );
}
