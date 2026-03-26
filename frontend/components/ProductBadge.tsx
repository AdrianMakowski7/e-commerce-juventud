'use client';

import React from 'react';
import { Chip, ChipProps } from '@mui/material';

type BadgeType = 'new' | 'sale' | 'featured' | 'lowStock' | 'outOfStock';

interface ProductBadgeProps {
  type: BadgeType;
  value?: string | number;
  size?: ChipProps['size'];
}

export default function ProductBadge({ type, value, size = 'small' }: ProductBadgeProps) {
  const getBadgeConfig = () => {
    switch (type) {
      case 'new':
        return {
          label: 'NUEVO',
          color: 'secondary' as const,
          sx: { fontWeight: 700 },
        };
      case 'sale':
        return {
          label: value ? `-${value}%` : 'OFERTA',
          color: 'error' as const,
          sx: { fontWeight: 700 },
        };
      case 'featured':
        return {
          label: 'DESTACADO',
          color: 'info' as const,
          sx: { fontWeight: 700 },
        };
      case 'lowStock':
        return {
          label: 'ULTIMAS UNIDADES',
          color: 'warning' as const,
          sx: { fontWeight: 600, fontSize: '0.7rem' },
        };
      case 'outOfStock':
        return {
          label: 'SIN STOCK',
          color: 'default' as const,
          sx: { fontWeight: 700, opacity: 0.7 },
        };
      default:
        return {
          label: '',
          color: 'default' as const,
        };
    }
  };

  const config = getBadgeConfig();

  return (
    <Chip
      label={config.label}
      size={size}
      color={config.color}
      sx={config.sx}
    />
  );
}
