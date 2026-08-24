import React, {useCallback, useEffect, useState} from 'react';
import {View, Text, StyleSheet, TextInput, Pressable, FlatList, ActivityIndicator, KeyboardAvoidingView, Platform} from 'react-native';
import {fetchConversations, createConversation, fetchMessages, sendMessage, AppUser} from '../services/api';

export function MessagesScreen({user}: {user: AppUser}) {
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  const ensureConversation = useCallback(async () => {
    const conversations = await fetchConversations();
    if (conversations.length > 0) return conversations[0].id;
    const created = await createConversation('General');
    return created.id;
  }, []);

  const load = useCallback(async () => {
    try {
      const id = await ensureConversation();
      setConversationId(id);
      setMessages(await fetchMessages(id));
    } catch (e) {
      console.warn('Failed to load messages', e);
    } finally {
      setLoading(false);
    }
  }, [ensureConversation]);

  useEffect(() => { load(); }, [load]);

  async function send() {
    if (!body.trim() || !conversationId) return;
    setSending(true);
    try {
      await sendMessage(conversationId, user.id, body.trim());
      setBody('');
      setMessages(await fetchMessages(conversationId));
    } catch (e) {
      console.warn('Failed to send message', e);
    } finally {
      setSending(false);
    }
  }

  if (loading) {
    return (
      <View style={styles.root}>
        <ActivityIndicator style={{marginTop: 30}} />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Text style={styles.title}>Messages</Text>
      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        style={{flex: 1}}
        ListEmptyComponent={<Text style={styles.empty}>No messages yet — say something below.</Text>}
        renderItem={({item}) => (
          <View style={[styles.card, item.senderId === user.id && styles.cardMine]}>
            <Text style={[styles.preview, item.senderId === user.id && styles.previewMine]}>{item.body}</Text>
            <Text style={[styles.time, item.senderId === user.id && styles.timeMine]}>{new Date(item.createdAt).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})}</Text>
          </View>
        )}
      />
      <View style={styles.inputRow}>
        <TextInput style={styles.input} value={body} onChangeText={setBody} placeholder="Message the General conversation" onSubmitEditing={send} />
        <Pressable style={styles.sendBtn} onPress={send} disabled={sending}>
          {sending ? <ActivityIndicator color="#FFF" size="small" /> : <Text style={styles.sendBtnText}>Send</Text>}
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, padding: 20, backgroundColor: '#F7F8FA'},
  title: {fontSize: 28, fontWeight: '700', marginBottom: 20},
  card: {backgroundColor: '#FFF', padding: 14, borderRadius: 14, marginBottom: 8, alignSelf: 'flex-start', maxWidth: '85%'},
  cardMine: {backgroundColor: '#111', alignSelf: 'flex-end'},
  preview: {color: '#111', fontSize: 15},
  previewMine: {color: '#FFF'},
  time: {marginTop: 5, color: '#999', fontSize: 11},
  timeMine: {color: '#CCC'},
  inputRow: {flexDirection: 'row', gap: 8, paddingTop: 10},
  input: {flex: 1, backgroundColor: '#FFF', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10},
  sendBtn: {backgroundColor: '#111', paddingHorizontal: 18, borderRadius: 20, justifyContent: 'center'},
  sendBtnText: {color: '#FFF', fontWeight: '700'},
  empty: {color: '#999', textAlign: 'center', marginTop: 30},
});
