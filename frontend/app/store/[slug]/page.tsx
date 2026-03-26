'use client';

import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  IconButton,
  Chip,
  Divider,
  CircularProgress,
  Paper,
  TextField,
  MenuItem,
  Alert,
} from '@mui/material';
import {
  ShoppingCart,
  Add,
  Remove,
  LocalShipping,
  VerifiedUser,
  Autorenew,
} from '@mui/icons-material';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import CartDrawer from '@/components/CartDrawer';
import { useProductsStore } from '@/lib/stores/productsStore';
import { useCartStore } from '@/lib/stores/cartStore';
import { formatCurrency } from '@/lib/utils/formatters';
import { useParams, useRouter } from 'next/navigation';
import { useSnackbar } from 'notistack';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const { selectedProduct, isLoading, fetchProductBySlug, products, fetchProducts } =
    useProductsStore();
  const { addItem } = useCartStore();
  const { enqueueSnackbar } = useSnackbar();

  const [cartOpen, setCartOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
  const [mainSwiper, setMainSwiper] = useState<any>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    if (slug) {
      fetchProductBySlug(slug);
      fetchProducts(1); // For related products
    }
  }, [slug]);

  const handleAddToCart = async () => {
    if (!selectedProduct) return;

    // Obtener el stock correcto basado en si hay variante seleccionada
    const currentStock = selectedVariant
      ? selectedProduct.variants.find((v) => v.id === selectedVariant)?.stock || 0
      : selectedProduct.stock;

    if (currentStock <= 0) {
      enqueueSnackbar('Producto sin stock', { variant: 'warning' });
      return;
    }

    if (selectedProduct.variants.length > 0 && !selectedVariant) {
      enqueueSnackbar('Selecciona una variante', { variant: 'warning' });
      return;
    }

    setIsAdding(true);
    try {
      await addItem(selectedProduct.id, quantity, selectedVariant || undefined);
      enqueueSnackbar('Producto agregado al carrito', { variant: 'success' });
      setCartOpen(true);
    } catch (error) {
      enqueueSnackbar('Error al agregar al carrito', { variant: 'error' });
    } finally {
      setIsAdding(false);
    }
  };

  const handleQuantityChange = (delta: number) => {
    // Obtener el stock correcto basado en si hay variante seleccionada
    const currentStock = selectedVariant
      ? selectedProduct?.variants.find((v) => v.id === selectedVariant)?.stock || 0
      : selectedProduct?.stock || 0;

    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= currentStock) {
      setQuantity(newQuantity);
    }
  };

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar onCartOpen={() => setCartOpen(true)} />
        <Box
          sx={{
            flexGrow: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <CircularProgress size={60} />
        </Box>
        <Footer />
        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      </Box>
    );
  }

  if (!selectedProduct) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar onCartOpen={() => setCartOpen(true)} />
        <Container maxWidth="lg" sx={{ py: 8, flexGrow: 1 }}>
          <Paper sx={{ p: 8, textAlign: 'center' }}>
            <Typography variant="h4" gutterBottom>
              Producto no encontrado
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              El producto que buscas no existe o fue eliminado
            </Typography>
            <Button variant="contained" onClick={() => router.push('/store')}>
              Volver a la Tienda
            </Button>
          </Paper>
        </Container>
        <Footer />
        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      </Box>
    );
  }

  const images = selectedProduct.images.length > 0
    ? selectedProduct.images.map((img) => img.url)
    : [
        selectedProduct.featuredImage ||
          `https://placehold.co/800x800/000000/FFD700?text=${encodeURIComponent(
            selectedProduct.name
          )}`,
      ];

  const discountPercentage = selectedProduct.compareAtPrice
    ? Math.round(
        ((selectedProduct.compareAtPrice - selectedProduct.price) /
          selectedProduct.compareAtPrice) *
          100
      )
    : 0;

  const relatedProducts = products
    .filter(
      (p) =>
        p.id !== selectedProduct.id &&
        p.categoryId === selectedProduct.categoryId
    )
    .slice(0, 4);

  // Calcular el stock actual basado en si hay variante seleccionada
  const currentStock = selectedVariant
    ? selectedProduct.variants.find((v) => v.id === selectedVariant)?.stock || 0
    : selectedProduct.variants.length > 0
    ? 0 // Si hay variantes pero no se ha seleccionado ninguna, stock es 0
    : selectedProduct.stock;

  // Calcular el precio actual basado en si hay variante seleccionada con precio
  const selectedVariantData = selectedVariant
    ? selectedProduct.variants.find((v) => v.id === selectedVariant)
    : null;

  const currentPrice = selectedVariantData?.price || selectedProduct.price;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar onCartOpen={() => setCartOpen(true)} />

      <Container maxWidth="lg" sx={{ py: 4, flexGrow: 1 }}>
        <Grid container spacing={4}>
          {/* Product Images */}
          <Grid item xs={12} md={6}>
            <Box sx={{ position: 'sticky', top: 100 }}>
              {/* Main Image */}
              <Swiper
                style={{ marginBottom: 16 }}
                spaceBetween={10}
                navigation={images.length > 1}
                loop={images.length > 1}
                onSwiper={setMainSwiper}
                onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                modules={[FreeMode, Navigation]}
                className="mySwiper2"
              >
                {images.map((image, index) => (
                  <SwiperSlide key={`main-${index}`}>
                    <Box
                      component="img"
                      src={image}
                      alt={`${selectedProduct.name} - ${index + 1}`}
                      sx={{
                        width: '100%',
                        height: 'auto',
                        maxHeight: 600,
                        objectFit: 'contain',
                        borderRadius: 2,
                        bgcolor: 'grey.100',
                      }}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Thumbnails */}
              {images.length > 1 && (
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {images.map((image, index) => (
                    <Box
                      key={`thumb-${index}`}
                      component="img"
                      src={image}
                      alt={`Thumbnail ${index + 1}`}
                      onClick={() => mainSwiper?.slideToLoop(index)}
                      sx={{
                        width: 'calc(25% - 8px)',
                        height: 80,
                        objectFit: 'cover',
                        borderRadius: 1,
                        cursor: 'pointer',
                        border: 2,
                        borderColor: activeIndex === index ? 'secondary.main' : 'grey.300',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          borderColor: 'secondary.main',
                          transform: 'scale(1.05)',
                        },
                      }}
                    />
                  ))}
                </Box>
              )}
            </Box>
          </Grid>

          {/* Product Info */}
          <Grid item xs={12} md={6}>
            <Box sx={{ px: { xs: 0, md: 3 } }}>
              {/* Product Name */}
              <Typography
                variant="h4"
                fontWeight={700}
                sx={{ mb: 0.5, color: '#000000' }}
              >
                {selectedProduct.name}
              </Typography>

              {/* Category & Badges */}
              <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap', alignItems: 'center' }}>
                {selectedProduct.category && (
                  <Typography
                    variant="body2"
                    sx={{ color: 'text.secondary' }}
                  >
                    {selectedProduct.category.name}
                  </Typography>
                )}
                {selectedProduct.isOnSale && (
                  <>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>•</Typography>
                    <Chip
                      label={`-${discountPercentage}% OFF`}
                      size="small"
                      sx={{
                        bgcolor: '#FFD700',
                        color: '#000000',
                        fontWeight: 700,
                        height: 24,
                      }}
                    />
                  </>
                )}
                {selectedProduct.isFeatured && (
                  <>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>•</Typography>
                    <Chip
                      label="DESTACADO"
                      size="small"
                      sx={{
                        bgcolor: '#FFD700',
                        color: '#000000',
                        fontWeight: 700,
                        height: 24,
                      }}
                    />
                  </>
                )}
              </Box>

              {/* Price */}
              <Box sx={{ mb: 4 }}>
                <Typography
                  variant="body2"
                  sx={{
                    color: 'text.secondary',
                    fontWeight: 600,
                    mb: 0.5,
                    letterSpacing: 0.5,
                  }}
                >
                  Tu precio:
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 2 }}>
                  {selectedProduct.compareAtPrice && selectedProduct.isOnSale ? (
                    <>
                      <Typography
                        variant="h4"
                        fontWeight={700}
                        sx={{ color: '#000000' }}
                      >
                        {formatCurrency(currentPrice)}
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{
                          textDecoration: 'line-through',
                          color: 'text.secondary',
                        }}
                      >
                        {formatCurrency(selectedProduct.compareAtPrice)}
                      </Typography>
                    </>
                  ) : (
                    <Typography
                      variant="h4"
                      fontWeight={700}
                      sx={{ color: '#000000' }}
                    >
                      {formatCurrency(currentPrice)}
                    </Typography>
                  )}
                </Box>
              </Box>

              {/* Description */}
              {selectedProduct.description && (
                <Box sx={{ mb: 4 }}>
                  <Typography variant="body1" sx={{ color: 'text.primary', lineHeight: 1.7 }}>
                    {selectedProduct.description}
                  </Typography>
                </Box>
              )}

              {/* Variants - Size Selection */}
              {selectedProduct.variants.length > 0 && (
                <Box sx={{ mb: 4 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                    <Typography variant="subtitle1" fontWeight={700} sx={{ color: '#000000' }}>
                      Selecciona tu talla
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: 'text.secondary',
                        cursor: 'pointer',
                        '&:hover': { color: '#000000' },
                      }}
                    >
                      Guía de tallas
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))',
                      gap: 1,
                    }}
                  >
                    {selectedProduct.variants
                      .filter((v) => v.isActive)
                      .map((variant) => {
                        const isSelected = selectedVariant === variant.id;
                        const isOutOfStock = variant.stock <= 0;

                        return (
                          <Button
                            key={variant.id}
                            onClick={() => {
                              if (!isOutOfStock) {
                                setSelectedVariant(variant.id);
                                setQuantity(1);
                              }
                            }}
                            disabled={isOutOfStock}
                            sx={{
                              py: 1.5,
                              px: 2,
                              border: 2,
                              borderColor: isSelected ? '#000000' : isOutOfStock ? 'grey.300' : 'grey.400',
                              bgcolor: isSelected ? '#000000' : 'transparent',
                              color: isSelected ? '#FFFFFF' : isOutOfStock ? 'grey.400' : '#000000',
                              fontWeight: 600,
                              fontSize: '0.875rem',
                              borderRadius: 1,
                              textTransform: 'none',
                              minHeight: 48,
                              position: 'relative',
                              '&:hover': {
                                borderColor: isOutOfStock ? 'grey.300' : '#000000',
                                bgcolor: isSelected ? '#000000' : 'transparent',
                              },
                              '&:disabled': {
                                bgcolor: 'transparent',
                                opacity: 0.5,
                                textDecoration: 'line-through',
                              },
                            }}
                          >
                            {variant.name}
                          </Button>
                        );
                      })}
                  </Box>
                </Box>
              )}

              {/* Stock Status */}
              {selectedProduct.variants.length > 0 && !selectedVariant ? (
                <Box sx={{ mb: 3, p: 1.5, bgcolor: 'grey.100', borderRadius: 1 }}>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Selecciona una talla para ver disponibilidad
                  </Typography>
                </Box>
              ) : currentStock > 0 && currentStock <= selectedProduct.lowStockThreshold ? (
                <Box sx={{ mb: 3, p: 1.5, bgcolor: '#FFF3CD', borderRadius: 1 }}>
                  <Typography variant="body2" sx={{ color: '#856404', fontWeight: 600 }}>
                    ¡Últimas {currentStock} unidades disponibles!
                  </Typography>
                </Box>
              ) : null}

              {/* Quantity */}
              {currentStock > 0 && (
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle1" fontWeight={700} gutterBottom sx={{ color: '#000000' }}>
                    Cantidad
                  </Typography>
                  <Box
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      border: 2,
                      borderColor: 'grey.300',
                      borderRadius: 1,
                    }}
                  >
                    <IconButton
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= 1}
                      sx={{
                        borderRadius: 0,
                        '&:hover': { bgcolor: 'grey.100' },
                      }}
                    >
                      <Remove />
                    </IconButton>
                    <Typography
                      sx={{
                        px: 4,
                        py: 1,
                        fontWeight: 700,
                        minWidth: 80,
                        textAlign: 'center',
                        color: '#000000',
                        fontSize: '1.125rem',
                      }}
                    >
                      {quantity}
                    </Typography>
                    <IconButton
                      onClick={() => handleQuantityChange(1)}
                      disabled={quantity >= currentStock}
                      sx={{
                        borderRadius: 0,
                        '&:hover': { bgcolor: 'grey.100' },
                      }}
                    >
                      <Add />
                    </IconButton>
                  </Box>
                </Box>
              )}

              {/* Action Buttons */}
              <Box sx={{ mb: 4 }}>
                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  onClick={handleAddToCart}
                  disabled={currentStock <= 0 || isAdding || (selectedProduct.variants.length > 0 && !selectedVariant)}
                  sx={{
                    py: 2,
                    fontWeight: 700,
                    fontSize: '1rem',
                    bgcolor: '#000000',
                    color: '#FFFFFF',
                    borderRadius: 2,
                    textTransform: 'none',
                    '&:hover': {
                      bgcolor: '#333333',
                    },
                    '&:disabled': {
                      bgcolor: 'grey.300',
                      color: 'grey.600',
                    },
                  }}
                >
                  {isAdding
                    ? 'Agregando...'
                    : selectedProduct.variants.length > 0 && !selectedVariant
                    ? 'Selecciona una talla'
                    : currentStock > 0
                    ? 'Agregar al carrito'
                    : 'Sin stock'}
                </Button>
              </Box>

              {/* Features */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 3, borderTop: 1, borderColor: 'grey.200' }}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                  <LocalShipping sx={{ color: '#000000', mt: 0.5 }} />
                  <Box>
                    <Typography variant="body2" fontWeight={700} sx={{ color: '#000000' }}>
                      Envío gratis
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      En compras superiores a $50.000
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                  <Autorenew sx={{ color: '#000000', mt: 0.5 }} />
                  <Box>
                    <Typography variant="body2" fontWeight={700} sx={{ color: '#000000' }}>
                      Devoluciones gratuitas
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      30 días para cambios y devoluciones
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                  <VerifiedUser sx={{ color: '#000000', mt: 0.5 }} />
                  <Box>
                    <Typography variant="body2" fontWeight={700} sx={{ color: '#000000' }}>
                      Compra 100% segura
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Protección de datos garantizada
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <Box sx={{ mt: 8 }}>
            <Typography variant="h4" fontWeight={700} gutterBottom>
              Productos Relacionados
            </Typography>
            <Grid container spacing={3} sx={{ mt: 2 }}>
              {relatedProducts.map((product) => (
                <Grid item key={product.id} xs={12} sm={6} md={3}>
                  <ProductCard product={product} onAddToCart={() => setCartOpen(true)} />
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
      </Container>

      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </Box>
  );
}
