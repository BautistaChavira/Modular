import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { API_URL, USE_MOCK_DATA, MOCK_DATA } from './config';
import ResponsiveTextInput from './components/ResponsiveTextInput';
import ResponsiveButton from './components/ResponsiveButton';
import Card from './components/Card';
import { useResponsiveDimensions } from './utils/responsive';
import { Colors, ThemeSpacing, BorderRadii } from './utils/theme';

interface LoginProps {
  onLogin: (user: any) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<any>({});
  const { styles: resStyles, isTablet, width } = useResponsiveDimensions();

  const validateForm = () => {
    const newErrors: any = {};
    if (!username.trim()) {
      newErrors.username = 'El usuario es requerido';
    }
    if (!password.trim()) {
      newErrors.password = 'La contraseña es requerida';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      if (USE_MOCK_DATA) {
        // Usar datos mock para Snack
        setTimeout(() => {
          // Simular login exitoso con cualquier credenciales
          const mockUser = {
            id: 1,
            username: username,
            email: `${username}@example.com`,
            bio: 'Usuario de PetConnect',
            pets: []
          };
          onLogin(mockUser);
          setLoading(false);
        }, 500); // Simular delay de red
      } else {
        // Usar API real
        const response = await fetch(`${API_URL}/login`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ username, password }),
        });
        const data = await response.json();
        if (data.success) {
          onLogin(data.user);
        } else {
          Alert.alert('Error', data.message || 'Login fallido');
        }
      }
    } catch (error) {
      console.error('Error en login:', error);
      if (!USE_MOCK_DATA) {
        // Fallback a datos mock si hay error
        const mockUser = {
          id: 1,
          username: username,
          email: `${username}@example.com`,
          bio: 'Usuario de PetConnect',
          pets: []
        };
        onLogin(mockUser);
      } else {
        Alert.alert('Error', 'Error de conexión. Intenta de nuevo.');
      }
    } finally {
      setLoading(false);
    }
  };

  const containerMaxWidth = isTablet ? width * 0.6 : '100%';

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.flex}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.container, { maxWidth: containerMaxWidth, alignSelf: 'center' }]}>
          {/* Header */}
          <View style={styles.headerContainer}>
            <Text 
              style={[
                styles.title,
                { fontSize: resStyles.extraLargeFontSize }
              ]}
            >
              🐾 PetConnect
            </Text>
            <Text 
              style={[
                styles.subtitle,
                { fontSize: resStyles.mediumFontSize }
              ]}
            >
              Conecta con otros amantes de mascotas
            </Text>
          </View>

          {/* Login Card */}
          <Card variant="elevated" paddingSize="large">
            <Text 
              style={[
                styles.cardTitle,
                { fontSize: resStyles.largeFontSize, marginBottom: ThemeSpacing.lg }
              ]}
            >
              Iniciar Sesión
            </Text>

            <ResponsiveTextInput
              label="Usuario"
              placeholder="Ingresa tu usuario"
              value={username}
              onChangeText={(text) => {
                setUsername(text);
                if (errors.username) {
                  setErrors({ ...errors, username: '' });
                }
              }}
              error={errors.username}
              editable={!loading}
            />

            <ResponsiveTextInput
              label="Contraseña"
              placeholder="Ingresa tu contraseña"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                if (errors.password) {
                  setErrors({ ...errors, password: '' });
                }
              }}
              error={errors.password}
              secureTextEntry
              editable={!loading}
            />

            <ResponsiveButton
              title={loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
              onPress={handleLogin}
              disabled={loading}
              size="large"
              fullWidth
              style={{ marginTop: ThemeSpacing.md }}
            />

            <View style={[styles.divider, { marginVertical: ThemeSpacing.lg }]} />

            <Text style={[styles.helpText, { fontSize: resStyles.smallFontSize }]}>
              ¿No tienes cuenta? {'\n'}
              Ponte en contacto con nosotros para registrarte
            </Text>
          </Card>

          {/* Features */}
          <View style={styles.featuresContainer}>
            <Text 
              style={[
                styles.featuresTitle,
                { fontSize: resStyles.mediumFontSize }
              ]}
            >
              ¿Qué puedes hacer?
            </Text>
            <FeatureItem icon="🏠" text="Explorar posts de mascotas" fontSize={resStyles.smallFontSize} />
            <FeatureItem icon="🔍" text="Buscar amigos con mascotas" fontSize={resStyles.smallFontSize} />
            <FeatureItem icon="💬" text="Chatear con la comunidad" fontSize={resStyles.smallFontSize} />
            <FeatureItem icon="❤️" text="Compartir fotos de tus mascotas" fontSize={resStyles.smallFontSize} />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

interface FeatureItemProps {
  icon: string;
  text: string;
  fontSize: number;
}

const FeatureItem: React.FC<FeatureItemProps> = ({ icon, text, fontSize }) => (
  <View style={styles.featureItem}>
    <Text style={styles.featureIcon}>{icon}</Text>
    <Text style={[styles.featureText, { fontSize }]}>{text}</Text>
  </View>
);

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: ThemeSpacing.lg,
  },
  container: {
    paddingHorizontal: ThemeSpacing.lg,
    width: '100%',
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: ThemeSpacing.xxl,
  },
  title: {
    fontWeight: '800',
    color: Colors.primary,
    marginBottom: ThemeSpacing.sm,
  },
  subtitle: {
    color: Colors.textMedium,
    textAlign: 'center',
  },
  cardTitle: {
    fontWeight: '700',
    color: Colors.textDark,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
  },
  helpText: {
    color: Colors.textLight,
    textAlign: 'center',
    lineHeight: 22,
  },
  featuresContainer: {
    marginTop: ThemeSpacing.xxl,
  },
  featuresTitle: {
    fontWeight: '600',
    color: Colors.textDark,
    marginBottom: ThemeSpacing.lg,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: ThemeSpacing.md,
    paddingVertical: ThemeSpacing.sm,
  },
  featureIcon: {
    fontSize: 24,
    marginRight: ThemeSpacing.md,
  },
  featureText: {
    color: Colors.textMedium,
    flex: 1,
  },
});

export default Login;