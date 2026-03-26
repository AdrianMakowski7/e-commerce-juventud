'use client';

import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  IconButton,
  Divider,
  Fab,
  Tooltip,
} from '@mui/material';
import {
  Facebook,
  Instagram,
  Twitter,
  YouTube,
  Email,
  Phone,
  LocationOn,
  Edit,
  EditOff,
} from '@mui/icons-material';
import api from '@/lib/config/axios';
import { PageContent } from '@/interfaces/content';
import { useAuthStore } from '@/lib/stores/authStore';
import InlineEditableContent from './InlineEditableContent';
import EditableFooterField from './EditableFooterField';

interface FooterData {
  brandName: string;
  description: string;
  email: string;
  phone: string;
  address: string;
  copyright: string;
  socialLinks: {
    facebook: string;
    instagram: string;
    twitter: string;
    youtube: string;
  };
}

interface FooterProps {
  globalEditMode?: boolean;
}

export default function Footer({ globalEditMode = false }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const [footerContent, setFooterContent] = useState<PageContent | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const { user } = useAuthStore();

  const isAdmin = user?.isAdmin;

  // Solo mostrar el botón cuando está en modo edición global
  const showEditButton = globalEditMode && isAdmin;

  useEffect(() => {
    loadFooterContent();
  }, []);

  const loadFooterContent = async () => {
    try {
      const response = await api.get('/content/page/footer_content');
      setFooterContent(response.data);
    } catch (error) {
      console.error('Error loading footer content:', error);
    }
  };

  // Parse footer data from content field
  const footerData: FooterData = footerContent?.content
    ? JSON.parse(footerContent.content)
    : {
        brandName: 'Club Atlético Juventud de Las Piedras',
        description: 'Tienda oficial del club. Productos oficiales y merchandising para los verdaderos hinchas del Juve.',
        email: 'info@juventudlp.com.uy',
        phone: '+598 2364 5678',
        address: 'Las Piedras, Canelones, Uruguay',
        copyright: 'Social Sport. Todos los derechos reservados.',
        socialLinks: {
          facebook: '#',
          instagram: '#',
          twitter: '#',
          youtube: '#',
        },
      };

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'primary.main',
        color: 'white',
        pt: 8,
        pb: 4,
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Brand & About */}
          <Grid item xs={12} sm={4} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Box
                component="img"
                src="/images/logo.png"
                alt="Club Atlético Juventud de Las Piedras"
                sx={{
                  height: 60,
                  width: 'auto',
                  filter: 'drop-shadow(0 2px 6px rgba(0, 0, 0, 0.4))',
                  mr: 2,
                }}
              />
              {footerContent && (
                <InlineEditableContent
                  content={footerContent}
                  field="title"
                  isEditMode={isEditMode}
                  onUpdate={loadFooterContent}
                  variant="h5"
                >
                  <Typography
                    variant="h5"
                    fontWeight={700}
                    sx={{
                      color: 'white',
                    }}
                  >
                    {footerData.brandName}
                  </Typography>
                </InlineEditableContent>
              )}
              {!footerContent && (
                <Typography
                  variant="h5"
                  fontWeight={700}
                  sx={{
                    color: 'white',
                  }}
                >
                  {footerData.brandName}
                </Typography>
              )}
            </Box>
            {footerContent && (
              <InlineEditableContent
                content={footerContent}
                field="subtitle"
                isEditMode={isEditMode}
                onUpdate={loadFooterContent}
                multiline
                variant="body2"
              >
                <Typography variant="body2" sx={{ mb: 2, color: 'grey.400' }}>
                  {footerData.description}
                </Typography>
              </InlineEditableContent>
            )}
            {!footerContent && (
              <Typography variant="body2" sx={{ mb: 2, color: 'grey.400' }}>
                {footerData.description}
              </Typography>
            )}
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton
                size="small"
                sx={{
                  bgcolor: 'rgba(255, 255, 255, 0.1)',
                  color: 'white',
                  '&:hover': {
                    bgcolor: 'white',
                    color: 'primary.main',
                  },
                }}
              >
                <Facebook />
              </IconButton>
              <IconButton
                size="small"
                sx={{
                  bgcolor: 'rgba(255, 255, 255, 0.1)',
                  color: 'white',
                  '&:hover': {
                    bgcolor: 'white',
                    color: 'primary.main',
                  },
                }}
              >
                <Instagram />
              </IconButton>
              <IconButton
                size="small"
                sx={{
                  bgcolor: 'rgba(255, 255, 255, 0.1)',
                  color: 'white',
                  '&:hover': {
                    bgcolor: 'white',
                    color: 'primary.main',
                  },
                }}
              >
                <Twitter />
              </IconButton>
              <IconButton
                size="small"
                sx={{
                  bgcolor: 'rgba(255, 255, 255, 0.1)',
                  color: 'white',
                  '&:hover': {
                    bgcolor: 'white',
                    color: 'primary.main',
                  },
                }}
              >
                <YouTube />
              </IconButton>
            </Box>
          </Grid>

          {/* Customer Service */}
          <Grid item xs={12} sm={4} md={4}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Atencion al Cliente
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link
                href="/help"
                color="inherit"
                underline="hover"
                sx={{
                  color: 'grey.400',
                  '&:hover': { color: 'white' },
                }}
              >
                Ayuda
              </Link>
              <Link
                href="/faq"
                color="inherit"
                underline="hover"
                sx={{
                  color: 'grey.400',
                  '&:hover': { color: 'white' },
                }}
              >
                Preguntas Frecuentes
              </Link>
              <Link
                href="/privacy"
                color="inherit"
                underline="hover"
                sx={{
                  color: 'grey.400',
                  '&:hover': { color: 'white' },
                }}
              >
                Politica de Privacidad
              </Link>
            </Box>
          </Grid>

          {/* Contact */}
          <Grid item xs={12} sm={4} md={4}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Contacto
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Email fontSize="small" sx={{ color: 'white' }} />
                {footerContent && (
                  <EditableFooterField
                    content={footerContent}
                    jsonPath="email"
                    isEditMode={isEditMode}
                    onUpdate={loadFooterContent}
                  >
                    <Typography variant="body2" sx={{ color: 'grey.400' }}>
                      {footerData.email}
                    </Typography>
                  </EditableFooterField>
                )}
                {!footerContent && (
                  <Typography variant="body2" sx={{ color: 'grey.400' }}>
                    {footerData.email}
                  </Typography>
                )}
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Phone fontSize="small" sx={{ color: 'white' }} />
                {footerContent && (
                  <EditableFooterField
                    content={footerContent}
                    jsonPath="phone"
                    isEditMode={isEditMode}
                    onUpdate={loadFooterContent}
                  >
                    <Typography variant="body2" sx={{ color: 'grey.400' }}>
                      {footerData.phone}
                    </Typography>
                  </EditableFooterField>
                )}
                {!footerContent && (
                  <Typography variant="body2" sx={{ color: 'grey.400' }}>
                    {footerData.phone}
                  </Typography>
                )}
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <LocationOn fontSize="small" sx={{ color: 'white' }} />
                {footerContent && (
                  <EditableFooterField
                    content={footerContent}
                    jsonPath="address"
                    isEditMode={isEditMode}
                    onUpdate={loadFooterContent}
                  >
                    <Typography variant="body2" sx={{ color: 'grey.400' }}>
                      {footerData.address}
                    </Typography>
                  </EditableFooterField>
                )}
                {!footerContent && (
                  <Typography variant="body2" sx={{ color: 'grey.400' }}>
                    {footerData.address}
                  </Typography>
                )}
              </Box>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, borderColor: 'rgba(255, 215, 0, 0.2)' }} />

        {/* Copyright */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
            position: 'relative',
          }}
        >
          {footerContent && (
            <EditableFooterField
              content={footerContent}
              jsonPath="copyright"
              isEditMode={isEditMode}
              onUpdate={loadFooterContent}
            >
              <Typography variant="body2" sx={{ color: 'grey.400' }}>
                © {currentYear} {footerData.copyright}
              </Typography>
            </EditableFooterField>
          )}
          {!footerContent && (
            <Typography variant="body2" sx={{ color: 'grey.400' }}>
              © {currentYear} {footerData.copyright}
            </Typography>
          )}
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Link
              href="/terms"
              color="inherit"
              underline="hover"
              sx={{
                color: 'grey.400',
                fontSize: '0.875rem',
                '&:hover': { color: 'secondary.main' },
              }}
            >
              Terminos y Condiciones
            </Link>
            <Link
              href="/privacy"
              color="inherit"
              underline="hover"
              sx={{
                color: 'grey.400',
                fontSize: '0.875rem',
                '&:hover': { color: 'secondary.main' },
              }}
            >
              Privacidad
            </Link>
          </Box>
        </Box>

        {/* Edit Mode Toggle - Solo visible cuando está en modo edición global */}
        {showEditButton && footerContent && (
          <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
            <Tooltip title={isEditMode ? 'Salir del modo edición del footer' : 'Editar footer'}>
              <Fab
                color={isEditMode ? 'secondary' : 'primary'}
                size="small"
                onClick={() => setIsEditMode(!isEditMode)}
              >
                {isEditMode ? <EditOff /> : <Edit />}
              </Fab>
            </Tooltip>
          </Box>
        )}
      </Container>
    </Box>
  );
}
