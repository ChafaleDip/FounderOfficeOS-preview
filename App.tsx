import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { ProfileScreen } from './src/screens/ProfileScreen';
import { TravelScreen } from './src/screens/TravelScreen';
import { DevicesScreen } from './src/screens/DevicesScreen';
import { MoreScreen } from './src/screens/MoreScreen';
import { phase1Tabs } from './src/navigation/Phase1Tabs';

const NOT_INCLUDED = new Set(['Home', 'Schedule', 'Signals', 'Tasks', 'Messages']);

function PlaceholderScreen({ name }: { name: string }) {
  return (
    <View style={styles.placeholder}>
      <Text style={styles.placeholderTitle}>{name}</Text>
      <Text style={styles.placeholderNote}>
        This screen wasn't included in the zip your manager gave you — only Travel, Profile, Devices
        and More were provided.
      </Text>
    </View>
  );
}

function renderScreen(tab: string) {
  if (tab === 'Travel') return <TravelScreen />;
  if (tab === 'More') return <MoreScreen />;
  if (NOT_INCLUDED.has(tab)) return <PlaceholderScreen name={tab} />;
  return <PlaceholderScreen name={tab} />;
}

const moreItems = ['Profile', 'Devices'];

export default function App() {
  const [activeTab, setActiveTab] = useState('Travel');
  const [moreScreen, setMoreScreen] = useState<string | null>(null);

  const showMoreSub = activeTab === 'More' && moreScreen;

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.content}>
        {showMoreSub === 'Profile' && <ProfileScreen />}
        {showMoreSub === 'Devices' && <DevicesScreen />}
        {!showMoreSub && activeTab === 'More' && (
          <View style={{ flex: 1 }}>
            {renderScreen('More')}
            <View style={styles.moreShortcuts}>
              {moreItems.map(item => (
                <Pressable key={item} onPress={() => setMoreScreen(item)} style={styles.shortcutBtn}>
                  <Text style={styles.shortcutText}>Preview: {item}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}
        {activeTab !== 'More' && renderScreen(activeTab)}
      </View>

      <View style={styles.bar}>
        {phase1Tabs.map(tab => (
          <Pressable
            key={tab}
            onPress={() => {
              setActiveTab(tab);
              setMoreScreen(null);
            }}
            style={styles.tabBtn}
          >
            <Text style={[styles.tab, activeTab === tab && styles.tabActive]}>{tab}</Text>
          </Pressable>
        ))}
      </View>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F7F8FA' },
  content: { flex: 1 },
  placeholder: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  placeholderTitle: { fontSize: 24, fontWeight: '700', marginBottom: 10 },
  placeholderNote: { color: '#777', textAlign: 'center' },
  moreShortcuts: { padding: 20, gap: 8 },
  shortcutBtn: { backgroundColor: '#111', padding: 12, borderRadius: 10, alignItems: 'center' },
  shortcutText: { color: '#FFF', fontWeight: '600' },
  bar: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 12,
    backgroundColor: '#FFF',
    borderRadius: 18,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-around',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  tabBtn: { paddingHorizontal: 4 },
  tab: { fontSize: 11, fontWeight: '600', color: '#999' },
  tabActive: { color: '#111' },
});
