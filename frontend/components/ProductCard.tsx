'use client';

import React from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
} from '@mui/material';
import Link from 'next/link';
import { Product } from '@/interfaces';
import { formatCurrency } from '@/lib/utils/formatters';

interface ProductCardProps {
  product: Product;
  onAddToCart?: () => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [isHovered, setIsHovered] = React.useState(false);

  const isNew = () => {
    const createdDate = new Date(product.createdAt);
    const now = new Date();
    const daysDiff = Math.floor((now.getTime() - createdDate.getTime()) / (1000 * 60 * 60 * 24));
    return daysDiff <= 7;
  };

  const discountPercentage = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  return (
    <Card
      component={Link}
      href={`/store/${product.slug}`}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        transition: 'all 0.3s ease',
        textDecoration: 'none',
        cursor: 'pointer',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: '0 12px 32px rgba(0,0,0,0.2)',
        },
      }}
    >
      {/* Badges */}
      <Box
        sx={{
          position: 'absolute',
          top: 12,
          left: 12,
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: 1,
        }}
      >
        {product.isOnSale && (
          <Chip
            label={`-${discountPercentage}%`}
            size="small"
            sx={{
              bgcolor: 'error.main',
              color: 'white',
              fontWeight: 700,
              fontSize: '0.75rem',
            }}
          />
        )}
        {isNew() && (
          <Chip
            label="NUEVO"
            size="small"
            sx={{
              bgcolor: 'secondary.main',
              color: 'primary.main',
              fontWeight: 700,
              fontSize: '0.75rem',
            }}
          />
        )}
        {product.stock <= product.lowStockThreshold && product.stock > 0 && (
          <Chip
            label="ULTIMAS UNIDADES"
            size="small"
            sx={{
              bgcolor: 'warning.main',
              color: 'white',
              fontWeight: 600,
              fontSize: '0.7rem',
            }}
          />
        )}
      </Box>

      {/* Product Image */}
      <CardMedia
        component="img"
        height="280"
        image={
          isHovered && product.images?.length >= 2
            ? product.images[1].url
            : product.featuredImage ||
              product.images?.[0]?.url ||
              `https://placehold.co/400x400/000000/FFD700?text=${encodeURIComponent(product.name)}`
        }
        alt={product.name}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        sx={{
          objectFit: 'cover',
          transition: 'opacity 0.3s ease',
        }}
      />

      {/* Product Info */}
      <CardContent sx={{ flexGrow: 1, pb: 1 }}>
        <Typography
          gutterBottom
          variant="h6"
          component="h3"
          sx={{
            fontWeight: 600,
            fontSize: '1rem',
            lineHeight: 1.3,
            height: '2.6em',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            color: 'text.primary',
          }}
        >
          {product.name}
        </Typography>

        {product.category && (
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
            {product.category.name}
          </Typography>
        )}

        {/* Price */}
        <Box sx={{ mt: 'auto' }}>
          {product.compareAtPrice && product.isOnSale ? (
            <Box>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ textDecoration: 'line-through', fontSize: '0.875rem' }}
              >
                {formatCurrency(product.compareAtPrice)}
              </Typography>
              <Typography
                variant="h6"
                color="error.main"
                sx={{ fontWeight: 700, fontSize: '1.25rem' }}
              >
                {formatCurrency(product.price)}
              </Typography>
            </Box>
          ) : (
            <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.25rem' }}>
              {formatCurrency(product.price)}
            </Typography>
          )}
        </Box>

        {/* Stock Status */}
        {product.stock <= 0 && (
          <Typography variant="body2" color="error" sx={{ mt: 1, fontWeight: 600 }}>
            Sin stock
          </Typography>
        )}
      </CardContent>

    </Card>
  );
}
