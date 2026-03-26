'use client';

import React, { useState } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Link,
  Divider,
  InputAdornment,
  IconButton,
  CircularProgress,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Lock,
  Email,
  Login as LoginIcon,
} from '@mui/icons-material';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { useRouter } from 'next/navigation';
import { useSnackbar } from 'notistack';
import { useAuthStore } from '@/lib/stores/authStore';
import api from '@/lib/config/axios';
import LoadingScreen from '@/components/LoadingScreen';

const loginSchema = Yup.object().shape({
  email: Yup.string()
    .email('Email invalido')
    .required('El email es requerido'),
  password: Yup.string()
    .min(6, 'La contrasena debe tener al menos 6 caracteres')
    .required('La contrasena es requerida'),
});

export default function LoginPage() {
  const router = useRouter();
  const { enqueueSnackbar } = useSnackbar();
  const { setAuth } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleSubmit = async (values: any, { setSubmitting }: any) => {
    try {
      setIsLoggingIn(true);
      const response = await api.post('/auth/login', {
        email: values.email,
        password: values.password,
      });

      const { user, access_token } = response.data;

      setAuth(user, access_token);
      enqueueSnackbar('Inicio de sesion exitoso', { variant: 'success' });

      // Redirect based on user role
      if (user.isAdmin) {
        router.push('/admin');
      } else {
        router.push('/store');
      }
    } catch (error: any) {
      console.error('Login error:', error);
      enqueueSnackbar(
        error.response?.data?.message || 'Error al iniciar sesion',
        { variant: 'error' }
      );
      setIsLoggingIn(false);
    } finally {
      setSubmitting(false);
    }
  };

  if (isLoggingIn) {
    return <LoadingScreen />;
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #000000 0%, #1a1a1a 100%)',
        py: 4,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={24}
          sx={{
            p: 4,
            borderRadius: 3,
            boxShadow: '0 20px 60px rgba(255, 215, 0, 0.3)',
          }}
        >
          {/* Logo/Title */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography
              variant="h4"
              fontWeight={700}
              gutterBottom
              sx={{
                background: 'linear-gradient(45deg, #000000 30%, #FFD700 90%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              FOOTBALL STORE
            </Typography>
            <Typography variant="h5" fontWeight={600} gutterBottom>
              Iniciar Sesion
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Ingresa a tu cuenta para continuar
            </Typography>
          </Box>

          <Formik
            initialValues={{
              email: '',
              password: '',
            }}
            validationSchema={loginSchema}
            onSubmit={handleSubmit}
          >
            {({ errors, touched, values, handleChange, handleBlur, isSubmitting }) => (
              <Form>
                <Box sx={{ mb: 3 }}>
                  <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.email && Boolean(errors.email)}
                    helperText={touched.email && errors.email}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Email color="action" />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Box>

                <Box sx={{ mb: 3 }}>
                  <TextField
                    fullWidth
                    label="Contrasena"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={values.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.password && Boolean(errors.password)}
                    helperText={touched.password && errors.password}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock color="action" />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                </Box>

                <Button
                  fullWidth
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={isSubmitting}
                  startIcon={
                    isSubmitting ? (
                      <CircularProgress size={20} color="inherit" />
                    ) : (
                      <LoginIcon />
                    )
                  }
                  sx={{
                    py: 1.5,
                    fontWeight: 700,
                    fontSize: '1rem',
                    background: 'linear-gradient(45deg, #000000 30%, #2c2c2c 90%)',
                    '&:hover': {
                      background: 'linear-gradient(45deg, #2c2c2c 30%, #000000 90%)',
                    },
                  }}
                >
                  {isSubmitting ? 'Iniciando Sesion...' : 'Iniciar Sesion'}
                </Button>

                <Divider sx={{ my: 3 }} />

                <Box sx={{ textAlign: 'center' }}>
                  <Link
                    href="/"
                    underline="hover"
                    sx={{ fontSize: '0.875rem', color: 'text.secondary' }}
                  >
                    Volver a la tienda
                  </Link>
                </Box>
              </Form>
            )}
          </Formik>
        </Paper>
      </Container>
    </Box>
  );
}
