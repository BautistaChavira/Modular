import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl, ActivityIndicator } from 'react-native';
import { API_URL, USE_MOCK_DATA, MOCK_DATA } from './config';
import { useResponsiveDimensions } from './utils/responsive';
import { Colors, ThemeSpacing, Shadows } from './utils/theme';
import ResponsiveTextInput from './components/ResponsiveTextInput';
import ResponsiveButton from './components/ResponsiveButton';
import Card from './components/Card';

interface Message {
  id: number;
  content: string;
  sender: string;
  timestamp?: string;
  isOwn?: boolean;
}

interface ChatProps {
  user: any;
}

const Chat: React.FC<ChatProps> = ({ user }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [sending, setSending] = useState(false);
  const { styles: resStyles, isTablet } = useResponsiveDimensions();

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchMessages = async () => {
    try {
      if (USE_MOCK_DATA) {
        // Usar datos mock para Snack
        setTimeout(() => {
          const messagesWithOwn = MOCK_DATA.messages.map((msg: Message) => ({
            ...msg,
            isOwn: msg.sender === user?.username,
          }));
          setMessages(messagesWithOwn);
          setLoading(false);
          setRefreshing(false);
        }, 300); // Simular delay de red
      } else {
        // Usar API real
        const response = await fetch(`${API_URL}/messages`);
        const data = await response.json();
        const messagesWithOwn = data.map((msg: Message) => ({
          ...msg,
          isOwn: msg.sender === user?.username,
        }));
        setMessages(messagesWithOwn);
      }
    } catch (error) {
      console.error('Error fetching messages:', error);
      // Fallback a datos mock si hay error
      if (!USE_MOCK_DATA) {
        const messagesWithOwn = MOCK_DATA.messages.map((msg: Message) => ({
          ...msg,
          isOwn: msg.sender === user?.username,
        }));
        setMessages(messagesWithOwn);
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim()) return;
    
    setSending(true);
    try {
      await fetch(`${API_URL}/send-message`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: newMessage, sender: user?.username }),
      });
      setNewMessage('');
      fetchMessages();
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setSending(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchMessages();
  };

  const renderMessage = ({ item }: { item: Message }) => (
    <View 
      style={[
        styles.messageContainer,
        { justifyContent: item.isOwn ? 'flex-end' : 'flex-start' }
      ]}
    >
      <View
        style={{
          backgroundColor: item.isOwn ? Colors.primary : Colors.surface,
          borderRadius: 12,
          maxWidth: isTablet ? '60%' : '80%',
          marginLeft: item.isOwn ? ThemeSpacing.lg : 0,
          marginRight: !item.isOwn ? ThemeSpacing.lg : 0,
          ...Shadows.small,
        }}
      >
        <View style={[styles.messageBubble, { paddingHorizontal: ThemeSpacing.md, paddingVertical: ThemeSpacing.md }]}>
          {!item.isOwn && (
            <Text style={[styles.messageSender, { fontSize: resStyles.smallFontSize }]}>
              {item.sender}
            </Text>
          )}
          <Text 
            style={[
              styles.messageContent,
              {
                fontSize: resStyles.baseFontSize,
                color: item.isOwn ? Colors.textOnPrimary : Colors.textDark,
              }
            ]}
          >
            {item.content}
          </Text>
          {item.timestamp && (
            <Text 
              style={[
                styles.messageTime,
                {
                  fontSize: resStyles.smallFontSize,
                  color: item.isOwn ? Colors.primaryLight : Colors.textLight,
                }
              ]}
            >
              {item.timestamp}
            </Text>
          )}
        </View>
      </View>
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={[styles.emptyText, { fontSize: resStyles.largeFontSize }]}>
        💬 Chat vacío
      </Text>
      <Text style={[styles.emptySubtext, { fontSize: resStyles.baseFontSize }]}>
        Sé el primero en enviar un mensaje
      </Text>
    </View>
  );

  const renderHeader = () => (
    <View style={[styles.header, { paddingVertical: ThemeSpacing.lg }]}>
      <Text style={[styles.title, { fontSize: resStyles.largeFontSize }]}>
        Chat Comunidad 🗨️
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
      {/* Messages */}
      <FlatList
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.messagesContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        inverted
      />

      {/* Input Area */}
      <View style={[styles.inputArea, { paddingHorizontal: ThemeSpacing.md }]}>
        <View style={styles.inputWrapper}>
          <ResponsiveTextInput
            placeholder="Escribe un mensaje..."
            value={newMessage}
            onChangeText={setNewMessage}
            editable={!sending}
          />
        </View>
        <ResponsiveButton
          title={sending ? '...' : '📤'}
          onPress={sendMessage}
          disabled={sending || !newMessage.trim()}
          size="small"
          style={{ marginBottom: 0, marginLeft: ThemeSpacing.md }}
        />
      </View>
    </View>
  );
};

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
  messagesContent: {
    flexGrow: 1,
    paddingVertical: ThemeSpacing.md,
  },
  header: {
    paddingHorizontal: ThemeSpacing.lg,
  },
  title: {
    fontWeight: '700',
    color: Colors.textDark,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: ThemeSpacing.md,
  },
  messageBubble: {
    marginLeft: 0,
    marginBottom: 0,
  },
  messageSender: {
    fontWeight: '600',
    color: Colors.textMedium,
    marginBottom: ThemeSpacing.xs,
  },
  messageContent: {
    lineHeight: 20,
  },
  messageTime: {
    marginTop: ThemeSpacing.xs,
    textAlign: 'right',
  },
  inputArea: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingVertical: ThemeSpacing.md,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  inputWrapper: {
    flex: 1,
    marginBottom: 0,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 100,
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

export default Chat;
