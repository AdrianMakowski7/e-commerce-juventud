'use client';

import { useState, useRef, useEffect } from 'react';
import {
  Box,
  TextField,
  CircularProgress,
  IconButton,
  Tooltip,
} from '@mui/material';
import { Check, Close } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import { PageContent, UpdateContentDto } from '@/interfaces/content';
import { contentActions } from '@/lib/actions/contentActions';

interface EditableFooterFieldProps {
  content: PageContent;
  jsonPath: string; // e.g., "email", "phone", "address"
  children: React.ReactNode;
  isEditMode: boolean;
  onUpdate: () => void;
  multiline?: boolean;
}

export default function EditableFooterField({
  content,
  jsonPath,
  children,
  isEditMode,
  onUpdate,
  multiline = false,
}: EditableFooterFieldProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { enqueueSnackbar } = useSnackbar();
  const textFieldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Get the initial value from the JSON content
    try {
      const data = JSON.parse(content.content || '{}');
      setValue(data[jsonPath] || '');
    } catch (error) {
      setValue('');
    }
  }, [content, jsonPath]);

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
      // Parse existing content, update the specific field, stringify back
      const data = JSON.parse(content.content || '{}');
      data[jsonPath] = value;

      const updateData: UpdateContentDto = {
        content: JSON.stringify(data),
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
    try {
      const data = JSON.parse(content.content || '{}');
      setValue(data[jsonPath] || '');
    } catch (error) {
      setValue('');
    }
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
          bgcolor: 'rgba(255, 255, 255, 0.95)',
        }}
      >
        <TextField
          ref={textFieldRef}
          fullWidth
          value={value}
          onChange={(e) => setValue(e.target.value)}
          multiline={multiline}
          rows={multiline ? 4 : 1}
          variant="outlined"
          disabled={isLoading}
          onKeyDown={handleKeyDown}
          size="small"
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

  return (
    <Box
      onClick={() => setIsEditing(true)}
      sx={{
        position: 'relative',
        cursor: 'pointer',
        border: '2px dashed',
        borderColor: 'transparent',
        borderRadius: 1,
        p: 0.5,
        transition: 'all 0.2s',
        '&:hover': {
          borderColor: 'secondary.main',
          bgcolor: 'rgba(255, 255, 255, 0.1)',
        },
      }}
    >
      {children}
      <Box
        sx={{
          position: 'absolute',
          top: -8,
          right: -8,
          bgcolor: 'secondary.main',
          color: 'white',
          borderRadius: '50%',
          width: 20,
          height: 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '0.65rem',
          opacity: 0,
          transition: 'opacity 0.2s',
          '.MuiBox-root:hover &': {
            opacity: 1,
          },
        }}
      >
        ✎
      </Box>
    </Box>
  );
}
