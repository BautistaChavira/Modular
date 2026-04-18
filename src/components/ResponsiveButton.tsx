import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { Colors, BorderRadii, Shadows, ThemeSpacing } from '../utils/theme';
import { useResponsiveDimensions } from '../utils/responsive';

interface ButtonProps {
  onPress: () => void;
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'small' | 'medium' | 'large';
  fullWidth?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const ResponsiveButton: React.FC<ButtonProps> = ({
  onPress,
  title,
  variant = 'primary',
  size = 'medium',
  fullWidth = true,
  disabled = false,
  style,
  textStyle,
}) => {
  const { styles: resStyles } = useResponsiveDimensions();
  
  const getBackgroundColor = () => {
    if (disabled) return Colors.surfaceVariant;
    switch (variant) {
      case 'secondary':
        return Colors.secondary;
      case 'outline':
        return Colors.background;
      case 'danger':
        return Colors.error;
      default:
        return Colors.primary;
    }
  };

  const getTextColor = () => {
    if (variant === 'outline') return Colors.primary;
    return Colors.textOnPrimary;
  };

  const getPadding = () => {
    switch (size) {
      case 'small':
        return ThemeSpacing.md;
      case 'large':
        return ThemeSpacing.lg;
      default:
        return ThemeSpacing.lg;
    }
  };

  const getFontSize = () => {
    switch (size) {
      case 'small':
        return resStyles.baseFontSize;
      case 'large':
        return resStyles.mediumFontSize;
      default:
        return resStyles.mediumFontSize;
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.button,
        {
          backgroundColor: getBackgroundColor(),
          paddingVertical: getPadding(),
          paddingHorizontal: ThemeSpacing.lg,
          width: fullWidth ? '100%' : 'auto',
          borderRadius: BorderRadii.md,
          borderWidth: variant === 'outline' ? 1.5 : 0,
          borderColor: variant === 'outline' ? Colors.primary : 'transparent',
          opacity: disabled ? 0.6 : 1,
        },
        Shadows.small,
        style,
      ]}
      activeOpacity={0.7}
    >
      <Text
        style={[
          {
            color: getTextColor(),
            fontSize: getFontSize(),
            fontWeight: '600',
          },
          textStyle,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ResponsiveButton;
