import React from 'react';
import { View, Text, StyleSheet, ScrollView, Switch } from 'react-native';
import { useResponsiveDimensions } from './utils/responsive';
import { Colors, ThemeSpacing } from './utils/theme';
import ResponsiveButton from './components/ResponsiveButton';
import Card from './components/Card';

interface PerfilProps {
  user: any;
}

const Perfil: React.FC<PerfilProps> = ({ user }) => {
  const { styles: resStyles, isTablet } = useResponsiveDimensions();
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);

  const containerMaxWidth = isTablet ? '70%' : '100%';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Profile Header */}
      <View style={[styles.headerSection, { maxWidth: containerMaxWidth, alignSelf: 'center' }]}>
        <View style={styles.avatarLarge}>
          <Text style={[styles.avatarTextLarge, { fontSize: resStyles.largeFontSize + 10 }]}>
            {user?.username?.charAt(0).toUpperCase() || 'U'}
          </Text>
        </View>
        <Text style={[styles.userName, { fontSize: resStyles.extraLargeFontSize }]}>
          {user?.username || 'Usuario'}
        </Text>
        <Text style={[styles.userStatus, { fontSize: resStyles.mediumFontSize }]}>
          🟢 Activo
        </Text>
      </View>

      {/* Stats */}
      <View style={[styles.statsContainer, { maxWidth: containerMaxWidth, alignSelf: 'center' }]}>
        <StatCard label="Publicaciones" value="24" />
        <StatCard label="Amigos" value="187" />
        <StatCard label="Mascotas" value="3" />
      </View>

      {/* Profile Info */}
      <View style={[styles.section, { maxWidth: containerMaxWidth, alignSelf: 'center' }]}>
        <Text style={[styles.sectionTitle, { fontSize: resStyles.largeFontSize }]}>
          Información
        </Text>
        <Card variant="outlined">
          <InfoItem 
            label="Correo" 
            value={user?.email || 'correo@example.com'}
            fontSize={resStyles.baseFontSize}
          />
          <View style={styles.divider} />
          <InfoItem 
            label="Bio" 
            value={user?.bio || 'Amante de los animales y viajero'}
            fontSize={resStyles.baseFontSize}
          />
          <View style={styles.divider} />
          <InfoItem 
            label="Ubicación" 
            value="Colombia"
            fontSize={resStyles.baseFontSize}
          />
        </Card>
      </View>

      {/* Preferences */}
      <View style={[styles.section, { maxWidth: containerMaxWidth, alignSelf: 'center' }]}>
        <Text style={[styles.sectionTitle, { fontSize: resStyles.largeFontSize }]}>
          Preferencias
        </Text>
        <Card variant="outlined" paddingSize="medium">
          <View style={styles.preferenceItem}>
            <Text style={[styles.preferenceLabel, { fontSize: resStyles.mediumFontSize }]}>
              Notificaciones
            </Text>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: Colors.surfaceVariant, true: Colors.primaryLight }}
              thumbColor={notificationsEnabled ? Colors.primary : Colors.textLight}
            />
          </View>
          <View style={styles.divider} />
          <View style={styles.preferenceItem}>
            <Text style={[styles.preferenceLabel, { fontSize: resStyles.mediumFontSize }]}>
              Perfil Público
            </Text>
            <Switch
              value={true}
              trackColor={{ false: Colors.surfaceVariant, true: Colors.primaryLight }}
              thumbColor={Colors.primary}
            />
          </View>
        </Card>
      </View>

      {/* Actions */}
      <View style={[styles.section, { maxWidth: containerMaxWidth, alignSelf: 'center', marginBottom: ThemeSpacing.xl }]}>
        <ResponsiveButton
          title="Editar Perfil"
          onPress={() => {}}
          size="large"
          fullWidth
        />
        <ResponsiveButton
          title="Cerrar Sesión"
          onPress={() => {}}
          variant="danger"
          size="large"
          fullWidth
          style={{ marginTop: ThemeSpacing.md }}
        />
      </View>
    </ScrollView>
  );
};

interface StatCardProps {
  label: string;
  value: string;
}

const StatCard: React.FC<StatCardProps> = ({ label, value }) => (
  <View style={styles.statCard}>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

interface InfoItemProps {
  label: string;
  value: string;
  fontSize: number;
}

const InfoItem: React.FC<InfoItemProps> = ({ label, value, fontSize }) => (
  <View style={styles.infoItem}>
    <Text style={[styles.infoLabel, { fontSize }]}>
      {label}
    </Text>
    <Text style={[styles.infoValue, { fontSize }]}>
      {value}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    paddingVertical: ThemeSpacing.lg,
  },
  headerSection: {
    alignItems: 'center',
    paddingHorizontal: ThemeSpacing.lg,
    marginBottom: ThemeSpacing.xxl,
  },
  avatarLarge: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: ThemeSpacing.lg,
  },
  avatarTextLarge: {
    color: Colors.textOnPrimary,
    fontWeight: '700',
  },
  userName: {
    fontWeight: '700',
    color: Colors.textDark,
    marginBottom: ThemeSpacing.sm,
  },
  userStatus: {
    color: Colors.success,
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    marginBottom: ThemeSpacing.xxl,
    paddingHorizontal: ThemeSpacing.lg,
    justifyContent: 'space-around',
  },
  statCard: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.primary,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textMedium,
    marginTop: ThemeSpacing.xs,
  },
  section: {
    paddingHorizontal: ThemeSpacing.lg,
    marginBottom: ThemeSpacing.lg,
  },
  sectionTitle: {
    fontWeight: '700',
    color: Colors.textDark,
    marginBottom: ThemeSpacing.md,
  },
  infoItem: {
    paddingVertical: ThemeSpacing.md,
  },
  infoLabel: {
    color: Colors.textMedium,
    fontWeight: '600',
    marginBottom: ThemeSpacing.xs,
  },
  infoValue: {
    color: Colors.textDark,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
  },
  preferenceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: ThemeSpacing.md,
  },
  preferenceLabel: {
    fontWeight: '600',
    color: Colors.textDark,
  },
});

export default Perfil;