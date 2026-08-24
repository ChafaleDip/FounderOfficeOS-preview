import React, {useCallback, useEffect, useState} from 'react';
import {ScrollView, View, Text, StyleSheet, TextInput, Pressable, RefreshControl, ActivityIndicator} from 'react-native';
import {fetchEvents, createEvent, AppUser} from '../services/api';

export function ScheduleScreen({user}: {user: AppUser}) {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [title, setTitle] = useState('');
  const [creating, setCreating] = useState(false);

  const load = useCallback(async () => {
    try {
      setEvents(await fetchEvents());
    } catch (e) {
      console.warn('Failed to load events', e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function addEvent() {
    if (!title.trim()) return;
    setCreating(true);
    const now = new Date();
    const in1h = new Date(now.getTime() + 60 * 60 * 1000);
    try {
      await createEvent({
        title: title.trim(),
        startsAt: now.toISOString(),
        endsAt: in1h.toISOString(),
        ownerId: user.id,
      });
      setTitle('');
      await load();
    } catch (e) {
      console.warn('Failed to create event', e);
    } finally {
      setCreating(false);
    }
  }

  return (
    <ScrollView
      style={styles.root}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(); }} />}
    >
      <Text style={styles.title}>Schedule</Text>

      <View style={styles.addRow}>
        <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="New event title" onSubmitEditing={addEvent} />
        <Pressable style={styles.addBtn} onPress={addEvent} disabled={creating}>
          {creating ? <ActivityIndicator color="#FFF" size="small" /> : <Text style={styles.addBtnText}>Add</Text>}
        </Pressable>
      </View>

      {loading && <ActivityIndicator style={{marginTop: 20}} />}
      {!loading && events.length === 0 && <Text style={styles.empty}>No events yet — add one above.</Text>}

      {events.map(event => (
        <View key={event.id} style={styles.row}>
          <Text style={styles.time}>{new Date(event.startsAt).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})}</Text>
          <View style={styles.card}>
            <Text style={styles.event}>{event.title}</Text>
            <Text style={styles.meta}>{event.locationName || 'No location'} · {event.status}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, backgroundColor: '#F7F8FA', padding: 20},
  title: {fontSize: 28, fontWeight: '700', marginBottom: 20},
  addRow: {flexDirection: 'row', gap: 8, marginBottom: 20},
  input: {flex: 1, backgroundColor: '#FFF', borderRadius: 10, padding: 12},
  addBtn: {backgroundColor: '#111', paddingHorizontal: 18, borderRadius: 10, justifyContent: 'center'},
  addBtnText: {color: '#FFF', fontWeight: '700'},
  row: {flexDirection: 'row', marginBottom: 12},
  time: {width: 60, paddingTop: 16, fontWeight: '600'},
  card: {flex: 1, backgroundColor: '#FFF', padding: 16, borderRadius: 14},
  event: {fontSize: 16, fontWeight: '600'},
  meta: {marginTop: 6, color: '#777'},
  empty: {color: '#999', textAlign: 'center', marginTop: 10, marginBottom: 20},
});
