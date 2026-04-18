import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Colors, BorderRadii, Shadows, ThemeSpacing } from '../utils/theme';
import { useResponsiveDimensions } from '../utils/responsive';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  variant?: 'default' | 'elevated' | 'outlined';
  paddingSize?: 'small' | 'medium' | 'large';
}

const Card: React.FC<CardProps> = ({
  children,
  style,
  variant = 'default',
  paddingSize = 'medium',
}) => {
  const { styles: resStyles } = useResponsiveDimensions();

  const getPadding = () => {
    switch (paddingSize) {
      case 'small':
        return ThemeSpacing.md;
      case 'large':
        return ThemeSpacing.xl;
      default:
        return ThemeSpacing.lg;
    }
  };

  const getVariantStyle = () => {
    switch (variant) {
      case 'elevated':
        return {
          backgroundColor: Colors.background,
          ...Shadows.medium,
        };
      case 'outlined':
        return {
          backgroundColor: Colors.surface,
          borderWidth: 1,
          borderColor: Colors.border,
        };
      default:
        return {
          backgroundColor: Colors.surface,
          ...Shadows.small,
        };
    }
  };

  return (
    <View
      style={[
        styles.card,
        {
          padding: getPadding(),
          borderRadius: resStyles.borderRadius,
          ...getVariantStyle(),
        },
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: ThemeSpacing.md,
  },
});

export default Card;
