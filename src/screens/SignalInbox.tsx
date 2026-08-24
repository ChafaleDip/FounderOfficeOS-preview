import React, {useCallback, useEffect, useState} from 'react';
import {View, Text, StyleSheet, Pressable, FlatList, RefreshControl, ActivityIndicator} from 'react-native';
import {fetchSignals, createSignal} from '../services/api';
import {AppUser} from '../services/api';

const QUICK_TYPES = ['URGENT', 'CAR_NOW', 'NEED_EA', 'NEED_PA'];

export function SignalInbox({user}: {user: AppUser}) {
  const [signals, setSignals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [sending, setSending] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const data = await fetchSignals();
      setSignals(data);
    } catch (e) {
      console.warn('Failed to load signals', e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function send(type: string) {
    setSending(type);
    try {
      await createSignal(user.id, type);
      await load();
    } catch (e) {
      console.warn('Failed to send signal', e);
    } finally {
      setSending(null);
    }
  }

  return (
    <View style={styles.root}>
      <Text style={styles.title}>Signals</Text>

      <View style={styles.quickRow}>
        {QUICK_TYPES.map(type => (
          <Pressable key={type} style={styles.quickBtn} onPress={() => send(type)} disabled={sending !== null}>
            {sending === type ? (
              <ActivityIndicator color="#FFF" size="small" />
            ) : (
              <Text style={styles.quickBtnText}>{type.replace('_', ' ')}</Text>
            )}
          </Pressable>
        ))}
      </View>

      {loading ? (
        <ActivityIndicator style={{marginTop: 30}} />
      ) : (
        <FlatList
          data={signals}
          keyExtractor={item => item.id}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(); }} />}
          ListEmptyComponent={<Text style={styles.empty}>No signals yet — send one above.</Text>}
          renderItem={({item}) => (
            <View style={styles.card}>
              <Text style={styles.signal}>{item.signalType?.replace('_', ' ')}</Text>
              <Text style={styles.meta}>{item.status} · {new Date(item.createdAt).toLocaleTimeString()}</Text>
              {item.message ? <Text style={styles.message}>{item.message}</Text> : null}
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, padding: 20, backgroundColor: '#F7F8FA'},
  title: {fontSize: 28, fontWeight: '700', marginBottom: 16},
  quickRow: {flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20},
  quickBtn: {backgroundColor: '#111', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 20, minWidth: 90, alignItems: 'center'},
  quickBtnText: {color: '#FFF', fontWeight: '600', fontSize: 12},
  card: {backgroundColor: '#FFF', padding: 18, borderRadius: 14, marginBottom: 10},
  signal: {fontWeight: '700'},
  meta: {marginTop: 6, color: '#777'},
  message: {marginTop: 6, color: '#333'},
  empty: {color: '#999', textAlign: 'center', marginTop: 30},
});
