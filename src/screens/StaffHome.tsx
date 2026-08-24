import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

export function StaffHome({role}:{role:'EA'|'PA'|'COS'}) {
  const title = role === 'EA' ? 'Executive Queue' : role === 'PA' ? 'Personal & Logistics' : 'Strategic Queue';
  return (
    <View style={styles.root}>
      <Text style={styles.title}>{role}</Text>
      <Text style={styles.subtitle}>{title}</Text>
      <View style={styles.card}><Text style={styles.label}>WHAT'S NEXT</Text><Text style={styles.main}>Prepare next priority</Text></View>
      <View style={styles.card}><Text>3 active tasks</Text><Text style={styles.meta}>2 signals · 4 notifications</Text></View>
      <View style={styles.card}><Text>Next event</Text><Text style={styles.meta}>Investor meeting · 09:30</Text></View>
    </View>
  );
}

const styles=StyleSheet.create({
  root:{flex:1,padding:20,backgroundColor:'#F7F8FA'},
  title:{fontSize:28,fontWeight:'700'},
  subtitle:{color:'#777',marginBottom:20,marginTop:4},
  card:{backgroundColor:'#FFF',padding:18,borderRadius:16,marginBottom:10},
  label:{fontSize:11,fontWeight:'700',letterSpacing:1,color:'#777'},
  main:{fontSize:18,fontWeight:'600',marginTop:7},
  meta:{marginTop:6,color:'#777'}
});
