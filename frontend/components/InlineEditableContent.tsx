'use client';

import { useState, useRef, useEffect } from 'react';
import {
  Box,
  TextField,
  CircularProgress,
  IconButton,
  Tooltip,
} from '@mui/material';
import { Check, Close, Edit } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { PageContent, UpdateContentDto } from '@/interfaces/content';
import { contentActions } from '@/lib/actions/contentActions';

interface InlineEditableContentProps {
  content: PageContent;
  field: 'title' | 'subtitle' | 'content' | 'buttonText' | 'buttonLink' | 'secondaryButtonText' | 'secondaryButtonLink';
  children: React.ReactNode;
  isEditMode: boolean;
  onUpdate: () => void;
  multiline?: boolean;
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body1' | 'body2';
}

export default function InlineEditableContent({
  content,
  field,
  children,
  isEditMode,
  onUpdate,
  multiline = false,
  variant = 'body1',
}: InlineEditableContentProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(content[field] || '');
  const [isLoading, setIsLoading] = useState(false);
  const { enqueueSnackbar } = useSnackbar();
  const textFieldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isEditing && textFieldRef.current) {
      const input = textFieldRef.current.querySelector('textarea, input');
      if (input instanceof HTMLElement) {
        input.focus();
        if (input instanceof HTMLTextAreaElement || input instanceof HTMLInputElement) {
          input.setSelectionRange(input.value.length, input.value.length);
        }
      }
    }
  }, [isEditing]);

  const handleSave = async () => {
    try {
      setIsLoading(true);
      const updateData: UpdateContentDto = {
        [field]: value,
      };
      await contentActions.update(content.id, updateData);
      enqueueSnackbar('Contenido actualizado', { variant: 'success' });
      setIsEditing(false);
      onUpdate();
    } catch (error: any) {
      enqueueSnackbar(error.response?.data?.message || 'Error al actualizar', {
        variant: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setValue(content[field] || '');
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!multiline && e.key === 'Enter') {
      e.preventDefault();
      handleSave();
    }
    if (e.key === 'Escape') {
      handleCancel();
    }
    // Para multiline: Ctrl+Enter o Cmd+Enter para guardar
    if (multiline && (e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleSave();
    }
  };

  if (!isEditMode) {
    return <>{children}</>;
  }

  if (isEditing) {
    return (
      <Box
        sx={{
          position: 'relative',
          border: '2px solid',
          borderColor: 'secondary.main',
          borderRadius: 1,
          p: 1,
          bgcolor: 'background.paper',
        }}
      >
        <TextField
          ref={textFieldRef}
          fullWidth
          value={value}
          onChange={(e) => setValue(e.target.value)}
          multiline={multiline}
          rows={multiline ? 20 : 1}
          variant="outlined"
          disabled={isLoading}
          onKeyDown={handleKeyDown}
          sx={{
            '& .MuiOutlinedInput-root': {
              fontSize: variant === 'h3' ? '3rem' : variant === 'body1' ? '1rem' : 'inherit',
              fontWeight: variant.startsWith('h') ? 700 : 400,
            },
          }}
          helperText={multiline ? 'Ctrl+Enter para guardar, Esc para cancelar' : 'Enter para guardar, Esc para cancelar'}
        />
        <Box
          sx={{
            position: 'absolute',
            top: -16,
            right: 8,
            display: 'flex',
            gap: 1,
            bgcolor: 'background.paper',
            borderRadius: 1,
            boxShadow: 2,
          }}
        >
          <Tooltip title="Cancelar (Esc)">
            <IconButton
              size="small"
              onClick={handleCancel}
              disabled={isLoading}
              sx={{ color: 'error.main' }}
            >
              <Close fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title={multiline ? 'Guardar (Ctrl+Enter)' : 'Guardar (Enter)'}>
            <IconButton
              size="small"
              onClick={handleSave}
              disabled={isLoading}
              sx={{ color: 'success.main' }}
            >
              {isLoading ? <CircularProgress size={16} /> : <Check fontSize="small" />}
            </IconButton>
          </Tooltip>
        </Box>
      </Box>
    );
  }

  const [isHovered, setIsHovered] = useState(false);

  return (
    <Box
      onClick={() => {
        setValue(content[field] || '');
        setIsEditing(true);
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      sx={{
        position: 'relative',
        cursor: 'pointer',
        border: '2px dashed',
        borderColor: 'transparent',
        borderRadius: 1,
        p: 1,
        transition: 'all 0.2s',
        '&:hover': {
          borderColor: 'primary.main',
          bgcolor: 'action.hover',
        },
      }}
    >
      {children}
      <Box
        sx={{
          position: 'absolute',
          top: -8,
          right: -8,
          bgcolor: 'primary.main',
          color: 'white',
          borderRadius: '50%',
          width: 28,
          height: 28,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: isHovered ? 1 : 0,
          transition: 'opacity 0.2s',
          boxShadow: 3,
          pointerEvents: 'none',
        }}
      >
        <Edit sx={{ fontSize: 16 }} />
      </Box>
    </Box>
  );
}
