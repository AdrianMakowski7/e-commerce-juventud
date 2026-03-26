'use client';

import { Fab, Tooltip } from '@mui/material';
import { Edit, EditOff } from '@mui/icons-material';
import { useAuthStore } from '@/lib/stores/authStore';

interface EditModeToggleProps {
  isEditMode: boolean;
  onToggle: () => void;
}

export default function EditModeToggle({ isEditMode, onToggle }: EditModeToggleProps) {
  const { user } = useAuthStore();

  // Solo mostrar si el usuario es admin
  if (!user?.isAdmin) {
    return null;
  }

  return (
    <Tooltip title={isEditMode ? 'Salir del modo edición' : 'Entrar en modo edición'}>
      <Fab
        color={isEditMode ? 'secondary' : 'primary'}
        onClick={onToggle}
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
  );
}
