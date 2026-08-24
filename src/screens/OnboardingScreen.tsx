import React, {useState} from 'react';
import {View, Text, TextInput, Pressable, StyleSheet, ActivityIndicator} from 'react-native';
import {signIn} from '../services/identity';
import {AppUser} from '../services/api';

const ROLES = ['FOUNDER', 'COS', 'EA', 'PA'];

export function OnboardingScreen({onSignedIn}: {onSignedIn: (user: AppUser) => void}) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('FOUNDER');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleContinue() {
    if (!fullName.trim() || !email.trim()) {
      setError('Enter your name and email.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const user = await signIn(fullName.trim(), email.trim(), role);
      onSignedIn(user);
    } catch (e: any) {
      setError(e.message ?? 'Something went wrong. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.root}>
      <Text style={styles.title}>Founder Office OS</Text>
      <Text style={styles.subtitle}>
        There's no real login yet (see docs/Production-Auth-Gate.md) — enter your details
        once to create your profile on the live database.
      </Text>

      <Text style={styles.label}>NAME</Text>
      <TextInput style={styles.input} value={fullName} onChangeText={setFullName} placeholder="Your name" />

      <Text style={styles.label}>EMAIL</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder="you@example.com"
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <Text style={styles.label}>ROLE</Text>
      <View style={styles.roleRow}>
        {ROLES.map(r => (
          <Pressable
            key={r}
            style={[styles.roleChip, role === r && styles.roleChipActive]}
            onPress={() => setRole(r)}
          >
            <Text style={[styles.roleChipText, role === r && styles.roleChipTextActive]}>{r}</Text>
          </Pressable>
        ))}
      </View>

      {error && <Text style={styles.error}>{error}</Text>}

      <Pressable style={styles.button} onPress={handleContinue} disabled={loading}>
        {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.buttonText}>Continue</Text>}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, padding: 24, justifyContent: 'center', backgroundColor: '#F7F8FA'},
  title: {fontSize: 28, fontWeight: '700', marginBottom: 10},
  subtitle: {color: '#777', marginBottom: 28, lineHeight: 19},
  label: {fontSize: 11, fontWeight: '700', letterSpacing: 1, color: '#777', marginBottom: 6, marginTop: 14},
  input: {backgroundColor: '#FFF', borderRadius: 10, padding: 14, fontSize: 15},
  roleRow: {flexDirection: 'row', flexWrap: 'wrap', gap: 8},
  roleChip: {backgroundColor: '#FFF', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20},
  roleChipActive: {backgroundColor: '#111'},
  roleChipText: {fontWeight: '600', color: '#111'},
  roleChipTextActive: {color: '#FFF'},
  error: {color: '#B00020', marginTop: 14},
  button: {backgroundColor: '#111', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 28},
  buttonText: {color: '#FFF', fontWeight: '700', fontSize: 16},
});
