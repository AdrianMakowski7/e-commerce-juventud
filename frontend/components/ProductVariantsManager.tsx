'use client';

import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  IconButton,
  TextField,
  Paper,
  Divider,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import { Add, Delete, Edit, Save, Close } from '@mui/icons-material';
import { ProductVariant } from '@/interfaces';

interface VariantType {
  name: string; // ej: "Talla", "Color"
  options: VariantOption[];
}

interface VariantOption {
  value: string; // ej: "S", "M", "L"
  stock: number;
  sku?: string;
  price?: number;
}

interface ProductVariantsManagerProps {
  variants: ProductVariant[];
  onChange: (variants: ProductVariant[]) => void;
  totalStock: number;
}

export default function ProductVariantsManager({
  variants,
  onChange,
  totalStock,
}: ProductVariantsManagerProps) {
  const [variantTypes, setVariantTypes] = useState<VariantType[]>([]);
  const [showAddType, setShowAddType] = useState(false);
  const [newTypeName, setNewTypeName] = useState('');
  const [editingTypeIndex, setEditingTypeIndex] = useState<number | null>(null);

  // Estados para agregar opciones
  const [addingOptionToType, setAddingOptionToType] = useState<number | null>(null);
  const [newOption, setNewOption] = useState<VariantOption>({
    value: '',
    stock: 0,
    sku: '',
    price: undefined,
  });

  const handleAddVariantType = () => {
    if (!newTypeName.trim()) {
      alert('El nombre de la variante es requerido');
      return;
    }

    const newType: VariantType = {
      name: newTypeName,
      options: [],
    };

    setVariantTypes([...variantTypes, newType]);
    setNewTypeName('');
    setShowAddType(false);
  };

  const handleDeleteVariantType = (index: number) => {
    if (confirm(`¿Eliminar la variante "${variantTypes[index].name}"?`)) {
      const updated = variantTypes.filter((_, i) => i !== index);
      setVariantTypes(updated);
      updateParentVariants(updated);
    }
  };

  const handleAddOption = (typeIndex: number) => {
    if (!newOption.value.trim() || newOption.stock < 0) {
      alert('El valor y stock son requeridos');
      return;
    }

    // Verificar que el stock total no exceda el stock del producto
    const currentTotalStock = getTotalStock();
    const newTotalStock = currentTotalStock + newOption.stock;

    if (newTotalStock > totalStock) {
      alert(`El stock total de variantes (${newTotalStock}) no puede exceder el stock del producto (${totalStock}). Stock disponible: ${totalStock - currentTotalStock}`);
      return;
    }

    const updated = [...variantTypes];
    updated[typeIndex].options.push({ ...newOption });
    setVariantTypes(updated);
    updateParentVariants(updated);

    // Reset form
    setNewOption({ value: '', stock: 0, sku: '', price: undefined });
    setAddingOptionToType(null);
  };

  const handleDeleteOption = (typeIndex: number, optionIndex: number) => {
    const updated = [...variantTypes];
    updated[typeIndex].options = updated[typeIndex].options.filter((_, i) => i !== optionIndex);
    setVariantTypes(updated);
    updateParentVariants(updated);
  };

  const updateParentVariants = (types: VariantType[]) => {
    // Convert VariantType[] to ProductVariant[]
    const productVariants: ProductVariant[] = [];

    types.forEach((type) => {
      type.options.forEach((option) => {
        productVariants.push({
          id: `temp-${Date.now()}-${Math.random()}`,
          productId: '',
          name: `${type.name}: ${option.value}`,
          sku: option.sku || undefined,
          price: option.price || undefined,
          stock: option.stock,
          attributes: {
            [type.name.toLowerCase()]: option.value,
          },
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      });
    });

    onChange(productVariants);
  };

  const getTotalStock = () => {
    return variantTypes.reduce((total, type) => {
      return total + type.options.reduce((sum, opt) => sum + opt.stock, 0);
    }, 0);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Box>
          <Typography variant="h6">
            Variantes del Producto
          </Typography>
          <Typography variant="caption" color="text.secondary" display="block">
            Define tipos de variantes (Talla, Color, etc.) y distribuye el stock total entre las opciones.
          </Typography>
          <Typography variant="caption" color="primary.main" display="block">
            Ejemplo: Si tienes 50 remeras, puedes asignar 10 a S, 20 a M, y 20 a L (Total: 50)
          </Typography>
        </Box>
        {!showAddType && (
          <Button
            variant="outlined"
            size="small"
            startIcon={<Add />}
            onClick={() => setShowAddType(true)}
          >
            Agregar Variante
          </Button>
        )}
      </Box>

      {/* Formulario para agregar tipo de variante */}
      {showAddType && (
        <Paper sx={{ p: 2, mb: 2, bgcolor: 'primary.50' }}>
          <Typography variant="subtitle2" gutterBottom>
            Nueva Tipo de Variante
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mt: 1 }}>
            <TextField
              size="small"
              label="Nombre de la variante"
              placeholder="Ej: Talla, Color, Material"
              value={newTypeName}
              onChange={(e) => setNewTypeName(e.target.value)}
              fullWidth
              autoFocus
            />
            <Button
              variant="contained"
              size="small"
              startIcon={<Add />}
              onClick={handleAddVariantType}
            >
              Crear
            </Button>
            <IconButton size="small" onClick={() => {
              setShowAddType(false);
              setNewTypeName('');
            }}>
              <Close />
            </IconButton>
          </Box>
        </Paper>
      )}

      {/* Lista de tipos de variantes */}
      {variantTypes.length > 0 && (
        <Box sx={{ mb: 2 }}>
          {variantTypes.map((type, typeIndex) => (
            <Paper key={typeIndex} sx={{ p: 2, mb: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="subtitle1" fontWeight={600}>
                  {type.name}
                  <Chip
                    label={`${type.options.length} opciones`}
                    size="small"
                    sx={{ ml: 1 }}
                  />
                </Typography>
                <Box>
                  <Button
                    size="small"
                    startIcon={<Add />}
                    onClick={() => setAddingOptionToType(typeIndex)}
                    disabled={addingOptionToType === typeIndex}
                  >
                    Agregar Opción
                  </Button>
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => handleDeleteVariantType(typeIndex)}
                  >
                    <Delete fontSize="small" />
                  </IconButton>
                </Box>
              </Box>

              {/* Formulario para agregar opción */}
              {addingOptionToType === typeIndex && (
                <Box sx={{ mb: 2, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
                  <Typography variant="caption" display="block" gutterBottom>
                    Nueva opción para {type.name}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, mt: 1, flexWrap: 'wrap' }}>
                    <TextField
                      size="small"
                      label="Valor"
                      placeholder="Ej: S, M, L"
                      value={newOption.value}
                      onChange={(e) => setNewOption({ ...newOption, value: e.target.value })}
                      sx={{ minWidth: 120 }}
                    />
                    <TextField
                      size="small"
                      label="Stock"
                      type="number"
                      value={newOption.stock}
                      onChange={(e) => setNewOption({ ...newOption, stock: parseInt(e.target.value) || 0 })}
                      inputProps={{ min: 0 }}
                      sx={{ width: 100 }}
                    />
                    <TextField
                      size="small"
                      label="SKU (opcional)"
                      value={newOption.sku}
                      onChange={(e) => setNewOption({ ...newOption, sku: e.target.value })}
                      sx={{ minWidth: 150 }}
                    />
                    <TextField
                      size="small"
                      label="Precio (opcional)"
                      type="number"
                      value={newOption.price || ''}
                      onChange={(e) => setNewOption({ ...newOption, price: e.target.value ? parseFloat(e.target.value) : undefined })}
                      inputProps={{ min: 0, step: 0.01 }}
                      sx={{ width: 120 }}
                    />
                    <Button
                      variant="contained"
                      size="small"
                      startIcon={<Save />}
                      onClick={() => handleAddOption(typeIndex)}
                    >
                      Guardar
                    </Button>
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => {
                        setAddingOptionToType(null);
                        setNewOption({ value: '', stock: 0, sku: '', price: undefined });
                      }}
                    >
                      Cancelar
                    </Button>
                  </Box>
                </Box>
              )}

              {/* Tabla de opciones */}
              {type.options.length > 0 ? (
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Valor</TableCell>
                        <TableCell align="right">Stock</TableCell>
                        <TableCell>SKU</TableCell>
                        <TableCell align="right">Precio</TableCell>
                        <TableCell align="right">Acciones</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {type.options.map((option, optionIndex) => (
                        <TableRow key={optionIndex}>
                          <TableCell>
                            <Chip label={option.value} size="small" color="primary" />
                          </TableCell>
                          <TableCell align="right">
                            <Chip
                              label={option.stock}
                              size="small"
                              color={option.stock > 0 ? 'success' : 'error'}
                            />
                          </TableCell>
                          <TableCell>
                            <Typography variant="caption" color="text.secondary">
                              {option.sku || '-'}
                            </Typography>
                          </TableCell>
                          <TableCell align="right">
                            {option.price ? `$${option.price}` : '-'}
                          </TableCell>
                          <TableCell align="right">
                            <IconButton
                              size="small"
                              color="error"
                              onClick={() => handleDeleteOption(typeIndex, optionIndex)}
                            >
                              <Delete fontSize="small" />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              ) : (
                <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 2 }}>
                  No hay opciones. Haz clic en "Agregar Opción" para crear una.
                </Typography>
              )}
            </Paper>
          ))}

          <Divider sx={{ my: 2 }} />
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              Total de variantes: {variants.length}
            </Typography>
            <Box sx={{ textAlign: 'right' }}>
              <Typography variant="body2" fontWeight={600}>
                Stock asignado: {getTotalStock()} / {totalStock} unidades
              </Typography>
              <Typography
                variant="caption"
                color={getTotalStock() > totalStock ? 'error' : 'success.main'}
              >
                {getTotalStock() > totalStock
                  ? '⚠️ Stock de variantes excede el stock total'
                  : `✓ Stock disponible: ${totalStock - getTotalStock()}`}
              </Typography>
            </Box>
          </Box>
        </Box>
      )}

      {variantTypes.length === 0 && !showAddType && (
        <Paper sx={{ p: 3, textAlign: 'center', bgcolor: 'grey.50' }}>
          <Typography variant="body2" color="text.secondary">
            No hay variantes configuradas. Haz clic en "Agregar Variante" para comenzar.
          </Typography>
          <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 1 }}>
            Ejemplo: Si el stock total es 50, crea "Talla" y distribuye: S (10), M (20), L (20)
          </Typography>
          <Typography variant="caption" color="text.secondary" display="block">
            El stock de las variantes debe sumar como máximo el stock total del producto
          </Typography>
        </Paper>
      )}
    </Box>
  );
}
