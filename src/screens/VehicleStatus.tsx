import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

export function VehicleStatus() {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>VEHICLE STATUS</Text>
      <Text style={styles.title}>READY</Text>
      <Text style={styles.meta}>Driver assigned · Vehicle prepared</Text>
    </View>
  );
}

const styles=StyleSheet.create({
  card:{backgroundColor:'#FFF',padding:18,borderRadius:16},
  label:{fontSize:10,fontWeight:'700',letterSpacing:1,color:'#777'},
  title:{fontSize:22,fontWeight:'700',marginTop:7},
  meta:{color:'#777',marginTop:6}
});
