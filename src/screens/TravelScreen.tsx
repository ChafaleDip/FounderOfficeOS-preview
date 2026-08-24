import React, {useCallback, useEffect, useState} from 'react';
import {View, Text, StyleSheet, Pressable, TextInput, FlatList, RefreshControl, ActivityIndicator} from 'react-native';
import {fetchTrips, createTrip, AppUser} from '../services/api';

export function TravelScreen({user}: {user: AppUser}) {
  const [trips, setTrips] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [destination, setDestination] = useState('');
  const [creating, setCreating] = useState(false);

  const load = useCallback(async () => {
    try {
      setTrips(await fetchTrips());
    } catch (e) {
      console.warn('Failed to load trips', e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function requestTrip() {
    if (!destination.trim()) return;
    setCreating(true);
    try {
      await createTrip({
        requestedBy: user.id,
        pickupName: 'Office',
        destinationName: destination.trim(),
        passengerLabel: user.fullName,
      });
      setDestination('');
      await load();
    } catch (e) {
      console.warn('Failed to request trip', e);
    } finally {
      setCreating(false);
    }
  }

  return (
    <View style={styles.root}>
      <Text style={styles.title}>Travel</Text>

      <View style={styles.hero}>
        <Text style={styles.label}>REQUEST A TRIP</Text>
        <TextInput
          style={styles.input}
          value={destination}
          onChangeText={setDestination}
          placeholder="Destination"
          placeholderTextColor="#999"
          onSubmitEditing={requestTrip}
        />
        <Pressable style={styles.button} onPress={requestTrip} disabled={creating}>
          {creating ? <ActivityIndicator color="#111" /> : <Text style={styles.buttonText}>Request pickup from Office</Text>}
        </Pressable>
      </View>

      {loading ? (
        <ActivityIndicator style={{marginTop: 20}} />
      ) : (
        <FlatList
          data={trips}
          keyExtractor={item => item.id}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(); }} />}
          ListEmptyComponent={<Text style={styles.empty}>No trips yet — request one above.</Text>}
          renderItem={({item}) => (
            <View style={styles.card}>
              <Text style={styles.label}>{item.status}</Text>
              <Text style={styles.heading}>{item.pickupName} → {item.destinationName}</Text>
              <Text style={styles.meta}>Passenger: {item.passengerLabel || 'Unspecified'}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, padding: 20, backgroundColor: '#F7F8FA'},
  title: {fontSize: 28, fontWeight: '700', marginBottom: 20},
  hero: {backgroundColor: '#111', padding: 20, borderRadius: 18, marginBottom: 16},
  label: {fontSize: 10, fontWeight: '700', letterSpacing: 1, color: '#999'},
  input: {backgroundColor: '#FFF', borderRadius: 10, padding: 12, marginTop: 10, color: '#111'},
  button: {backgroundColor: '#FFF', padding: 12, borderRadius: 10, marginTop: 10, alignItems: 'center'},
  buttonText: {color: '#111', fontWeight: '700'},
  card: {backgroundColor: '#FFF', padding: 18, borderRadius: 16, marginBottom: 10},
  heading: {fontSize: 16, fontWeight: '700', marginTop: 6},
  meta: {color: '#666', marginTop: 6},
  empty: {color: '#999', textAlign: 'center', marginTop: 10},
});
