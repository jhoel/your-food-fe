import React, { useState } from 'react';
import {
  Box,
  Container,
  TextField,
  Button,
  Typography,
  Paper,
} from '@mui/material';

function Login({ onLogin }) {
  const [userId, setuserId] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
 
    
    if (!password) {
      newErrors.password = 'La contraseña es requerida';
    } else if (password.length < 4) {
      newErrors.password = 'La contraseña debe tener al menos 4 caracteres';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const host_backend_url = "https://fjeyfcx70d.execute-api.us-east-1.amazonaws.com/dev"
    const host_backend_local_url = "http://127.0.0.1:8010"

    // const res = await fetch("https://fjeyfcx70d.execute-api.us-east-1.amazonaws.com/dev/api/v1/login", {
    const res = await fetch(host_backend_local_url + "/api/v1/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ user_id: userId, password })
    });

    if (!res.ok) {
      console.log("not ok");
      const errorData = await res.json();
      setErrors({ password: errorData.message || 'Error al iniciar sesión' });
      return;
    }

    const data = await res.json();
    console.log(data);

    onLogin({ token: data.access_token });
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          py: 4,
        }}
      >
        <Paper
          elevation={3}
          sx={{
            p: 4,
            width: '100%',
            borderRadius: 2,
          }}
        >
          <Typography
            variant="h2"
            component="h1"
            gutterBottom
            sx={{ mb: 3, textAlign: 'center' }}
          >
            Iniciar Sesión
          </Typography>
          
          <Typography
            variant="body1"
            sx={{ mb: 4, textAlign: 'center', color: 'text.secondary' }}
          >
            Ingresa tus credenciales para continuar
          </Typography>

          <form onSubmit={handleSubmit}>
            <Box sx={{ mb: 3 }}>
              <TextField
                fullWidth
                label="username"
                type="text"
                value={userId}
                onChange={(e) => setuserId(e.target.value)}
                error={!!errors.userId}
                helperText={errors.userId}
                variant="outlined"
                placeholder="tu@userId.com"
              />
            </Box>

            <Box sx={{ mb: 3 }}>
              <TextField
                fullWidth
                label="Contraseña"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={!!errors.password}
                helperText={errors.password}
                variant="outlined"
                placeholder="Ingresa tu contraseña"
              />
            </Box>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              sx={{
                mt: 2,
                mb: 2,
                py: 1.5,
                textTransform: 'none',
                fontSize: '16px',
              }}
            >
              Iniciar Sesión
            </Button>

            <Box sx={{ textAlign: 'center', mt: 2 }}>
              <Typography variant="body2" color="text.secondary">
                ¿Olvidaste tu contraseña?{' '}
                <Button
                  variant="text"
                  size="small"
                  sx={{ textTransform: 'none' }}
                  onClick={() => console.log('Forgot password clicked')}
                >
                  Recuperar
                </Button>
              </Typography>
            </Box>

            <Box sx={{ textAlign: 'center', mt: 1 }}>
              <Typography variant="body2" color="text.secondary">
                ¿No tienes cuenta?{' '}
                <Button
                  variant="text"
                  size="small"
                  sx={{ textTransform: 'none' }}
                  onClick={() => console.log('Register clicked')}
                >
                  Regístrate
                </Button>
              </Typography>
            </Box>
          </form>
        </Paper>
      </Box>
    </Container>
  );
}

export default Login;
