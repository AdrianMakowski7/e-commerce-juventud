'use client';

import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  Chip,
  Divider,
  Alert,
  CircularProgress,
  InputAdornment,
  IconButton,
} from '@mui/material';
import {
  Save,
  RestartAlt,
  Language,
  Public,
  Twitter,
  Email,
  Phone,
  Close,
} from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { seoActions, SeoSettings } from '@/lib/actions/seoActions';
import MediaLibraryWithFolders from '@/components/MediaLibraryWithFolders';

export default function SeoPage() {
  const { enqueueSnackbar } = useSnackbar();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [seoSettings, setSeoSettings] = useState<SeoSettings | null>(null);
  const [mediaLibraryOpen, setMediaLibraryOpen] = useState(false);
  const [newKeyword, setNewKeyword] = useState('');

  useEffect(() => {
    loadSeoSettings();
  }, []);

  const loadSeoSettings = async () => {
    try {
      const data = await seoActions.get();
      setSeoSettings(data);
    } catch (error: any) {
      enqueueSnackbar('Error al cargar configuración SEO', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!seoSettings) return;

    try {
      setSaving(true);
      await seoActions.update(seoSettings);
      enqueueSnackbar('Configuración SEO guardada correctamente', { variant: 'success' });
    } catch (error: any) {
      enqueueSnackbar('Error al guardar configuración SEO', { variant: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!confirm('¿Estás seguro de que quieres restaurar la configuración SEO por defecto?')) {
      return;
    }

    try {
      setSaving(true);
      const data = await seoActions.reset();
      setSeoSettings(data);
      enqueueSnackbar('Configuración SEO restaurada', { variant: 'success' });
    } catch (error: any) {
      enqueueSnackbar('Error al restaurar configuración SEO', { variant: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleAddKeyword = () => {
    if (!newKeyword.trim() || !seoSettings) return;

    setSeoSettings({
      ...seoSettings,
      siteKeywords: [...seoSettings.siteKeywords, newKeyword.trim()],
    });
    setNewKeyword('');
  };

  const handleDeleteKeyword = (keyword: string) => {
    if (!seoSettings) return;

    setSeoSettings({
      ...seoSettings,
      siteKeywords: seoSettings.siteKeywords.filter((k) => k !== keyword),
    });
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!seoSettings) {
    return (
      <Alert severity="error">No se pudo cargar la configuración SEO</Alert>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" fontWeight={700}>
          Configuración SEO
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<RestartAlt />}
            onClick={handleReset}
            disabled={saving}
          >
            Restaurar
          </Button>
          <Button
            variant="contained"
            startIcon={<Save />}
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? 'Guardando...' : 'Guardar Cambios'}
          </Button>
        </Box>
      </Box>

      <Grid container spacing={3}>
        {/* Información Básica */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={600} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Language /> Información Básica
            </Typography>
            <Divider sx={{ mb: 3 }} />

            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Nombre del Sitio"
                  value={seoSettings.siteName}
                  onChange={(e) => setSeoSettings({ ...seoSettings, siteName: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Título del Sitio"
                  value={seoSettings.siteTitle}
                  onChange={(e) => setSeoSettings({ ...seoSettings, siteTitle: e.target.value })}
                  helperText="Aparece en la pestaña del navegador"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label="Descripción del Sitio"
                  value={seoSettings.siteDescription}
                  onChange={(e) => setSeoSettings({ ...seoSettings, siteDescription: e.target.value })}
                  helperText="Breve descripción que aparece en resultados de búsqueda"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Agregar Palabra Clave"
                  value={newKeyword}
                  onChange={(e) => setNewKeyword(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddKeyword()}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <Button onClick={handleAddKeyword} size="small">
                          Agregar
                        </Button>
                      </InputAdornment>
                    ),
                  }}
                  helperText="Presiona Enter o haz clic en Agregar"
                />
                <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {seoSettings.siteKeywords.map((keyword) => (
                    <Chip
                      key={keyword}
                      label={keyword}
                      onDelete={() => handleDeleteKeyword(keyword)}
                      deleteIcon={<Close />}
                      color="primary"
                      variant="outlined"
                    />
                  ))}
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Open Graph (Redes Sociales) */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={600} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Public /> Open Graph (Redes Sociales)
            </Typography>
            <Divider sx={{ mb: 3 }} />

            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-end' }}>
                  <TextField
                    fullWidth
                    label="Imagen OG (URL)"
                    value={seoSettings.ogImage || ''}
                    onChange={(e) => setSeoSettings({ ...seoSettings, ogImage: e.target.value })}
                    helperText="Imagen que aparece al compartir en redes sociales (1200x630px recomendado)"
                  />
                  <Button
                    variant="outlined"
                    onClick={() => setMediaLibraryOpen(true)}
                    sx={{ minWidth: 150, mb: 2.5 }}
                  >
                    Seleccionar
                  </Button>
                </Box>
                {seoSettings.ogImage && (
                  <Box sx={{ mt: 2 }}>
                    <img
                      src={seoSettings.ogImage}
                      alt="OG Image Preview"
                      style={{ maxWidth: '300px', borderRadius: '8px', border: '1px solid #ddd' }}
                    />
                  </Box>
                )}
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Tipo OG"
                  value={seoSettings.ogType}
                  onChange={(e) => setSeoSettings({ ...seoSettings, ogType: e.target.value })}
                  helperText="Generalmente 'website'"
                />
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Twitter Card */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={600} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Twitter /> Twitter Card
            </Typography>
            <Divider sx={{ mb: 3 }} />

            <Grid container spacing={2}>
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  label="Tipo de Card"
                  value={seoSettings.twitterCard}
                  onChange={(e) => setSeoSettings({ ...seoSettings, twitterCard: e.target.value })}
                  helperText="summary o summary_large_image"
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  label="Twitter Site"
                  value={seoSettings.twitterSite || ''}
                  onChange={(e) => setSeoSettings({ ...seoSettings, twitterSite: e.target.value })}
                  placeholder="@username"
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  label="Twitter Creator"
                  value={seoSettings.twitterCreator || ''}
                  onChange={(e) => setSeoSettings({ ...seoSettings, twitterCreator: e.target.value })}
                  placeholder="@username"
                />
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Configuración Técnica */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Configuración Técnica
            </Typography>
            <Divider sx={{ mb: 3 }} />

            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Robots"
                  value={seoSettings.robots}
                  onChange={(e) => setSeoSettings({ ...seoSettings, robots: e.target.value })}
                  helperText="index, follow | noindex, nofollow"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Idioma"
                  value={seoSettings.language}
                  onChange={(e) => setSeoSettings({ ...seoSettings, language: e.target.value })}
                  placeholder="es"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Google Site Verification"
                  value={seoSettings.googleSiteVerification || ''}
                  onChange={(e) => setSeoSettings({ ...seoSettings, googleSiteVerification: e.target.value })}
                  helperText="Código de verificación de Google Search Console"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Bing Site Verification"
                  value={seoSettings.bingSiteVerification || ''}
                  onChange={(e) => setSeoSettings({ ...seoSettings, bingSiteVerification: e.target.value })}
                  helperText="Código de verificación de Bing Webmaster Tools"
                />
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Información de Contacto */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Información de Contacto
            </Typography>
            <Divider sx={{ mb: 3 }} />

            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Email de Contacto"
                  type="email"
                  value={seoSettings.contactEmail || ''}
                  onChange={(e) => setSeoSettings({ ...seoSettings, contactEmail: e.target.value })}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Teléfono de Contacto"
                  value={seoSettings.contactPhone || ''}
                  onChange={(e) => setSeoSettings({ ...seoSettings, contactPhone: e.target.value })}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Phone />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>

      {/* Media Library */}
      <MediaLibraryWithFolders
        open={mediaLibraryOpen}
        onClose={() => setMediaLibraryOpen(false)}
        onSelect={(url) => {
          setSeoSettings({ ...seoSettings, ogImage: url });
          setMediaLibraryOpen(false);
        }}
      />
    </Container>
  );
}
