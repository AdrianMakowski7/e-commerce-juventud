'use client';

import { useState } from 'react';
import {
  Box,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  CircularProgress,
  Tooltip,
} from '@mui/material';
import { Edit, Image } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { PageContent, UpdateContentDto } from '@/interfaces/content';
import { contentActions } from '@/lib/actions/contentActions';
import MediaLibraryWithFolders from './MediaLibraryWithFolders';

interface EditableContentProps {
  content: PageContent;
  field: 'title' | 'subtitle' | 'content' | 'image' | 'buttonText' | 'buttonLink' | 'secondaryButtonText' | 'secondaryButtonLink';
  children: React.ReactNode;
  isEditMode: boolean;
  onUpdate: () => void;
  multiline?: boolean;
  isImage?: boolean;
}

export default function EditableContent({
  content,
  field,
  children,
  isEditMode,
  onUpdate,
  multiline = false,
  isImage = false,
}: EditableContentProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [mediaLibraryOpen, setMediaLibraryOpen] = useState(false);
  const [value, setValue] = useState(content[field] || '');
  const [isLoading, setIsLoading] = useState(false);
  const { enqueueSnackbar } = useSnackbar();

  const handleSave = async () => {
    try {
      setIsLoading(true);
      const updateData: UpdateContentDto = {
        [field]: value,
      };
      await contentActions.update(content.id, updateData);
      enqueueSnackbar('Contenido actualizado exitosamente', { variant: 'success' });
      setDialogOpen(false);
      onUpdate();
    } catch (error: any) {
      enqueueSnackbar(error.response?.data?.message || 'Error al actualizar contenido', {
        variant: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fieldLabels: Record<string, string> = {
    title: 'Título',
    subtitle: 'Subtítulo',
    content: 'Contenido',
    image: 'URL de Imagen',
    buttonText: 'Texto del Botón',
    buttonLink: 'Link del Botón',
    secondaryButtonText: 'Texto del Botón Secundario',
    secondaryButtonLink: 'Link del Botón Secundario',
  };

  if (!isEditMode) {
    return <>{children}</>;
  }

  return (
    <Box
      sx={{
        position: 'relative',
        display: 'block',
        width: isImage ? '100%' : 'auto',
        height: isImage ? '100%' : 'auto',
        '&:hover .edit-button': {
          opacity: 1,
        },
        border: '2px dashed',
        borderColor: 'primary.main',
        borderRadius: 1,
        padding: isImage ? 0 : 1,
      }}
    >
      {children}

      <Tooltip title={`Editar ${fieldLabels[field]}`}>
        <IconButton
          className="edit-button"
          onClick={() => {
            setValue(content[field] || '');
            setDialogOpen(true);
          }}
          sx={{
            position: 'absolute',
            top: isImage ? 8 : -12,
            right: isImage ? 8 : -12,
            bgcolor: 'primary.main',
            color: 'white',
            opacity: 0,
            transition: 'opacity 0.2s',
            '&:hover': {
              bgcolor: 'primary.dark',
            },
            zIndex: 10,
            boxShadow: 2,
          }}
          size="small"
        >
          <Edit fontSize="small" />
        </IconButton>
      </Tooltip>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Editar {fieldLabels[field]}</DialogTitle>
        <DialogContent>
          {isImage ? (
            <Box>
              <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
                <TextField
                  fullWidth
                  label={fieldLabels[field]}
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  placeholder="/images/banner.jpeg"
                />
                <Button
                  variant="outlined"
                  startIcon={<Image />}
                  onClick={() => setMediaLibraryOpen(true)}
                  sx={{ whiteSpace: 'nowrap' }}
                >
                  Biblioteca
                </Button>
              </Box>
              {value && (
                <Box sx={{ mt: 2 }}>
                  <img
                    src={value}
                    alt="Preview"
                    style={{ maxWidth: '100%', maxHeight: '200px', borderRadius: '8px' }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </Box>
              )}
            </Box>
          ) : (
            <TextField
              fullWidth
              label={fieldLabels[field]}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              multiline={multiline}
              rows={multiline ? 4 : 1}
              sx={{ mt: 2 }}
            />
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancelar</Button>
          <Button
            variant="contained"
            onClick={handleSave}
            disabled={isLoading}
          >
            {isLoading ? <CircularProgress size={24} /> : 'Guardar'}
          </Button>
        </DialogActions>
      </Dialog>

      <MediaLibraryWithFolders
        open={mediaLibraryOpen}
        onClose={() => setMediaLibraryOpen(false)}
        onSelect={(url) => {
          setValue(url);
          setMediaLibraryOpen(false);
        }}
        currentUrl={value}
      />
    </Box>
  );
}
