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
  InputAdornment,
} from '@mui/material';
import { Add, Edit, Delete, ContentCopy } from '@mui/icons-material';
import { useAdminStore } from '@/lib/stores/adminStore';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { useSnackbar } from 'notistack';
import { Coupon, CouponType } from '@/interfaces';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

const validationSchema = yup.object({
  code: yup
    .string()
    .required('El código es requerido')
    .min(3, 'Mínimo 3 caracteres')
    .max(20, 'Máximo 20 caracteres')
    .matches(/^[A-Z0-9]+$/, 'Solo letras mayúsculas y números'),
  type: yup.string().required('El tipo es requerido'),
  value: yup
    .number()
    .min(0, 'El valor debe ser mayor a 0')
    .required('El valor es requerido'),
  minPurchase: yup.number().min(0, 'Debe ser mayor o igual a 0'),
  maxDiscount: yup.number().min(0, 'Debe ser mayor o igual a 0'),
  usageLimit: yup.number().min(1, 'Debe ser al menos 1'),
  perUserLimit: yup.number().min(1, 'Debe ser al menos 1'),
});

export default function CouponsManagement() {
  const { coupons, isLoading, fetchCoupons, createCoupon, updateCoupon, deleteCoupon } =
    useAdminStore();
  const [openDialog, setOpenDialog] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null);
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    fetchCoupons();
  }, []);

  const formik = useFormik({
    initialValues: {
      code: '',
      type: CouponType.PERCENTAGE,
      value: 0,
      minPurchase: 0,
      maxDiscount: 0,
      usageLimit: 100,
      perUserLimit: 1,
      startDate: '',
      endDate: '',
      description: '',
      isActive: true,
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        const payload = {
          ...values,
          code: values.code.toUpperCase(),
          startDate: values.startDate || undefined,
          endDate: values.endDate || undefined,
          minPurchase: values.minPurchase || undefined,
          maxDiscount: values.maxDiscount || undefined,
          usageLimit: values.usageLimit || undefined,
          perUserLimit: values.perUserLimit || undefined,
        };

        if (editingCoupon) {
          await updateCoupon(editingCoupon.id, payload);
          enqueueSnackbar('Cupón actualizado exitosamente', { variant: 'success' });
        } else {
          await createCoupon(payload);
          enqueueSnackbar('Cupón creado exitosamente', { variant: 'success' });
        }

        handleCloseDialog();
        fetchCoupons();
      } catch (error: any) {
        enqueueSnackbar(
          error.response?.data?.message || 'Error al guardar el cupón',
          { variant: 'error' }
        );
      }
    },
  });

  const handleOpenDialog = (coupon?: Coupon) => {
    if (coupon) {
      setEditingCoupon(coupon);
      formik.setValues({
        code: coupon.code,
        type: coupon.type,
        value: coupon.value,
        minPurchase: coupon.minPurchase || 0,
        maxDiscount: coupon.maxDiscount || 0,
        usageLimit: coupon.usageLimit || 100,
        perUserLimit: coupon.perUserLimit || 1,
        startDate: coupon.startDate ? format(new Date(coupon.startDate), 'yyyy-MM-dd') : '',
        endDate: coupon.endDate ? format(new Date(coupon.endDate), 'yyyy-MM-dd') : '',
        description: coupon.description || '',
        isActive: coupon.isActive,
      });
    } else {
      setEditingCoupon(null);
      formik.resetForm();
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingCoupon(null);
    formik.resetForm();
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este cupón?')) {
      try {
        await deleteCoupon(id);
        enqueueSnackbar('Cupón eliminado exitosamente', { variant: 'success' });
        fetchCoupons();
      } catch (error: any) {
        enqueueSnackbar(
          error.response?.data?.message || 'Error al eliminar el cupón',
          { variant: 'error' }
        );
      }
    }
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    enqueueSnackbar('Código copiado al portapapeles', { variant: 'info' });
  };

  const getCouponStatusColor = (coupon: Coupon) => {
    if (!coupon.isActive) return 'default';

    const now = new Date();
    const startDate = new Date(coupon.startDate);
    const endDate = coupon.endDate ? new Date(coupon.endDate) : null;

    if (now < startDate) return 'info';
    if (endDate && now > endDate) return 'error';
    if (coupon.usageLimit && coupon.usageCount >= coupon.usageLimit) return 'warning';

    return 'success';
  };

  const getCouponStatusText = (coupon: Coupon) => {
    if (!coupon.isActive) return 'Inactivo';

    const now = new Date();
    const startDate = new Date(coupon.startDate);
    const endDate = coupon.endDate ? new Date(coupon.endDate) : null;

    if (now < startDate) return 'Programado';
    if (endDate && now > endDate) return 'Expirado';
    if (coupon.usageLimit && coupon.usageCount >= coupon.usageLimit) return 'Agotado';

    return 'Activo';
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Gestión de Cupones
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {coupons?.length || 0} cupones en total
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<Add />} onClick={() => handleOpenDialog()}>
          Nuevo Cupón
        </Button>
      </Box>

      <Paper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Código</TableCell>
                <TableCell>Tipo</TableCell>
                <TableCell>Descuento</TableCell>
                <TableCell>Uso</TableCell>
                <TableCell>Validez</TableCell>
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
              ) : coupons.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    <Typography variant="body2" color="text.secondary" sx={{ py: 4 }}>
                      No hay cupones creados
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                coupons.map((coupon) => (
                  <TableRow key={coupon.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="body2" fontWeight={600} fontFamily="monospace">
                          {coupon.code}
                        </Typography>
                        <IconButton
                          size="small"
                          onClick={() => handleCopyCode(coupon.code)}
                        >
                          <ContentCopy fontSize="small" />
                        </IconButton>
                      </Box>
                      {coupon.description && (
                        <Typography variant="caption" color="text.secondary">
                          {coupon.description}
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={coupon.type === CouponType.PERCENTAGE ? 'Porcentaje' : 'Monto Fijo'}
                        size="small"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight={600}>
                        {coupon.type === CouponType.PERCENTAGE
                          ? `${coupon.value}%`
                          : `$${coupon.value}`}
                      </Typography>
                      {coupon.minPurchase && (
                        <Typography variant="caption" color="text.secondary" display="block">
                          Mín: ${coupon.minPurchase}
                        </Typography>
                      )}
                      {coupon.maxDiscount && coupon.type === CouponType.PERCENTAGE && (
                        <Typography variant="caption" color="text.secondary" display="block">
                          Máx desc: ${coupon.maxDiscount}
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {coupon.usageCount} / {coupon.usageLimit || '∞'}
                      </Typography>
                      {coupon.perUserLimit && (
                        <Typography variant="caption" color="text.secondary" display="block">
                          {coupon.perUserLimit} por usuario
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {format(new Date(coupon.startDate), 'dd MMM yyyy', { locale: es })}
                      </Typography>
                      {coupon.endDate && (
                        <Typography variant="caption" color="text.secondary" display="block">
                          hasta {format(new Date(coupon.endDate), 'dd MMM yyyy', { locale: es })}
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={getCouponStatusText(coupon)}
                        color={getCouponStatusColor(coupon)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => handleOpenDialog(coupon)}
                      >
                        <Edit fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleDelete(coupon.id)}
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
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <form onSubmit={formik.handleSubmit}>
          <DialogTitle>{editingCoupon ? 'Editar Cupón' : 'Nuevo Cupón'}</DialogTitle>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="code"
                  label="Código del Cupón"
                  value={formik.values.code}
                  onChange={(e) =>
                    formik.setFieldValue('code', e.target.value.toUpperCase())
                  }
                  error={formik.touched.code && Boolean(formik.errors.code)}
                  helperText={
                    (formik.touched.code && formik.errors.code) ||
                    'Solo letras mayúsculas y números'
                  }
                  inputProps={{ style: { textTransform: 'uppercase' } }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="type"
                  label="Tipo de Descuento"
                  select
                  value={formik.values.type}
                  onChange={formik.handleChange}
                >
                  <MenuItem value={CouponType.PERCENTAGE}>Porcentaje (%)</MenuItem>
                  <MenuItem value={CouponType.FIXED_AMOUNT}>Monto Fijo ($)</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="value"
                  label={formik.values.type === CouponType.PERCENTAGE ? 'Porcentaje' : 'Monto'}
                  type="number"
                  value={formik.values.value}
                  onChange={formik.handleChange}
                  error={formik.touched.value && Boolean(formik.errors.value)}
                  helperText={formik.touched.value && formik.errors.value}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        {formik.values.type === CouponType.PERCENTAGE ? '%' : '$'}
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="minPurchase"
                  label="Compra Mínima"
                  type="number"
                  value={formik.values.minPurchase}
                  onChange={formik.handleChange}
                  InputProps={{
                    startAdornment: <InputAdornment position="start">$</InputAdornment>,
                  }}
                  helperText="Opcional"
                />
              </Grid>
              {formik.values.type === CouponType.PERCENTAGE && (
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    name="maxDiscount"
                    label="Descuento Máximo"
                    type="number"
                    value={formik.values.maxDiscount}
                    onChange={formik.handleChange}
                    InputProps={{
                      startAdornment: <InputAdornment position="start">$</InputAdornment>,
                    }}
                    helperText="Opcional"
                  />
                </Grid>
              )}
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="usageLimit"
                  label="Límite de Uso Total"
                  type="number"
                  value={formik.values.usageLimit}
                  onChange={formik.handleChange}
                  helperText="Dejar en blanco para ilimitado"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="perUserLimit"
                  label="Límite por Usuario"
                  type="number"
                  value={formik.values.perUserLimit}
                  onChange={formik.handleChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="startDate"
                  label="Fecha de Inicio"
                  type="date"
                  value={formik.values.startDate}
                  onChange={formik.handleChange}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="endDate"
                  label="Fecha de Fin"
                  type="date"
                  value={formik.values.endDate}
                  onChange={formik.handleChange}
                  InputLabelProps={{ shrink: true }}
                  helperText="Opcional"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  name="description"
                  label="Descripción"
                  multiline
                  rows={2}
                  value={formik.values.description}
                  onChange={formik.handleChange}
                  placeholder="Ej: Promoción de verano 2024"
                />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      name="isActive"
                      checked={formik.values.isActive}
                      onChange={formik.handleChange}
                    />
                  }
                  label="Cupón Activo"
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Cancelar</Button>
            <Button type="submit" variant="contained" disabled={formik.isSubmitting}>
              {formik.isSubmitting ? (
                <CircularProgress size={24} />
              ) : editingCoupon ? (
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
