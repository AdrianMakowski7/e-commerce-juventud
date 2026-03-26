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
  Breadcrumbs,
  Link,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  Stack,
} from '@mui/material';
import {
  Delete,
  CloudUpload,
  Check,
  Folder,
  FolderOpen,
  CreateNewFolder,
  Home,
} from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { MediaFile, MediaFolder } from '@/interfaces';
import { mediaActions } from '@/lib/actions/mediaActions';
import { foldersActions } from '@/lib/actions/foldersActions';

interface MediaLibraryWithFoldersProps {
  open: boolean;
  onClose: () => void;
  onSelect: (url: string) => void;
  currentUrl?: string;
}

export default function MediaLibraryWithFolders({
  open,
  onClose,
  onSelect,
  currentUrl,
}: MediaLibraryWithFoldersProps) {
  const [tab, setTab] = useState(0);
  const [media, setMedia] = useState<MediaFile[]>([]);
  const [folders, setFolders] = useState<MediaFolder[]>([]);
  const [currentFolder, setCurrentFolder] = useState<MediaFolder | null>(null);
  const [selectedMedia, setSelectedMedia] = useState<string | null>(null);
  const [selectedFolderId, setSelectedFolderId] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    if (open) {
      loadFolders();
      if (tab === 0) {
        loadMedia();
      }
    }
  }, [open, tab, currentFolder]);

  const loadFolders = async () => {
    try {
      const data = await foldersActions.getAll();
      setFolders(data);
    } catch (error: any) {
      enqueueSnackbar(error.response?.data?.message || 'Error al cargar carpetas', {
        variant: 'error',
      });
    }
  };

  const loadMedia = async () => {
    try {
      setIsLoading(true);
      const folderId = currentFolder?.id || 'null';
      const data = await mediaActions.getAll({ mimeType: 'image', folderId });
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

    if (!file.type.startsWith('image/')) {
      enqueueSnackbar('Solo se permiten archivos de imagen', { variant: 'error' });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      enqueueSnackbar('El archivo no debe superar los 5MB', { variant: 'error' });
      return;
    }

    try {
      setIsUploading(true);
      const uploadedMedia = await mediaActions.upload(file, selectedFolderId || undefined);
      enqueueSnackbar('Imagen subida exitosamente', { variant: 'success' });
      setTab(0);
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

  const handleFolderChange = (folderId: string) => {
    if (folderId === '') {
      setCurrentFolder(null);
    } else {
      const folder = folders.find((f) => f.id === folderId);
      setCurrentFolder(folder || null);
    }
  };

  const filteredMedia = media.filter(
    (m) =>
      m.filename.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.alt?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentFolderSubfolders = folders.filter((f) => f.parentId === currentFolder?.id);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="h6">Biblioteca de Medios</Typography>
          <Breadcrumbs>
            <Link
              component="button"
              underline="hover"
              color="inherit"
              onClick={() => setCurrentFolder(null)}
              sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}
            >
              <Home fontSize="small" />
              Inicio
            </Link>
            {currentFolder && (
              <Typography color="text.primary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <FolderOpen fontSize="small" />
                {currentFolder.name}
              </Typography>
            )}
          </Breadcrumbs>
        </Box>
      </DialogTitle>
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

            {/* Mostrar subcarpetas */}
            {currentFolderSubfolders.length > 0 && (
              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Carpetas
                </Typography>
                <Grid container spacing={2}>
                  {currentFolderSubfolders.map((folder) => (
                    <Grid item xs={6} sm={4} md={3} key={folder.id}>
                      <Card
                        sx={{
                          cursor: 'pointer',
                          '&:hover': {
                            bgcolor: 'action.hover',
                          },
                        }}
                        onClick={() => setCurrentFolder(folder)}
                      >
                        <CardContent sx={{ textAlign: 'center' }}>
                          <Folder sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />
                          <Typography variant="body2" fontWeight={600}>
                            {folder.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {folder._count?.files || 0} archivos
                          </Typography>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            )}

            {isLoading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                <CircularProgress />
              </Box>
            ) : filteredMedia.length === 0 ? (
              <Alert severity="info">
                No hay imágenes en esta carpeta. Sube una nueva imagen en la pestaña "Subir Nueva".
              </Alert>
            ) : (
              <Box>
                <Typography variant="subtitle2" gutterBottom>
                  Imágenes ({filteredMedia.length})
                </Typography>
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
                          {item.folder && (
                            <Chip
                              label={item.folder.name}
                              size="small"
                              icon={<Folder fontSize="small" />}
                              sx={{ mt: 0.5 }}
                            />
                          )}
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            )}
          </Box>
        )}

        {tab === 1 && (
          <Box>
            <FormControl fullWidth sx={{ mb: 3 }}>
              <InputLabel>Carpeta de destino</InputLabel>
              <Select
                value={selectedFolderId}
                onChange={(e) => setSelectedFolderId(e.target.value)}
                label="Carpeta de destino"
              >
                <MenuItem value="">
                  <em>Sin carpeta</em>
                </MenuItem>
                {folders
                  .filter((f) => !f.parentId)
                  .map((folder) => (
                    <MenuItem key={folder.id} value={folder.id}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Folder fontSize="small" />
                        {folder.name}
                      </Box>
                    </MenuItem>
                  ))}
              </Select>
            </FormControl>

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
