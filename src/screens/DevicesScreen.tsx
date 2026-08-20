import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

export function DevicesScreen() {
  return (
    <View style={styles.root}>
      <Text style={styles.title}>Devices</Text>
      <View style={styles.card}>
        <Text style={styles.device}>iPhone</Text>
        <Text style={styles.meta}>Current device · Active</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.device}>iPad</Text>
        <Text style={styles.meta}>Last seen recently · Active</Text>
      </View>
      <Text style={styles.note}>Production version will support remote session/device revocation.</Text>
    </View>
  );
}
const styles=StyleSheet.create({
  root:{flex:1,padding:20,backgroundColor:'#F7F8FA'},
  title:{fontSize:28,fontWeight:'700',marginBottom:20},
  card:{backgroundColor:'#FFF',padding:18,borderRadius:14,marginBottom:9},
  device:{fontWeight:'700',fontSize:16},
  meta:{color:'#777',marginTop:5},
  note:{color:'#777',fontSize:12,marginTop:10}
});
