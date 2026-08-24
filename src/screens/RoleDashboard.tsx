import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

type Props = {role: 'EA' | 'PA' | 'COS'};

export function RoleDashboard({role}: Props) {
  const content = {
    EA: ['EXECUTIVE QUEUE', 'Prepare next meeting', 'Review documents', 'Monitor founder schedule'],
    PA: ['PERSONAL QUEUE', 'Confirm next reservation', 'Check travel items', 'Prepare personal logistics'],
    COS: ['STRATEGIC QUEUE', 'Review decisions', 'Prepare executive brief', 'Track strategic follow-ups'],
  }[role];

  return (
    <View style={styles.root}>
      <Text style={styles.title}>{role} Dashboard</Text>
      <Text style={styles.label}>{content[0]}</Text>
      {content.slice(1).map(item => (
        <View key={item} style={styles.card}><Text>{item}</Text></View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, padding: 20, backgroundColor: '#F7F8FA'},
  title: {fontSize: 28, fontWeight: '700', marginBottom: 24},
  label: {fontSize: 12, fontWeight: '700', letterSpacing: 1, marginBottom: 10},
  card: {backgroundColor: '#FFF', padding: 18, borderRadius: 14, marginBottom: 10}
});
