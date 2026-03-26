'use client';

import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  FormControlLabel,
  Switch,
  MenuItem,
  IconButton,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
} from '@mui/material';
import { Add, Edit, Delete, Category as CategoryIcon } from '@mui/icons-material';
import { useProductsStore } from '@/lib/stores/productsStore';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { useSnackbar } from 'notistack';
import api from '@/lib/config/axios';
import { ProductCategory } from '@/interfaces';

const validationSchema = yup.object({
  name: yup.string().required('El nombre es requerido'),
  description: yup.string(),
  parentId: yup.string(),
});

export default function CategoriesManagement() {
  const { categories, isLoading, fetchCategories } = useProductsStore();
  const [openDialog, setOpenDialog] = useState(false);
  const [editingCategory, setEditingCategory] = useState<ProductCategory | null>(null);
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    fetchCategories();
  }, []);

  const formik = useFormik({
    initialValues: {
      name: '',
      description: '',
      parentId: '',
      isActive: true,
      order: 0,
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        const payload = {
          ...values,
          parentId: values.parentId || null,
        };

        if (editingCategory) {
          await api.patch(`/categories/${editingCategory.id}`, payload);
          enqueueSnackbar('Categoría actualizada exitosamente', { variant: 'success' });
        } else {
          await api.post('/categories', payload);
          enqueueSnackbar('Categoría creada exitosamente', { variant: 'success' });
        }

        handleCloseDialog();
        fetchCategories();
      } catch (error: any) {
        enqueueSnackbar(
          error.response?.data?.message || 'Error al guardar la categoría',
          { variant: 'error' }
        );
      }
    },
  });

  const handleOpenDialog = (category?: ProductCategory) => {
    if (category) {
      setEditingCategory(category);
      formik.setValues({
        name: category.name,
        description: category.description || '',
        parentId: category.parentId || '',
        isActive: category.isActive,
        order: category.order,
      });
    } else {
      setEditingCategory(null);
      formik.resetForm();
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingCategory(null);
    formik.resetForm();
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta categoría?')) {
      try {
        await api.delete(`/categories/${id}`);
        enqueueSnackbar('Categoría eliminada exitosamente', { variant: 'success' });
        fetchCategories();
      } catch (error: any) {
        enqueueSnackbar(
          error.response?.data?.message || 'Error al eliminar la categoría',
          { variant: 'error' }
        );
      }
    }
  };

  // Get parent categories (categories without parent)
  const parentCategories = categories.filter((cat) => !cat.parentId);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Gestión de Categorías
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {categories.length} categorías en total
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => handleOpenDialog()}
        >
          Nueva Categoría
        </Button>
      </Box>

      <Paper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Nombre</TableCell>
                <TableCell>Descripción</TableCell>
                <TableCell>Categoría Padre</TableCell>
                <TableCell>Orden</TableCell>
                <TableCell>Productos</TableCell>
                <TableCell>Estado</TableCell>
                <TableCell>Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    <CircularProgress sx={{ my: 3 }} />
                  </TableCell>
                </TableRow>
              ) : categories.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    <Box sx={{ py: 4 }}>
                      <CategoryIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                      <Typography variant="body2" color="text.secondary">
                        No hay categorías creadas
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              ) : (
                categories.map((category) => (
                  <TableRow key={category.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {category.parentId && (
                          <Box
                            sx={{
                              width: 20,
                              height: 2,
                              bgcolor: 'divider',
                              mr: 1,
                            }}
                          />
                        )}
                        <Typography variant="body2" fontWeight={category.parentId ? 400 : 600}>
                          {category.name}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary" noWrap>
                        {category.description || '-'}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      {category.parent ? (
                        <Chip label={category.parent.name} size="small" variant="outlined" />
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          -
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell>{category.order}</TableCell>
                    <TableCell>
                      <Chip
                        label={category.products?.length || 0}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={category.isActive ? 'Activa' : 'Inactiva'}
                        color={category.isActive ? 'success' : 'default'}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => handleOpenDialog(category)}
                      >
                        <Edit fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleDelete(category.id)}
                      >
                        <Delete fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Create/Edit Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <form onSubmit={formik.handleSubmit}>
          <DialogTitle>
            {editingCategory ? 'Editar Categoría' : 'Nueva Categoría'}
          </DialogTitle>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  name="name"
                  label="Nombre de la Categoría"
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  error={formik.touched.name && Boolean(formik.errors.name)}
                  helperText={formik.touched.name && formik.errors.name}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  name="description"
                  label="Descripción"
                  multiline
                  rows={3}
                  value={formik.values.description}
                  onChange={formik.handleChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  name="parentId"
                  label="Categoría Padre (opcional)"
                  select
                  value={formik.values.parentId}
                  onChange={formik.handleChange}
                >
                  <MenuItem value="">Sin categoría padre</MenuItem>
                  {parentCategories
                    .filter((cat) => cat.id !== editingCategory?.id)
                    .map((category) => (
                      <MenuItem key={category.id} value={category.id}>
                        {category.name}
                      </MenuItem>
                    ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="order"
                  label="Orden"
                  type="number"
                  value={formik.values.order}
                  onChange={formik.handleChange}
                  helperText="Orden de visualización"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControlLabel
                  control={
                    <Switch
                      name="isActive"
                      checked={formik.values.isActive}
                      onChange={formik.handleChange}
                    />
                  }
                  label="Categoría Activa"
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Cancelar</Button>
            <Button type="submit" variant="contained" disabled={formik.isSubmitting}>
              {formik.isSubmitting ? (
                <CircularProgress size={24} />
              ) : editingCategory ? (
                'Actualizar'
              ) : (
                'Crear'
              )}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
}
