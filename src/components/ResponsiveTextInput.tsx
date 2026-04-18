import React from 'react';
import { TextInput as RNTextInput, View, Text, StyleSheet, TextInputProps } from 'react-native';
import { Colors, BorderRadii, Shadows, ThemeSpacing } from '../utils/theme';
import { useResponsiveDimensions } from '../utils/responsive';

interface ResponsiveTextInputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  error?: string;
  helpText?: string;
}

const ResponsiveTextInput: React.FC<ResponsiveTextInputProps> = ({
  label,
  error,
  helpText,
  placeholder,
  ...props
}) => {
  const { styles: resStyles } = useResponsiveDimensions();

  return (
    <View style={styles.container}>
      {label && (
        <Text
          style={[
            styles.label,
            { fontSize: resStyles.baseFontSize, marginBottom: ThemeSpacing.sm },
          ]}
        >
          {label}
        </Text>
      )}
      <RNTextInput
        style={[
          styles.input,
          {
            fontSize: resStyles.mediumFontSize,
            paddingHorizontal: ThemeSpacing.md,
            paddingVertical: ThemeSpacing.md,
            borderRadius: BorderRadii.md,
            borderColor: error ? Colors.error : Colors.border,
          },
          Shadows.small,
        ]}
        placeholderTextColor={Colors.textLight}
        {...props}
        placeholder={placeholder}
      />
      {error && (
        <Text
          style={[
            styles.error,
            { fontSize: resStyles.smallFontSize },
          ]}
        >
          {error}
        </Text>
      )}
      {helpText && !error && (
        <Text
          style={[
            styles.helpText,
            { fontSize: resStyles.smallFontSize },
          ]}
        >
          {helpText}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: ThemeSpacing.lg,
    width: '100%',
  },
  label: {
    fontWeight: '600',
    color: Colors.textDark,
    marginBottom: ThemeSpacing.sm,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
    color: Colors.textDark,
  },
  error: {
    color: Colors.error,
    marginTop: ThemeSpacing.sm,
    fontWeight: '500',
  },
  helpText: {
    color: Colors.textLight,
    marginTop: ThemeSpacing.sm,
  },
});

export default ResponsiveTextInput;
