import * as Yup from 'yup';

// Auth Schemas
export const loginSchema = Yup.object().shape({
  email: Yup.string()
    .email('Email invalido')
    .required('El email es requerido'),
  password: Yup.string()
    .min(6, 'La contrasena debe tener al menos 6 caracteres')
    .required('La contrasena es requerida'),
});

export const registerSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .required('El nombre es requerido'),
  email: Yup.string()
    .email('Email invalido')
    .required('El email es requerido'),
  password: Yup.string()
    .min(6, 'La contrasena debe tener al menos 6 caracteres')
    .required('La contrasena es requerida'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Las contrasenas deben coincidir')
    .required('Confirma tu contrasena'),
});

// Checkout Schema
export const checkoutSchema = Yup.object().shape({
  customerName: Yup.string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .required('El nombre es requerido'),
  customerEmail: Yup.string()
    .email('Email invalido')
    .required('El email es requerido'),
  customerPhone: Yup.string()
    .matches(/^[0-9\s\-\+\(\)]+$/, 'Telefono invalido')
    .required('El telefono es requerido'),
  street: Yup.string()
    .min(5, 'La direccion debe tener al menos 5 caracteres')
    .required('La direccion es requerida'),
  city: Yup.string()
    .min(2, 'La ciudad debe tener al menos 2 caracteres')
    .required('La ciudad es requerida'),
  state: Yup.string()
    .min(2, 'La provincia debe tener al menos 2 caracteres')
    .required('La provincia es requerida'),
  zipCode: Yup.string()
    .matches(/^[0-9]{4,10}$/, 'Codigo postal invalido')
    .required('El codigo postal es requerido'),
  country: Yup.string()
    .min(2, 'El pais debe tener al menos 2 caracteres')
    .required('El pais es requerido'),
});

// Profile Schema
export const profileSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .required('El nombre es requerido'),
  email: Yup.string()
    .email('Email invalido')
    .required('El email es requerido'),
});

// Password Change Schema
export const passwordChangeSchema = Yup.object().shape({
  currentPassword: Yup.string()
    .required('La contrasena actual es requerida'),
  newPassword: Yup.string()
    .min(6, 'La nueva contrasena debe tener al menos 6 caracteres')
    .required('La nueva contrasena es requerida'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('newPassword')], 'Las contrasenas deben coincidir')
    .required('Confirma la nueva contrasena'),
});

// Contact Schema
export const contactSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .required('El nombre es requerido'),
  email: Yup.string()
    .email('Email invalido')
    .required('El email es requerido'),
  subject: Yup.string()
    .min(5, 'El asunto debe tener al menos 5 caracteres')
    .required('El asunto es requerido'),
  message: Yup.string()
    .min(10, 'El mensaje debe tener al menos 10 caracteres')
    .required('El mensaje es requerido'),
});

// Newsletter Schema
export const newsletterSchema = Yup.object().shape({
  email: Yup.string()
    .email('Email invalido')
    .required('El email es requerido'),
});

// Review Schema
export const reviewSchema = Yup.object().shape({
  rating: Yup.number()
    .min(1, 'Debes seleccionar una calificacion')
    .max(5, 'La calificacion maxima es 5')
    .required('La calificacion es requerida'),
  title: Yup.string()
    .min(5, 'El titulo debe tener al menos 5 caracteres')
    .required('El titulo es requerido'),
  comment: Yup.string()
    .min(10, 'El comentario debe tener al menos 10 caracteres')
    .required('El comentario es requerido'),
});
