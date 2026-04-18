import { Dimensions, useWindowDimensions } from 'react-native';

export const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export enum DeviceType {
  Phone = 'phone',
  Tablet = 'tablet',
  Large = 'large',
}

/**
 * Determina el tipo de dispositivo basado en el ancho de pantalla
 */
export const getDeviceType = (screenWidth: number = SCREEN_WIDTH): DeviceType => {
  if (screenWidth >= 768) {
    return DeviceType.Tablet;
  }
  if (screenWidth >= 600) {
    return DeviceType.Large;
  }
  return DeviceType.Phone;
};

/**
 * Escala un valor responsivamente según el ancho del dispositivo
 */
export const responsiveValue = (baseValue: number, screenWidth: number = SCREEN_WIDTH): number => {
  const deiceType = getDeviceType(screenWidth);
  
  switch (deiceType) {
    case DeviceType.Tablet:
      return baseValue * 1.3;
    case DeviceType.Large:
      return baseValue * 1.15;
    case DeviceType.Phone:
    default:
      return baseValue;
  }
};

/**
 * Escala de tipografía responsiva
 */
export const responsiveFontSize = (baseSize: number, screenWidth: number = SCREEN_WIDTH): number => {
  const deiceType = getDeviceType(screenWidth);
  
  switch (deiceType) {
    case DeviceType.Tablet:
      return baseSize * 1.4;
    case DeviceType.Large:
      return baseSize * 1.2;
    case DeviceType.Phone:
    default:
      return baseSize;
  }
};

/**
 * Proporciona estilos responsivos comunes
 */
export const responsiveStyles = (screenWidth: number) => {
  const deviceType = getDeviceType(screenWidth);
  
  return {
    smallPadding: responsiveValue(8, screenWidth),
    mediumPadding: responsiveValue(12, screenWidth),
    largePadding: responsiveValue(16, screenWidth),
    extraLargePadding: responsiveValue(20, screenWidth),
    
    smallFontSize: responsiveFontSize(12, screenWidth),
    baseFontSize: responsiveFontSize(14, screenWidth),
    mediumFontSize: responsiveFontSize(16, screenWidth),
    largeFontSize: responsiveFontSize(20, screenWidth),
    extraLargeFontSize: responsiveFontSize(24, screenWidth),
    
    borderRadius: responsiveValue(8, screenWidth),
    smallBorderRadius: responsiveValue(4, screenWidth),
    
    maxWidth: deviceType === DeviceType.Tablet ? 600 : '100%',
  };
};

/**
 * Hook personalizado para obtener dimensiones actuales
 */
export const useResponsiveDimensions = () => {
  const { width, height } = useWindowDimensions();
  const deviceType = getDeviceType(width);
  const styles = responsiveStyles(width);
  
  return {
    width,
    height,
    deviceType,
    styles,
    isPortrait: height > width,
    isTablet: deviceType === DeviceType.Tablet,
    isLarge: deviceType === DeviceType.Large,
    isPhone: deviceType === DeviceType.Phone,
  };
};
