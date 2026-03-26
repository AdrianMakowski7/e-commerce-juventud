'use client';

import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  CircularProgress,
  Chip,
} from '@mui/material';
import { LocalOffer, Close } from '@mui/icons-material';
import api from '@/lib/config/axios';

interface CouponInputProps {
  subtotal: number;
  onCouponApplied: (coupon: any, discount: number) => void;
  onCouponRemoved: () => void;
  appliedCoupon?: any;
}

export default function CouponInput({
  subtotal,
  onCouponApplied,
  onCouponRemoved,
  appliedCoupon,
}: CouponInputProps) {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleApplyCoupon = async () => {
    if (!code.trim()) {
      setError('Por favor ingresa un código');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await api.post('/coupons/validate', {
        code: code.trim(),
        subtotal,
      });

      if (response.data.valid) {
        onCouponApplied(response.data.coupon, response.data.discount);
        setCode('');
      } else {
        setError(response.data.message || 'Cupón no válido');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al validar el cupón');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveCoupon = () => {
    onCouponRemoved();
    setCode('');
    setError(null);
  };

  if (appliedCoupon) {
    return (
      <Box sx={{ mt: 2 }}>
        <Chip
          icon={<LocalOffer />}
          label={`Cupón ${appliedCoupon.code} aplicado`}
          onDelete={handleRemoveCoupon}
          deleteIcon={<Close />}
          color="success"
          sx={{ width: '100%', justifyContent: 'space-between', py: 2 }}
        />
      </Box>
    );
  }

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="subtitle2" gutterBottom>
        ¿Tienes un cupón de descuento?
      </Typography>
      <Box sx={{ display: 'flex', gap: 1 }}>
        <TextField
          size="small"
          fullWidth
          placeholder="Código de cupón"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          disabled={loading}
          error={!!error}
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              handleApplyCoupon();
            }
          }}
        />
        <Button
          variant="outlined"
          onClick={handleApplyCoupon}
          disabled={loading || !code.trim()}
          sx={{ minWidth: 100 }}
        >
          {loading ? <CircularProgress size={24} /> : 'Aplicar'}
        </Button>
      </Box>
      {error && (
        <Alert severity="error" sx={{ mt: 1 }}>
          {error}
        </Alert>
      )}
    </Box>
  );
}
