'use client';

import React, { useEffect, useState } from 'react';
import { Box, Container, Typography, CircularProgress, Paper, Fab, Tooltip } from '@mui/material';
import { Edit, EditOff } from '@mui/icons-material';
import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from './CartDrawer';
import InlineEditableContent from './InlineEditableContent';
import api from '@/lib/config/axios';
import { PageContent } from '@/interfaces/content';
import { useAuthStore } from '@/lib/stores/authStore';

interface PublicPageProps {
  pageId: string;
  defaultTitle: string;
}

export default function PublicPage({ pageId, defaultTitle }: PublicPageProps) {
  const [cartOpen, setCartOpen] = useState(false);
  const [page, setPage] = useState<PageContent | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const { user } = useAuthStore();

  const isAdmin = user?.isAdmin;

  useEffect(() => {
    loadPage();
  }, [pageId]);

  const loadPage = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await api.get(`/content/page/${pageId}`);
      setPage(response.data);
    } catch (error: any) {
      console.error('Error loading page:', error);
      setError('No se pudo cargar el contenido de esta página');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar onCartOpen={() => setCartOpen(true)} />

      <Box sx={{ bgcolor: 'background.paper', py: 8, flexGrow: 1 }}>
        <Container maxWidth="lg" sx={{ position: 'relative' }}>
          {isLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
              <CircularProgress />
            </Box>
          ) : error ? (
            <Paper sx={{ p: 4, textAlign: 'center' }}>
              <Typography variant="h5" gutterBottom>
                {defaultTitle}
              </Typography>
              <Typography color="text.secondary">
                {error}
              </Typography>
            </Paper>
          ) : page ? (
            <Box>
              <InlineEditableContent
                content={page}
                field="title"
                isEditMode={isEditMode}
                onUpdate={loadPage}
                variant="h3"
              >
                <Typography variant="h3" fontWeight={700} gutterBottom sx={{ mb: 4, color: 'primary.main' }}>
                  {page?.title || defaultTitle}
                </Typography>
              </InlineEditableContent>

              <Paper sx={{ p: 4 }}>
                <InlineEditableContent
                  content={page}
                  field="content"
                  isEditMode={isEditMode}
                  onUpdate={loadPage}
                  multiline
                  variant="body1"
                >
                  <Typography
                    component="div"
                    sx={{
                      whiteSpace: 'pre-wrap',
                      lineHeight: 1.8,
                      '& p': { mb: 2 },
                      '& h1, & h2, & h3': { mt: 3, mb: 2, fontWeight: 700 },
                      '& ul, & ol': { pl: 3, mb: 2 },
                      '& li': { mb: 1 },
                    }}
                  >
                    {page?.content || 'Esta página aún no tiene contenido.'}
                  </Typography>
                </InlineEditableContent>
              </Paper>
            </Box>
          ) : null}

          {/* Edit Mode Toggle - Solo visible para admins */}
          {isAdmin && (
            <Tooltip title={isEditMode ? 'Salir del modo edición' : 'Entrar en modo edición'}>
              <Fab
                color={isEditMode ? 'secondary' : 'primary'}
                onClick={() => setIsEditMode(!isEditMode)}
                sx={{
                  position: 'fixed',
                  bottom: 32,
                  right: 32,
                  zIndex: 1000,
                  boxShadow: 4,
                }}
              >
                {isEditMode ? <EditOff /> : <Edit />}
              </Fab>
            </Tooltip>
          )}
        </Container>
      </Box>

      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </Box>
  );
}
