import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { API_URL, USE_MOCK_DATA, MOCK_DATA } from './config';
import { useResponsiveDimensions } from './utils/responsive';
import { Colors, ThemeSpacing } from './utils/theme';
import ResponsiveTextInput from './components/ResponsiveTextInput';
import ResponsiveButton from './components/ResponsiveButton';
import Card from './components/Card';

interface User {
  id: number;
  username: string;
  bio?: string;
  status?: 'online' | 'offline';
}

interface BuscarProps {
  user: any;
}

const Buscar: React.FC<BuscarProps> = ({ user }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const { styles: resStyles, isTablet } = useResponsiveDimensions();

  const searchUsers = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setSearched(true);
    try {
      if (USE_MOCK_DATA) {
        // Usar datos mock para Snack
        setTimeout(() => {
          const filteredUsers = MOCK_DATA.users.filter(user =>
            user.username.toLowerCase().includes(query.toLowerCase()) ||
            user.bio?.toLowerCase().includes(query.toLowerCase())
          ) as User[];
          setResults(filteredUsers);
          setLoading(false);
        }, 300); // Simular delay de búsqueda
      } else {
        // Usar API real
        const response = await fetch(`${API_URL}/search-users?q=${query}`);
        const data = await response.json();
        setResults(data);
      }
    } catch (error) {
      console.error('Error searching users:', error);
      // Fallback a datos mock si hay error
      if (!USE_MOCK_DATA) {
        const filteredUsers = MOCK_DATA.users.filter(user =>
          user.username.toLowerCase().includes(query.toLowerCase()) ||
          user.bio?.toLowerCase().includes(query.toLowerCase())
        ) as User[];
        setResults(filteredUsers);
      }
    } finally {
      setLoading(false);
    }
  };

  const renderUserCard = ({ item }: { item: User }) => (
    <View style={{ 
      paddingHorizontal: ThemeSpacing.md, 
      marginBottom: ThemeSpacing.md,
      flex: isTablet ? 0.5 : 1,
    }}>
      <Card variant="elevated" paddingSize="medium">
        <View style={styles.userContent}>
          <View style={styles.userAvatar}>
            <Text style={styles.avatarText}>
              {item.username.charAt(0).toUpperCase()}
            </Text>
          </View>

          <View style={{ flex: 1, marginLeft: ThemeSpacing.md }}>
            <View style={styles.userHeader}>
              <Text style={[styles.userName, { fontSize: resStyles.mediumFontSize }]}>
                {item.username}
              </Text>
              <View style={[
                styles.statusBadge,
                { backgroundColor: item.status === 'online' ? Colors.success : Colors.textLight }
              ]}>
                <Text style={[styles.statusText, { fontSize: resStyles.smallFontSize }]}>
                  {item.status === 'online' ? 'Activo' : 'Inactivo'}
                </Text>
              </View>
            </View>

            {item.bio && (
              <Text 
                style={[
                  styles.bio,
                  { fontSize: resStyles.baseFontSize }
                ]}
                numberOfLines={2}
              >
                {item.bio}
              </Text>
            )}
          </View>
        </View>

        <View style={[styles.cardActions, { marginTop: ThemeSpacing.md }]}>
          <ResponsiveButton
            title="Ver Perfil"
            onPress={() => {}}
            variant="outline"
            size="small"
            style={{ flex: 1, marginRight: ThemeSpacing.sm }}
          />
          <ResponsiveButton
            title="Agregar"
            onPress={() => {}}
            size="small"
            style={{ flex: 1 }}
          />
        </View>
      </Card>
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      {searched ? (
        <>
          <Text style={[styles.emptyText, { fontSize: resStyles.mediumFontSize }]}>
            🔍 Sin resultados
          </Text>
          <Text style={[styles.emptySubtext, { fontSize: resStyles.baseFontSize }]}>
            Intenta con otro usuario o término
          </Text>
        </>
      ) : (
        <>
          <Text style={[styles.emptyText, { fontSize: resStyles.mediumFontSize }]}>
            👥 Busca usuarios
          </Text>
          <Text style={[styles.emptySubtext, { fontSize: resStyles.baseFontSize }]}>
            Encuentra amigos con mascotas como la tuya
          </Text>
        </>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchHeader}>
        <Text style={[styles.title, { fontSize: resStyles.largeFontSize }]}>
          Buscar Amigos
        </Text>

        <View style={[styles.searchBox, { marginTop: ThemeSpacing.lg }]}>
          <ResponsiveTextInput
            placeholder="Busca por usuario..."
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={searchUsers}
          />
          <ResponsiveButton
            title="Buscar"
            onPress={searchUsers}
            disabled={loading || !query.trim()}
            style={{ marginBottom: 0 }}
          />
        </View>
      </View>

      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={[styles.loadingText, { fontSize: resStyles.baseFontSize }]}>
            Buscando usuarios...
          </Text>
        </View>
      ) : (
        <FlatList
          data={results}
          renderItem={renderUserCard}
          keyExtractor={(item) => item.id.toString()}
          ListEmptyComponent={renderEmpty}
          numColumns={isTablet ? 2 : 1}
          key={isTablet ? '2' : '1'}
          contentContainerStyle={[
            styles.listContent,
            { paddingHorizontal: isTablet ? 0 : ThemeSpacing.md }
          ]}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  searchHeader: {
    backgroundColor: Colors.primary,
    paddingHorizontal: ThemeSpacing.lg,
    paddingVertical: ThemeSpacing.lg,
    paddingBottom: ThemeSpacing.xxl,
  },
  title: {
    fontWeight: '700',
    color: Colors.textOnPrimary,
  },
  searchBox: {
    marginTop: ThemeSpacing.lg,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: Colors.textMedium,
    marginTop: ThemeSpacing.md,
  },
  listContent: {
    flexGrow: 1,
    paddingVertical: ThemeSpacing.lg,
  },
  userContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: Colors.textOnPrimary,
    fontWeight: '700',
    fontSize: 18,
  },
  userHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  userName: {
    fontWeight: '700',
    color: Colors.textDark,
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: ThemeSpacing.sm,
    paddingVertical: ThemeSpacing.xs,
    borderRadius: 12,
    marginLeft: ThemeSpacing.sm,
  },
  statusText: {
    color: Colors.textOnPrimary,
    fontWeight: '600',
  },
  bio: {
    color: Colors.textMedium,
    marginTop: ThemeSpacing.sm,
    lineHeight: 19,
  },
  cardActions: {
    flexDirection: 'row',
    gap: ThemeSpacing.md,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: ThemeSpacing.lg,
  },
  emptyText: {
    fontWeight: '600',
    color: Colors.textDark,
  },
  emptySubtext: {
    color: Colors.textLight,
    marginTop: ThemeSpacing.sm,
    textAlign: 'center',
  },
});

export default Buscar;