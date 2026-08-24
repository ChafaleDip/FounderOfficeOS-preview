import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { getStoredUser } from './src/services/identity';
import { AppUser } from './src/services/api';

import { OnboardingScreen } from './src/screens/OnboardingScreen';
import { FounderHome } from './src/screens/FounderHome';
import { ScheduleScreen } from './src/screens/ScheduleScreen';
import { SignalInbox } from './src/screens/SignalInbox';
import { TasksScreen } from './src/screens/TasksScreen';
import { MessagesScreen } from './src/screens/MessagesScreen';
import { TravelScreen } from './src/screens/TravelScreen';
import { MoreScreen } from './src/screens/MoreScreen';

const Tab = createBottomTabNavigator();

function MainTabs({ user }: { user: AppUser }) {
  return (
    <Tab.Navigator screenOptions={{ headerShown: true }}>
      <Tab.Screen name="Home">{() => <FounderHome />}</Tab.Screen>
      <Tab.Screen name="Schedule">{() => <ScheduleScreen user={user} />}</Tab.Screen>
      <Tab.Screen name="Signals">{() => <SignalInbox user={user} />}</Tab.Screen>
      <Tab.Screen name="Tasks">{() => <TasksScreen user={user} />}</Tab.Screen>
      <Tab.Screen name="Messages">{() => <MessagesScreen user={user} />}</Tab.Screen>
      <Tab.Screen name="Travel">{() => <TravelScreen user={user} />}</Tab.Screen>
      <Tab.Screen name="More">{() => <MoreScreen />}</Tab.Screen>
    </Tab.Navigator>
  );
}

export default function App() {
  const [user, setUser] = useState<AppUser | null | undefined>(undefined);

  useEffect(() => {
    getStoredUser().then(setUser);
  }, []);

  if (user === undefined) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        {user ? <MainTabs user={user} /> : <OnboardingScreen onSignedIn={setUser} />}
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
