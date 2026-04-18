/**
 * Paleta de colores y temas para la aplicación
 */

export const Colors = {
  // Colores primarios
  primary: '#646cff',
  primaryDark: '#514385',
  primaryLight: '#8f9aff',
  
  // Colores secundarios
  secondary: '#f797c2',
  secondaryLight: '#ffb3d9',
  
  // Colores neutros
  background: '#ffffff',
  surface: '#f9f9f9',
  surfaceVariant: '#f0f0f0',
  
  // Colores de texto
  textDark: '#1a1a1a',
  textMedium: '#666666',
  textLight: '#999999',
  textOnPrimary: '#ffffff',
  
  // Estados
  success: '#12a555',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6',
  
  // Bordes
  border: '#e0e0e0',
  borderLight: '#f0f0f0',
  
  // Overlay
  overlay: 'rgba(0, 0, 0, 0.5)',
  overlayLight: 'rgba(0, 0, 0, 0.1)',
};

export const ThemeSpacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const BorderRadii = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  full: 9999,
};

export const Shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    elevation: 3,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    elevation: 6,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    elevation: 12,
  },
};
