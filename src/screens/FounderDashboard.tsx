import React from 'react';
import {View, Text, Pressable, StyleSheet} from 'react-native';

const signals = [
  ['CAR_10_MIN', 'Car in 10 min'],
  ['CAR_NOW', 'Car now'],
  ['NEED_EA', 'Need EA'],
  ['NEED_PA', 'Need PA'],
  ['NEED_COS', 'Need CoS'],
  ['BRING_DOCUMENT', 'Bring document'],
  ['EXTEND_MEETING', 'Extend meeting'],
  ['URGENT', 'Urgent']
];

export function FounderDashboard() {
  return (
    <View style={styles.root}>
      <Text style={styles.title}>Founder Office</Text>
      <Text style={styles.label}>NOW</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>No active meeting</Text>
        <Text style={styles.muted}>Your current activity appears here.</Text>
      </View>
      <Text style={styles.label}>QUICK SIGNALS</Text>
      <View style={styles.grid}>
        {signals.map(([id, text]) => (
          <Pressable key={id} style={styles.button}>
            <Text style={styles.buttonText}>{text}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, padding: 20, backgroundColor: '#F7F8FA'},
  title: {fontSize: 28, fontWeight: '700', marginBottom: 24},
  label: {fontSize: 12, fontWeight: '700', letterSpacing: 1, marginBottom: 10, marginTop: 12},
  card: {backgroundColor: '#FFF', borderRadius: 16, padding: 18, marginBottom: 20},
  cardTitle: {fontSize: 18, fontWeight: '600'},
  muted: {marginTop: 6, color: '#777'},
  grid: {flexDirection: 'row', flexWrap: 'wrap', gap: 10},
  button: {backgroundColor: '#111', padding: 14, borderRadius: 12, width: '47%'},
  buttonText: {color: '#FFF', fontWeight: '600'}
});
