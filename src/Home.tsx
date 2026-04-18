import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl, ActivityIndicator } from 'react-native';
import { API_URL, USE_MOCK_DATA, MOCK_DATA } from './config';
import { useResponsiveDimensions } from './utils/responsive';
import { Colors, ThemeSpacing } from './utils/theme';
import Card from './components/Card';

interface Post {
  id: number;
  content: string;
  user: string;
  timestamp?: string;
}

interface HomeProps {
  user: any;
}

const Home: React.FC<HomeProps> = ({ user }) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const { styles: resStyles, isTablet } = useResponsiveDimensions();

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      if (USE_MOCK_DATA) {
        // Usar datos mock para Snack
        setTimeout(() => {
          setPosts(MOCK_DATA.posts);
          setLoading(false);
          setRefreshing(false);
        }, 500); // Simular delay de red
      } else {
        // Usar API real
        const response = await fetch(`${API_URL}/posts`);
        const data = await response.json();
        setPosts(data);
      }
    } catch (error) {
      console.error('Error fetching posts:', error);
      // Fallback a datos mock si hay error
      if (!USE_MOCK_DATA) {
        setPosts(MOCK_DATA.posts);
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchPosts();
  };

  const renderPost = ({ item }: { item: Post }) => (
    <View style={{ paddingHorizontal: ThemeSpacing.md, marginBottom: ThemeSpacing.md }}>
      <Card variant="default" paddingSize="medium">
        <View style={styles.postHeader}>
          <View style={styles.userInfo}>
            <View 
              style={[
                styles.avatar,
                { 
                  width: resStyles.largeFontSize + 8, 
                  height: resStyles.largeFontSize + 8 
                }
              ]}
            >
              <Text style={styles.avatarText}>
                {item.user.charAt(0).toUpperCase()}
              </Text>
            </View>
            <View style={{ flex: 1, marginLeft: ThemeSpacing.md }}>
              <Text 
                style={[
                  styles.userName,
                  { fontSize: resStyles.mediumFontSize }
                ]}
              >
                {item.user}
              </Text>
              {item.timestamp && (
                <Text 
                  style={[
                    styles.timestamp,
                    { fontSize: resStyles.smallFontSize }
                  ]}
                >
                  {item.timestamp}
                </Text>
              )}
            </View>
          </View>
        </View>

        <Text 
          style={[
            styles.content,
            { 
              fontSize: resStyles.baseFontSize,
              marginTop: ThemeSpacing.md
            }
          ]}
          numberOfLines={10}
        >
          {item.content}
        </Text>

        <View style={[styles.actions, { marginTop: ThemeSpacing.md }]}>
          <ActionButton icon="❤️" label="Me gusta" />
          <ActionButton icon="💬" label="Comentar" />
          <ActionButton icon="🔁" label="Compartir" />
        </View>
      </Card>
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={[styles.emptyText, { fontSize: resStyles.mediumFontSize }]}>
        📪 No hay posts aún
      </Text>
      <Text style={[styles.emptySubtext, { fontSize: resStyles.baseFontSize }]}>
        Sé el primero en compartir algo
      </Text>
    </View>
  );

  const renderHeader = () => (
    <View style={[styles.header, { paddingVertical: ThemeSpacing.lg }]}>
      <Text style={[styles.title, { fontSize: resStyles.largeFontSize }]}>
        Feed 🐾
      </Text>
      <Text style={[styles.subtitle, { fontSize: resStyles.baseFontSize }]}>
        Bienvenido, {user?.username || 'Usuario'}
      </Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        numColumns={isTablet && posts.length > 0 ? 2 : 1}
        key={isTablet ? '2' : '1'}
      />
    </View>
  );
};

interface ActionButtonProps {
  icon: string;
  label: string;
}

const ActionButton: React.FC<ActionButtonProps> = ({ icon, label }) => (
  <View style={styles.actionButton}>
    <Text style={styles.actionIcon}>{icon}</Text>
    <Text style={styles.actionLabel} numberOfLines={1}>
      {label}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  listContent: {
    flexGrow: 1,
    paddingBottom: ThemeSpacing.lg,
  },
  header: {
    paddingHorizontal: ThemeSpacing.lg,
    paddingTop: ThemeSpacing.lg,
    paddingBottom: ThemeSpacing.md,
  },
  title: {
    fontWeight: '700',
    color: Colors.textDark,
  },
  subtitle: {
    color: Colors.textMedium,
    marginTop: ThemeSpacing.sm,
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    borderRadius: 25,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: Colors.textOnPrimary,
    fontWeight: '700',
    fontSize: 16,
  },
  userName: {
    fontWeight: '700',
    color: Colors.textDark,
  },
  timestamp: {
    color: Colors.textLight,
    marginTop: ThemeSpacing.xs,
  },
  content: {
    color: Colors.textDark,
    lineHeight: 22,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: ThemeSpacing.md,
    paddingVertical: ThemeSpacing.sm,
  },
  actionIcon: {
    fontSize: 18,
    marginRight: ThemeSpacing.xs,
  },
  actionLabel: {
    color: Colors.textMedium,
    fontSize: 12,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontWeight: '600',
    color: Colors.textDark,
  },
  emptySubtext: {
    color: Colors.textLight,
    marginTop: ThemeSpacing.md,
  },
});

export default Home;