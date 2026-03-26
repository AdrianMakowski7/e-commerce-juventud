'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  Typography,
  Badge,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Menu,
  MenuItem,
  Avatar,
  Container,
  Divider,
} from '@mui/material';
import {
  ShoppingCart,
  Menu as MenuIcon,
  Close,
} from '@mui/icons-material';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/stores/authStore';
import { useCartStore } from '@/lib/stores/cartStore';
import { useProductsStore } from '@/lib/stores/productsStore';

interface NavbarProps {
  onCartOpen: () => void;
}

export default function Navbar({ onCartOpen }: NavbarProps) {
  const router = useRouter();

  const { user, isAuthenticated, logout } = useAuthStore();
  const { cart, fetchCart } = useCartStore();
  const { categories, fetchCategories } = useProductsStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userAnchor, setUserAnchor] = useState<null | HTMLElement>(null);

  useEffect(() => {
    fetchCart();
    fetchCategories();
  }, []);

  // Calculate cart items count from cart state - this will trigger re-render when cart changes
  // Using useMemo to ensure the calculation is only done when cart changes
  const cartItemsCount = useMemo(() => {
    return cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;
  }, [cart]);

  const handleLogout = () => {
    logout();
    setUserAnchor(null);
    router.push('/');
  };

  const handleCategoryClick = (categorySlug: string) => {
    setMobileMenuOpen(false);
    router.push(`/store?category=${categorySlug}`);
  };

  return (
    <>
      <AppBar
        position="fixed"
        color="primary"
        elevation={2}
        sx={{
          borderBottom: '2px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
        }}
      >
        <Container maxWidth="lg" sx={{ maxWidth: '1200px' }}>
          <Toolbar sx={{ py: 1, px: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center', minHeight: '117px' }}>
            {/* Left: Hamburger Menu */}
            <IconButton
              color="inherit"
              edge="start"
              onClick={() => setMobileMenuOpen(true)}
              sx={{ p: 1.5 }}
            >
              <MenuIcon />
            </IconButton>

            {/* Center: Logo */}
            <Box
              component={Link}
              href="/"
              sx={{
                display: 'flex',
                alignItems: 'center',
                textDecoration: 'none',
                color: 'inherit',
                position: 'absolute',
                left: '50%',
                transform: 'translateX(-50%)',
              }}
            >
              <Box
                component="img"
                src="/images/logo.png"
                alt="Club Atlético Juventud de Las Piedras"
                sx={{
                  height: '75px',
                  marginTop: '21px',
                  width: 'auto',
                  filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.5))',
                }}
              />
            </Box>

            {/* Right: Cart and User */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {/* Cart Button */}
              <IconButton
                color="inherit"
                onClick={onCartOpen}
                sx={{ p: 1.5 }}
              >
                <Badge badgeContent={cartItemsCount} color="secondary">
                  <ShoppingCart />
                </Badge>
              </IconButton>

              {/* User Menu - Only show when authenticated */}
              {isAuthenticated && (
                <>
                  <IconButton
                    onClick={(e) => setUserAnchor(e.currentTarget)}
                    sx={{ p: 0.5 }}
                  >
                    <Avatar
                      src={user?.avatar}
                      alt={user?.name}
                      sx={{
                        width: 36,
                        height: 36,
                        bgcolor: 'secondary.main',
                        color: 'primary.main',
                      }}
                    >
                      {user?.name?.charAt(0)}
                    </Avatar>
                  </IconButton>
                  <Menu
                    anchorEl={userAnchor}
                    open={Boolean(userAnchor)}
                    onClose={() => setUserAnchor(null)}
                    transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                    anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                    disableScrollLock
                  >
                    <MenuItem disabled>
                      <Typography variant="body2" color="text.secondary">
                        {user?.email}
                      </Typography>
                    </MenuItem>
                    <Divider />
                    <MenuItem onClick={() => { setUserAnchor(null); router.push('/profile'); }}>
                      Mi Perfil
                    </MenuItem>
                    <MenuItem onClick={() => { setUserAnchor(null); router.push('/profile/orders'); }}>
                      Mis Pedidos
                    </MenuItem>
                    {user?.isAdmin && (
                      <MenuItem onClick={() => { setUserAnchor(null); router.push('/admin'); }}>
                        Panel Admin
                      </MenuItem>
                    )}
                    <Divider />
                    <MenuItem onClick={handleLogout}>
                      Cerrar Sesion
                    </MenuItem>
                  </Menu>
                </>
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
      {/* Spacer to prevent content overlap */}
      <Toolbar sx={{ minHeight: '117px' }} />

      {/* Hamburger Menu Drawer */}
      <Drawer
        anchor="left"
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        disableScrollLock
      >
        <Box sx={{ width: 280 }}>
          <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: 'primary.main', color: 'white' }}>
            <Typography variant="h6" fontWeight={700}>
              Menu
            </Typography>
            <IconButton onClick={() => setMobileMenuOpen(false)} sx={{ color: 'white' }}>
              <Close />
            </IconButton>
          </Box>
          <Divider />
          <List>
            <ListItem disablePadding>
              <ListItemButton
                component={Link}
                href="/store"
                onClick={() => setMobileMenuOpen(false)}
              >
                <ListItemText primary="Todos los Productos" />
              </ListItemButton>
            </ListItem>
            <Divider />
            <ListItem>
              <ListItemText
                primary="Categorias"
                primaryTypographyProps={{ variant: 'overline', fontWeight: 700, color: 'text.secondary' }}
              />
            </ListItem>
            {categories.map((category) => (
              <ListItem key={category.id} disablePadding>
                <ListItemButton
                  onClick={() => handleCategoryClick(category.slug)}
                >
                  <ListItemText primary={category.name} />
                </ListItemButton>
              </ListItem>
            ))}
            <Divider sx={{ my: 2 }} />
            {isAuthenticated ? (
              <>
                <ListItem>
                  <ListItemText
                    primary="Mi Cuenta"
                    primaryTypographyProps={{ variant: 'overline', fontWeight: 700, color: 'text.secondary' }}
                  />
                </ListItem>
                <ListItem disablePadding>
                  <ListItemButton
                    component={Link}
                    href="/profile"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <ListItemText primary="Mi Perfil" />
                  </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                  <ListItemButton
                    component={Link}
                    href="/profile/orders"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <ListItemText primary="Mis Pedidos" />
                  </ListItemButton>
                </ListItem>
                {user?.isAdmin && (
                  <ListItem disablePadding>
                    <ListItemButton
                      component={Link}
                      href="/admin"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <ListItemText primary="Panel Admin" />
                    </ListItemButton>
                  </ListItem>
                )}
                <Divider sx={{ my: 1 }} />
                <ListItem disablePadding>
                  <ListItemButton onClick={() => { setMobileMenuOpen(false); handleLogout(); }}>
                    <ListItemText primary="Cerrar Sesion" />
                  </ListItemButton>
                </ListItem>
              </>
            ) : (
              <ListItem disablePadding>
                <ListItemButton
                  component={Link}
                  href="/auth/login"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <ListItemText primary="Ingresar como Admin" />
                </ListItemButton>
              </ListItem>
            )}
          </List>
        </Box>
      </Drawer>
    </>
  );
}
