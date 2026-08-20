import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

export const phase1Tabs = [
  'Home',
  'Schedule',
  'Signals',
  'Tasks',
  'Messages',
  'Travel',
  'More'
];

export function Phase1Tabs() {
  return (
    <View style={styles.bar}>
      {phase1Tabs.map(tab => <Text key={tab} style={styles.tab}>{tab}</Text>)}
    </View>
  );
}

const styles=StyleSheet.create({
  bar:{position:'absolute',left:12,right:12,bottom:12,backgroundColor:'#FFF',borderRadius:18,padding:14,flexDirection:'row',justifyContent:'space-around'},
  tab:{fontSize:11,fontWeight:'600'}
});
