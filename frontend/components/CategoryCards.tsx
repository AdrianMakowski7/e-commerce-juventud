'use client';

import React, { useEffect, useState } from 'react';
import { Box, Container, Typography, Card } from '@mui/material';
import Link from 'next/link';
import { contentActions } from '@/lib/actions/contentActions';
import { PageContent } from '@/interfaces/content';
import EditableContent from './EditableContent';
import InlineEditableContent from './InlineEditableContent';

interface CategoryCardsProps {
  isEditMode?: boolean;
}

export default function CategoryCards({ isEditMode = false }: CategoryCardsProps) {
  const [categories, setCategories] = useState<PageContent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const pageIds = [
        'home_category_juego',
        'home_category_ofertas',
        'home_category_entrenamiento',
        'home_category_kids',
        'home_category_casual',
      ];

      // Intentar cargar usando el endpoint múltiple
      try {
        const loadedCategories = await contentActions.getMultiple(pageIds);
        loadedCategories.sort((a, b) => a.order - b.order);
        setCategories(loadedCategories);
      } catch (multipleError) {
        console.error('Error loading multiple categories, trying one by one:', multipleError);

        // Fallback: cargar una por una
        const loadedCategories: PageContent[] = [];
        for (const pageId of pageIds) {
          try {
            const content = await contentActions.getByPageId(pageId);
            if (content) {
              loadedCategories.push(content);
            }
          } catch (err) {
            console.error(`Error loading ${pageId}:`, err);
          }
        }

        if (loadedCategories.length > 0) {
          loadedCategories.sort((a, b) => a.order - b.order);
          setCategories(loadedCategories);
        } else {
          throw new Error('No categories could be loaded');
        }
      }
    } catch (error: any) {
      console.error('Error loading categories:', error);
      setError(error.message || 'Error al cargar categorías');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <Box sx={{ py: 8, textAlign: 'center' }}>
        <Typography>Cargando categorías...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ py: 8, textAlign: 'center' }}>
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  if (categories.length === 0) {
    return (
      <Box sx={{ py: 8, textAlign: 'center' }}>
        <Typography>No hay categorías disponibles</Typography>
      </Box>
    );
  }

  const renderCategoryCard = (category: PageContent, index: number) => {
    const cardContent = (
      <Card
        key={category.id}
        component={isEditMode ? 'div' : Link}
        href={!isEditMode ? (category.buttonLink || '#') : undefined}
        sx={{
          position: 'relative',
          height: { xs: 200, md: 280 },
          textDecoration: 'none',
          cursor: isEditMode ? 'default' : 'pointer',
          overflow: 'hidden',
          boxShadow: 3,
          display: 'block',
          '&:hover': !isEditMode
            ? {
                transform: 'scale(1.02)',
                boxShadow: 6,
                transition: 'all 0.3s ease',
              }
            : {},
        }}
      >
        <EditableContent
          content={category}
          field="image"
          isEditMode={isEditMode}
          onUpdate={loadCategories}
          isImage
        >
          <Box
            component="img"
            src={category.image || '/images/placeholder.jpg'}
            alt={category.imageAlt || category.title || 'Category'}
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              position: 'absolute',
              top: 0,
              left: 0,
            }}
          />
        </EditableContent>
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.1))',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'flex-start',
            p: 2,
          }}
        >
          <InlineEditableContent
            content={category}
            field="title"
            isEditMode={isEditMode}
            onUpdate={loadCategories}
            variant="h5"
          >
            <Typography
              variant="h5"
              component="h3"
              fontWeight={700}
              color="white"
              sx={{
                textShadow: '2px 2px 8px rgba(0,0,0,0.9)',
                fontSize: { xs: '1.25rem', md: '1.5rem' },
              }}
            >
              {category.title}
            </Typography>
          </InlineEditableContent>
        </Box>
      </Card>
    );

    return cardContent;
  };

  return (
    <Box sx={{ bgcolor: 'background.default', py: 8 }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* Top Row - 2 cards */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
              gap: 3,
            }}
          >
            {categories.slice(0, 2).map((category, index) => renderCategoryCard(category, index))}
          </Box>

          {/* Bottom Row - 3 cards */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
              gap: 3,
            }}
          >
            {categories.slice(2).map((category, index) => renderCategoryCard(category, index + 2))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
