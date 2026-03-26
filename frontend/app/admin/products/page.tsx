'use client';

import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  TextField,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  FormControlLabel,
  Switch,
  MenuItem,
  IconButton,
  Chip,
  Alert,
  CircularProgress,
} from '@mui/material';
import {
  Add,
  Search,
  Edit,
  Delete,
  Image as ImageIcon,
} from '@mui/icons-material';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
} from '@mui/material';
import { useProductsStore } from '@/lib/stores/productsStore';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { useSnackbar } from 'notistack';
import api from '@/lib/config/axios';
import { Product, ProductVariant } from '@/interfaces';
import ProductVariantsManager from '@/components/ProductVariantsManager';
import MediaLibraryWithFolders from '@/components/MediaLibraryWithFolders';

const validationSchema = yup.object({
  name: yup.string().required('El nombre es requerido'),
  description: yup.string(),
  price: yup.number().min(0, 'El precio debe ser mayor a 0').required('El precio es requerido'),
  compareAtPrice: yup.number().min(0, 'Debe ser mayor a 0'),
  stock: yup.number().min(0, 'El stock debe ser mayor o igual a 0').required('El stock es requerido'),
  lowStockThreshold: yup.number().min(0, 'Debe ser mayor o igual a 0'),
  categoryId: yup.string(),
  sku: yup.string(),
  tags: yup.string(),
});

export default function ProductsManagement() {
  const {
    products,
    categories,
    isLoading,
    fetchProducts,
    fetchCategories,
    deleteProduct,
    clearFilters,
  } = useProductsStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [selectedImageUrls, setSelectedImageUrls] = useState<string[]>([]);
  const [mediaLibraryOpen, setMediaLibraryOpen] = useState(false);
  const [variants, setVariants] = useState<ProductVariant[]>([]);
  const { enqueueSnackbar} = useSnackbar();

  useEffect(() => {
    // Clear any filters from the store page to show all products
    clearFilters();
    fetchCategories();
  }, []);

  useEffect(() => {
    console.log('Products in component:', products);
    console.log('Products length:', products.length);
  }, [products]);

  const formik = useFormik({
    initialValues: {
      name: '',
      description: '',
      price: 0,
      compareAtPrice: 0,
      stock: 0,
      lowStockThreshold: 5,
      categoryId: '',
      sku: '',
      tags: '',
      isFeatured: false,
      isOnSale: false,
      isActive: true,
      trackInventory: true,
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        // Upload new images if there are any
        let newImageUrls: string[] = [];
        if (imageFiles.length > 0) {
          const formData = new FormData();
          imageFiles.forEach((file) => {
            formData.append('files', file);
          });

          const uploadResponse = await api.post('/upload/images', formData);
          newImageUrls = uploadResponse.data.urls.map((url: string) => `http://localhost:3001${url}`);
        }

        // Generate slug from name
        const slug = values.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

        // Convert tags string to array
        const tagsArray = values.tags && typeof values.tags === 'string'
          ? values.tags.split(',').map((tag: string) => tag.trim()).filter(Boolean)
          : [];

        // Prepare variants data - only if there are variants
        const variantsData = variants && variants.length > 0 ? variants.map(v => ({
          name: v.name,
          sku: v.sku && v.sku.trim() !== '' ? v.sku : undefined,
          price: v.price && v.price > 0 ? Number(v.price) : undefined,
          stock: Number(v.stock),
          attributes: v.attributes || {},
          isActive: v.isActive !== undefined ? Boolean(v.isActive) : true,
        })) : [];

        // Prepare product data
        const productData: any = {
          name: values.name,
          description: values.description || undefined,
          slug,
          sku: values.sku && values.sku.trim() !== '' ? values.sku : undefined,
          price: Number(values.price),
          compareAtPrice: values.compareAtPrice && values.compareAtPrice > 0 ? Number(values.compareAtPrice) : undefined,
          stock: Number(values.stock),
          lowStockThreshold: Number(values.lowStockThreshold),
          trackInventory: Boolean(values.trackInventory),
          categoryId: values.categoryId && values.categoryId.trim() !== '' ? values.categoryId : undefined,
          tags: tagsArray,
          isFeatured: Boolean(values.isFeatured),
          isOnSale: Boolean(values.isOnSale),
          isActive: Boolean(values.isActive),
        };

        // Handle images: combine selected from library and newly uploaded
        const allImageUrls = [...selectedImageUrls, ...newImageUrls];
        if (allImageUrls.length > 0) {
          productData.images = allImageUrls.map((url, index) => ({
            url: url,
            alt: values.name,
            order: index,
          }));
          productData.featuredImage = allImageUrls[0];
        } else if (!editingProduct) {
          // For new products without images, set empty arrays
          productData.images = [];
        }
        // For editing: if no new images, don't include images field at all (keeps existing images)

        // Handle variants: only include if there are variants
        if (variantsData.length > 0) {
          productData.variants = variantsData;
        }

        console.log('=== PRODUCT DATA TO SEND ===');
        console.log('Editing product:', editingProduct?.id);
        console.log('Product data:', JSON.stringify(productData, null, 2));
        console.log('Has variants:', variantsData.length > 0);
        console.log('Has images field:', 'images' in productData);
        console.log('===========================');

        if (editingProduct) {
          const response = await api.put(`/products/${editingProduct.id}`, productData);
          console.log('Update response:', response.data);
          enqueueSnackbar('Producto actualizado exitosamente', { variant: 'success' });
        } else {
          const response = await api.post('/products', productData);
          console.log('Create response:', response.data);
          enqueueSnackbar('Producto creado exitosamente', { variant: 'success' });
        }

        handleCloseDialog();
        fetchProducts(1);
      } catch (error: any) {
        console.error('Error saving product:', error);
        console.error('Error response full:', error.response);
        console.error('Error response data:', error.response?.data);
        console.error('Error status:', error.response?.status);

        // Extract detailed error message
        let errorMessage = 'Error al guardar el producto';
        if (error.response?.data) {
          if (typeof error.response.data === 'string') {
            errorMessage = error.response.data;
          } else if (error.response.data.message) {
            if (Array.isArray(error.response.data.message)) {
              errorMessage = error.response.data.message.join(', ');
            } else {
              errorMessage = error.response.data.message;
            }
          } else if (error.response.data.error) {
            errorMessage = error.response.data.error;
          }
        }

        console.error('Final error message:', errorMessage);
        enqueueSnackbar(errorMessage, { variant: 'error' });
      }
    },
  });

  const handleOpenDialog = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      formik.setValues({
        name: product.name,
        description: product.description || '',
        price: product.price,
        compareAtPrice: product.compareAtPrice || 0,
        stock: product.stock,
        lowStockThreshold: product.lowStockThreshold,
        categoryId: product.categoryId || '',
        sku: product.sku || '',
        tags: product.tags.join(', '),
        isFeatured: product.isFeatured,
        isOnSale: product.isOnSale,
        isActive: product.isActive,
        trackInventory: product.trackInventory,
      });
      // Set existing images as previews
      const existingImages = product.images?.map(img => img.url) || [];
      setImagePreviews(existingImages);
      setVariants(product.variants || []);
    } else {
      setEditingProduct(null);
      formik.resetForm();
      setImagePreviews([]);
      setVariants([]);
    }
    setImageFiles([]);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingProduct(null);
    formik.resetForm();
    setImageFiles([]);
    setImagePreviews([]);
    setSelectedImageUrls([]);
    setVariants([]);
  };

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length > 0) {
      setImageFiles(files);

      // Generate previews
      const previewPromises = files.map((file) => {
        return new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        });
      });

      Promise.all(previewPromises).then((previews) => {
        setImagePreviews(previews);
      });
    }
  };

  const handleRemoveImage = (index: number) => {
    const newFiles = imageFiles.filter((_, i) => i !== index);
    const newPreviews = imagePreviews.filter((_, i) => i !== index);
    setImageFiles(newFiles);
    setImagePreviews(newPreviews);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este producto?')) {
      try {
        await deleteProduct(id);
        enqueueSnackbar('Producto eliminado exitosamente', { variant: 'success' });
        fetchProducts(1);
      } catch (error: any) {
        enqueueSnackbar(
          error.response?.data?.message || 'Error al eliminar el producto',
          { variant: 'error' }
        );
      }
    }
  };

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Gestión de Productos
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {products.length} productos en total
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => handleOpenDialog()}
        >
          Nuevo Producto
        </Button>
      </Box>

      <Paper sx={{ p: 2, mb: 3 }}>
        <TextField
          fullWidth
          placeholder="Buscar productos..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
        />
      </Paper>

      <Paper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Imagen</TableCell>
                <TableCell>Nombre</TableCell>
                <TableCell>Categoría</TableCell>
                <TableCell>Precio</TableCell>
                <TableCell>Stock</TableCell>
                <TableCell>Estado</TableCell>
                <TableCell>Destacado</TableCell>
                <TableCell>Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={8} align="center">
                    <CircularProgress sx={{ my: 3 }} />
                  </TableCell>
                </TableRow>
              ) : filteredProducts.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} align="center">
                    <Typography variant="body2" color="text.secondary" sx={{ py: 4 }}>
                      No se encontraron productos
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                filteredProducts
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((product) => (
                    <TableRow key={product.id} hover>
                      <TableCell>
                        <Box
                          component="img"
                          src={product.featuredImage || 'https://via.placeholder.com/60'}
                          alt={product.name}
                          sx={{
                            width: 50,
                            height: 50,
                            objectFit: 'cover',
                            borderRadius: 1,
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" fontWeight={600}>
                          {product.name}
                        </Typography>
                        {product.sku && (
                          <Typography variant="caption" color="text.secondary">
                            SKU: {product.sku}
                          </Typography>
                        )}
                      </TableCell>
                      <TableCell>{product.category?.name || 'Sin categoría'}</TableCell>
                      <TableCell>${product.price.toLocaleString('es-AR')}</TableCell>
                      <TableCell>
                        <Chip
                          label={product.stock}
                          color={
                            product.stock === 0
                              ? 'error'
                              : product.stock < product.lowStockThreshold
                              ? 'warning'
                              : 'success'
                          }
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={product.isActive ? 'Activo' : 'Inactivo'}
                          color={product.isActive ? 'success' : 'default'}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        {product.isFeatured && (
                          <Chip label="Destacado" color="secondary" size="small" />
                        )}
                      </TableCell>
                      <TableCell>
                        <IconButton
                          size="small"
                          color="primary"
                          onClick={() => handleOpenDialog(product)}
                        >
                          <Edit fontSize="small" />
                        </IconButton>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => handleDelete(product.id)}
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
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={filteredProducts.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>

      {/* Create/Edit Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="lg" fullWidth>
        <form onSubmit={formik.handleSubmit}>
          <DialogTitle>
            {editingProduct ? 'Editar Producto' : 'Nuevo Producto'}
          </DialogTitle>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  name="name"
                  label="Nombre del Producto"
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
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="price"
                  label="Precio"
                  type="number"
                  value={formik.values.price}
                  onChange={formik.handleChange}
                  error={formik.touched.price && Boolean(formik.errors.price)}
                  helperText={formik.touched.price && formik.errors.price}
                  InputProps={{
                    startAdornment: <InputAdornment position="start">$</InputAdornment>,
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="compareAtPrice"
                  label="Precio Anterior"
                  type="number"
                  value={formik.values.compareAtPrice}
                  onChange={formik.handleChange}
                  InputProps={{
                    startAdornment: <InputAdornment position="start">$</InputAdornment>,
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="stock"
                  label="Stock Total"
                  type="number"
                  value={formik.values.stock}
                  onChange={formik.handleChange}
                  error={formik.touched.stock && Boolean(formik.errors.stock)}
                  helperText={
                    formik.touched.stock && formik.errors.stock
                      ? formik.errors.stock
                      : 'Stock total disponible del producto (se distribuye en las variantes)'
                  }
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="lowStockThreshold"
                  label="Umbral de Stock Bajo"
                  type="number"
                  value={formik.values.lowStockThreshold}
                  onChange={formik.handleChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="categoryId"
                  label="Categoría"
                  select
                  value={formik.values.categoryId}
                  onChange={formik.handleChange}
                >
                  <MenuItem value="">Sin categoría</MenuItem>
                  {categories.map((category) => (
                    <MenuItem key={category.id} value={category.id}>
                      {category.name}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="sku"
                  label="SKU"
                  value={formik.values.sku}
                  onChange={formik.handleChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  name="tags"
                  label="Etiquetas (separadas por comas)"
                  value={formik.values.tags}
                  onChange={formik.handleChange}
                  placeholder="camiseta, futbol, juvenil"
                />
              </Grid>
              <Grid item xs={12}>
                <Typography variant="subtitle2" gutterBottom>
                  Imágenes del Producto
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Button
                    variant="outlined"
                    startIcon={<ImageIcon />}
                    onClick={() => setMediaLibraryOpen(true)}
                    fullWidth
                  >
                    Seleccionar de Biblioteca
                  </Button>
                  <Button
                    variant="outlined"
                    component="label"
                    startIcon={<ImageIcon />}
                    fullWidth
                  >
                    Subir Nuevas
                    <input
                      type="file"
                      hidden
                      accept="image/*"
                      multiple
                      onChange={handleImageChange}
                    />
                  </Button>
                </Box>
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                  {selectedImageUrls.length + imageFiles.length > 0
                    ? `${selectedImageUrls.length + imageFiles.length} imagen(es) seleccionada(s)`
                    : 'Selecciona imágenes de la biblioteca o sube nuevas (máx 10)'}
                </Typography>
                {(selectedImageUrls.length > 0 || imagePreviews.length > 0) && (
                  <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {selectedImageUrls.map((url, index) => (
                      <Box
                        key={`selected-${index}`}
                        sx={{
                          position: 'relative',
                          width: 100,
                          height: 100,
                          borderRadius: 1,
                          overflow: 'hidden',
                          border: '1px solid',
                          borderColor: 'divider',
                        }}
                      >
                        <img
                          src={url}
                          alt={`Selected ${index + 1}`}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                        <IconButton
                          size="small"
                          sx={{
                            position: 'absolute',
                            top: 2,
                            right: 2,
                            bgcolor: 'background.paper',
                            '&:hover': { bgcolor: 'error.main', color: 'white' },
                          }}
                          onClick={() => {
                            setSelectedImageUrls(selectedImageUrls.filter((_, i) => i !== index));
                          }}
                        >
                          <Delete fontSize="small" />
                        </IconButton>
                        {index === 0 && selectedImageUrls.length > 0 && imagePreviews.length === 0 && (
                          <Chip
                            label="Principal"
                            size="small"
                            color="primary"
                            sx={{ position: 'absolute', bottom: 2, left: 2 }}
                          />
                        )}
                        <Chip
                          label="Biblioteca"
                          size="small"
                          color="info"
                          sx={{ position: 'absolute', bottom: 2, right: 2, fontSize: '0.65rem' }}
                        />
                      </Box>
                    ))}
                    {imagePreviews.map((preview, index) => (
                      <Box
                        key={`new-${index}`}
                        sx={{
                          position: 'relative',
                          width: 100,
                          height: 100,
                          borderRadius: 1,
                          overflow: 'hidden',
                          border: '1px solid',
                          borderColor: 'divider',
                        }}
                      >
                        <img
                          src={preview}
                          alt={`Preview ${index + 1}`}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                        <IconButton
                          size="small"
                          sx={{
                            position: 'absolute',
                            top: 2,
                            right: 2,
                            bgcolor: 'background.paper',
                            '&:hover': { bgcolor: 'error.main', color: 'white' },
                          }}
                          onClick={() => handleRemoveImage(index)}
                        >
                          <Delete fontSize="small" />
                        </IconButton>
                        {index === 0 && selectedImageUrls.length === 0 && (
                          <Chip
                            label="Principal"
                            size="small"
                            color="primary"
                            sx={{ position: 'absolute', bottom: 2, left: 2 }}
                          />
                        )}
                        <Chip
                          label="Nueva"
                          size="small"
                          color="success"
                          sx={{ position: 'absolute', bottom: 2, right: 2, fontSize: '0.65rem' }}
                        />
                      </Box>
                    ))}
                  </Box>
                )}
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControlLabel
                  control={
                    <Switch
                      name="isFeatured"
                      checked={formik.values.isFeatured}
                      onChange={formik.handleChange}
                    />
                  }
                  label="Producto Destacado"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControlLabel
                  control={
                    <Switch
                      name="isOnSale"
                      checked={formik.values.isOnSale}
                      onChange={formik.handleChange}
                    />
                  }
                  label="En Oferta"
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
                  label="Producto Activo"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControlLabel
                  control={
                    <Switch
                      name="trackInventory"
                      checked={formik.values.trackInventory}
                      onChange={formik.handleChange}
                    />
                  }
                  label="Rastrear Inventario"
                />
              </Grid>
              <Grid item xs={12}>
                <ProductVariantsManager
                  variants={variants}
                  onChange={setVariants}
                  totalStock={formik.values.stock}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Cancelar</Button>
            <Button type="submit" variant="contained" disabled={formik.isSubmitting}>
              {formik.isSubmitting ? <CircularProgress size={24} /> : editingProduct ? 'Actualizar' : 'Crear'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <MediaLibraryWithFolders
        open={mediaLibraryOpen}
        onClose={() => setMediaLibraryOpen(false)}
        onSelect={(url) => {
          setSelectedImageUrls([...selectedImageUrls, url]);
          setMediaLibraryOpen(false);
        }}
      />
    </Box>
  );
}
