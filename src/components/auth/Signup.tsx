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

export default function Signup({
  onClose,
  onLoginClick,
}: {
  onClose: () => void;
  onLoginClick: () => void;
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
        Create Your Account
      </Typography>

      <TextField label="Full Name" fullWidth sx={{ mb: 2 }} />
      <TextField label="Email Address" type="email" fullWidth sx={{ mb: 2 }} />
      <TextField label="Password" type="password" fullWidth sx={{ mb: 3 }} />

      <Button
        fullWidth
        variant="contained"
        sx={{
          bgcolor: '#673ab7',
          '&:hover': { bgcolor: '#512da8' },
        }}
      >
        Sign Up
      </Button>

      <Typography
        variant="body2"
        textAlign="center"
        sx={{ mt: 2, color: 'gray' }}
      >
        Already have an account?{' '}
        <span
          style={{ color: '#673ab7', cursor: 'pointer' }}
          onClick={onLoginClick}
        >
          Login
        </span>
      </Typography>
    </Box>
  );
}
