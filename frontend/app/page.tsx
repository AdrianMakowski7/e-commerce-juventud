'use client';

import React, { useEffect, useState } from 'react';
import { Box, Container, Typography, Grid, Button } from '@mui/material';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import CategoryCards from '@/components/CategoryCards';
import ProductCard from '@/components/ProductCard';
import InlineEditableContent from '@/components/InlineEditableContent';
import EditableContent from '@/components/EditableContent';
import EditModeToggle from '@/components/EditModeToggle';
import LoadingScreen from '@/components/LoadingScreen';
import { useProductsStore } from '@/lib/stores/productsStore';
import { useRouter } from 'next/navigation';
import { contentActions } from '@/lib/actions/contentActions';
import { PageContent } from '@/interfaces/content';

export default function HomePage() {
  const router = useRouter();
  const { products, fetchProducts, clearFilters } = useProductsStore();
  const [cartOpen, setCartOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [heroContent, setHeroContent] = useState<PageContent | null>(null);

  useEffect(() => {
    clearFilters();
    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      const content = await contentActions.getByPageId('home_hero');
      setHeroContent(content);
    } catch (error) {
      console.error('Error loading content:', error);
    }
  };

  const featuredProducts = products.slice(0, 4);

  const newProducts = [...products]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 4);

  if (!heroContent) {
    return <LoadingScreen />;
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar onCartOpen={() => setCartOpen(true)} />

      {/* Module 1: Hero Banner */}
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          height: { xs: '300px', sm: '400px', md: '500px' },
        }}
      >
        <EditableContent
          content={heroContent}
          field="image"
          isEditMode={isEditMode}
          onUpdate={loadContent}
          isImage
        >
          <Box
            component="img"
            src={heroContent.image || '/images/banner.jpeg'}
            alt={heroContent.imageAlt || 'Banner'}
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              display: 'block',
            }}
          />
        </EditableContent>

        {/* Overlay con gradiente para mejorar legibilidad */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.5))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Container maxWidth="lg">
            <Box sx={{ textAlign: 'center', color: 'white' }}>
              <InlineEditableContent
                content={heroContent}
                field="title"
                isEditMode={isEditMode}
                onUpdate={loadContent}
                variant="h2"
              >
                <Typography
                  variant="h2"
                  component="h1"
                  fontWeight={700}
                  gutterBottom
                  sx={{
                    fontSize: { xs: '2rem', md: '3.5rem' },
                    textShadow: '2px 2px 8px rgba(0,0,0,0.8)',
                  }}
                >
                  {heroContent.title}
                </Typography>
              </InlineEditableContent>

              <InlineEditableContent
                content={heroContent}
                field="subtitle"
                isEditMode={isEditMode}
                onUpdate={loadContent}
                multiline
                variant="h5"
              >
                <Typography
                  variant="h5"
                  sx={{
                    mb: 4,
                    fontSize: { xs: '1rem', md: '1.5rem' },
                    textShadow: '2px 2px 6px rgba(0,0,0,0.8)',
                  }}
                >
                  {heroContent.subtitle}
                </Typography>
              </InlineEditableContent>

              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                  <InlineEditableContent
                    content={heroContent}
                    field="buttonText"
                    isEditMode={isEditMode}
                    onUpdate={loadContent}
                    variant="body1"
                  >
                    <Button
                      variant="contained"
                      color="secondary"
                      size="large"
                      sx={{ px: 4 }}
                      onClick={() => router.push(heroContent.buttonLink || '/store')}
                    >
                      {heroContent.buttonText || 'Ver Productos'}
                    </Button>
                  </InlineEditableContent>
                  {isEditMode && (
                    <InlineEditableContent
                      content={heroContent}
                      field="buttonLink"
                      isEditMode={isEditMode}
                      onUpdate={loadContent}
                      variant="body2"
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          color: 'rgba(255, 255, 255, 0.7)',
                          fontSize: '0.7rem',
                          fontStyle: 'italic',
                        }}
                      >
                        URL: {heroContent.buttonLink || '/store'}
                      </Typography>
                    </InlineEditableContent>
                  )}
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                  <InlineEditableContent
                    content={heroContent}
                    field="secondaryButtonText"
                    isEditMode={isEditMode}
                    onUpdate={loadContent}
                    variant="body1"
                  >
                    <Button
                      variant="outlined"
                      size="large"
                      sx={{
                        borderColor: 'white',
                        color: 'white',
                        px: 4,
                        '&:hover': {
                          borderColor: 'white',
                          bgcolor: 'rgba(255, 255, 255, 0.2)',
                        },
                      }}
                      onClick={() => router.push(heroContent.secondaryButtonLink || '/store?isOnSale=true')}
                    >
                      {heroContent.secondaryButtonText || 'Ver Ofertas'}
                    </Button>
                  </InlineEditableContent>
                  {isEditMode && (
                    <InlineEditableContent
                      content={heroContent}
                      field="secondaryButtonLink"
                      isEditMode={isEditMode}
                      onUpdate={loadContent}
                      variant="body2"
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          color: 'rgba(255, 255, 255, 0.7)',
                          fontSize: '0.7rem',
                          fontStyle: 'italic',
                        }}
                      >
                        URL: {heroContent.secondaryButtonLink || '/store?isOnSale=true'}
                      </Typography>
                    </InlineEditableContent>
                  )}
                </Box>
              </Box>
            </Box>
          </Container>
        </Box>
      </Box>

      {/* Module 2: Featured Products */}
      <Box sx={{ bgcolor: 'background.paper', py: 8 }}>
        <Container maxWidth="lg">
          <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h3" component="h2" fontWeight={700} color="primary.main">
              Productos Destacados
            </Typography>
            <Button
              variant="outlined"
              onClick={() => router.push('/store?isFeatured=true')}
              sx={{ textTransform: 'none' }}
            >
              Ver todos
            </Button>
          </Box>
          <Grid container spacing={3}>
            {featuredProducts.map((product) => (
              <Grid item key={product.id} xs={12} sm={6} md={3}>
                <ProductCard product={product} onAddToCart={() => setCartOpen(true)} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Module 3: Category Cards */}
      <CategoryCards isEditMode={isEditMode} />

      {/* Module 4: New Products */}
      <Box sx={{ bgcolor: 'background.paper', py: 8 }}>
        <Container maxWidth="lg">
          <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h3" component="h2" fontWeight={700} color="primary.main">
              Nuevos Productos
            </Typography>
            <Button
              variant="outlined"
              onClick={() => router.push('/store')}
              sx={{ textTransform: 'none' }}
            >
              Ver todos
            </Button>
          </Box>
          <Grid container spacing={3}>
            {newProducts.map((product) => (
              <Grid item key={product.id} xs={12} sm={6} md={3}>
                <ProductCard product={product} onAddToCart={() => setCartOpen(true)} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Footer globalEditMode={isEditMode} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

      {/* Botón flotante para activar modo edición */}
      <EditModeToggle isEditMode={isEditMode} onToggle={() => setIsEditMode(!isEditMode)} />
    </Box>
  );
}
