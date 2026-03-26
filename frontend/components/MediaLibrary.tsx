'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  IconButton,
  TextField,
  Tab,
  Tabs,
  CircularProgress,
  Alert,
} from '@mui/material';
import { Delete, CloudUpload, Check } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { MediaFile } from '@/interfaces/media';
import { mediaActions } from '@/lib/actions/mediaActions';

interface MediaLibraryProps {
  open: boolean;
  onClose: () => void;
  onSelect: (url: string) => void;
  currentUrl?: string;
}

export default function MediaLibrary({ open, onClose, onSelect, currentUrl }: MediaLibraryProps) {
  const [tab, setTab] = useState(0);
  const [media, setMedia] = useState<MediaFile[]>([]);
  const [selectedMedia, setSelectedMedia] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    if (open && tab === 0) {
      loadMedia();
    }
  }, [open, tab]);

  const loadMedia = async () => {
    try {
      setIsLoading(true);
      const data = await mediaActions.getAll({ mimeType: 'image' });
      setMedia(data);
    } catch (error: any) {
      enqueueSnackbar(error.response?.data?.message || 'Error al cargar imágenes', {
        variant: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validar que sea una imagen
    if (!file.type.startsWith('image/')) {
      enqueueSnackbar('Solo se permiten archivos de imagen', { variant: 'error' });
      return;
    }

    // Validar tamaño (5MB)
    if (file.size > 5 * 1024 * 1024) {
      enqueueSnackbar('El archivo no debe superar los 5MB', { variant: 'error' });
      return;
    }

    try {
      setIsUploading(true);
      const uploadedMedia = await mediaActions.upload(file);
      enqueueSnackbar('Imagen subida exitosamente', { variant: 'success' });
      await loadMedia();
      setSelectedMedia(uploadedMedia.url);
    } catch (error: any) {
      enqueueSnackbar(error.response?.data?.message || 'Error al subir imagen', {
        variant: 'error',
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar esta imagen?')) return;

    try {
      await mediaActions.delete(id);
      enqueueSnackbar('Imagen eliminada', { variant: 'success' });
      await loadMedia();
      if (selectedMedia === media.find((m) => m.id === id)?.url) {
        setSelectedMedia(null);
      }
    } catch (error: any) {
      enqueueSnackbar(error.response?.data?.message || 'Error al eliminar imagen', {
        variant: 'error',
      });
    }
  };

  const handleSelect = () => {
    if (selectedMedia) {
      onSelect(selectedMedia);
      onClose();
    }
  };

  const filteredMedia = media.filter(
    (m) =>
      m.filename.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.alt?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle>Biblioteca de Medios</DialogTitle>
      <DialogContent>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
          <Tabs value={tab} onChange={(e, v) => setTab(v)}>
            <Tab label="Biblioteca" />
            <Tab label="Subir Nueva" />
          </Tabs>
        </Box>

        {tab === 0 && (
          <Box>
            <TextField
              fullWidth
              placeholder="Buscar imágenes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{ mb: 2 }}
            />

            {isLoading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                <CircularProgress />
              </Box>
            ) : filteredMedia.length === 0 ? (
              <Alert severity="info">
                No hay imágenes en la biblioteca. Sube una nueva imagen en la pestaña "Subir Nueva".
              </Alert>
            ) : (
              <Grid container spacing={2} sx={{ maxHeight: 400, overflow: 'auto' }}>
                {filteredMedia.map((item) => (
                  <Grid item xs={6} sm={4} md={3} key={item.id}>
                    <Card
                      sx={{
                        cursor: 'pointer',
                        border: selectedMedia === item.url ? 3 : 1,
                        borderColor: selectedMedia === item.url ? 'primary.main' : 'divider',
                        position: 'relative',
                      }}
                      onClick={() => setSelectedMedia(item.url)}
                    >
                      <CardMedia
                        component="img"
                        height="140"
                        image={item.url}
                        alt={item.alt || item.filename}
                        sx={{ objectFit: 'cover' }}
                      />
                      {selectedMedia === item.url && (
                        <Box
                          sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                            bgcolor: 'primary.main',
                            borderRadius: '50%',
                            p: 0.5,
                          }}
                        >
                          <Check sx={{ color: 'white', fontSize: 20 }} />
                        </Box>
                      )}
                      <IconButton
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(item.id);
                        }}
                        sx={{
                          position: 'absolute',
                          top: 8,
                          left: 8,
                          bgcolor: 'error.main',
                          color: 'white',
                          '&:hover': { bgcolor: 'error.dark' },
                        }}
                      >
                        <Delete fontSize="small" />
                      </IconButton>
                      <CardContent sx={{ p: 1 }}>
                        <Typography variant="caption" noWrap>
                          {item.title || item.filename}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" display="block">
                          {(item.size / 1024).toFixed(0)} KB
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            )}
          </Box>
        )}

        {tab === 1 && (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <input
              accept="image/*"
              style={{ display: 'none' }}
              id="upload-button"
              type="file"
              onChange={handleUpload}
            />
            <label htmlFor="upload-button">
              <Button
                variant="contained"
                component="span"
                startIcon={isUploading ? <CircularProgress size={20} /> : <CloudUpload />}
                disabled={isUploading}
                size="large"
              >
                {isUploading ? 'Subiendo...' : 'Seleccionar Imagen'}
              </Button>
            </label>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              Tamaño máximo: 5MB
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Formatos: JPG, PNG, GIF, WebP
            </Typography>
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button variant="contained" onClick={handleSelect} disabled={!selectedMedia}>
          Seleccionar
        </Button>
      </DialogActions>
    </Dialog>
  );
}
