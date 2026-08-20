import React from 'react';
import {View, Text, StyleSheet, Pressable} from 'react-native';

export function TravelScreen() {
  return (
    <View style={styles.root}>
      <Text style={styles.title}>Travel</Text>
      <View style={styles.hero}>
        <Text style={styles.label}>NEXT TRIP</Text>
        <Text style={styles.heading}>Investor Meeting</Text>
        <Text style={styles.light}>09:15 pickup · Office</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.label}>VEHICLE</Text>
        <Text style={styles.heading}>Assigned executive vehicle</Text>
        <Text style={styles.meta}>Driver · READY</Text>
        <Text style={styles.meta}>Trip · PLANNED</Text>
        <Pressable style={styles.button}><Text style={styles.buttonText}>View trip</Text></Pressable>
      </View>
      <View style={styles.card}>
        <Text style={styles.label}>SECURITY</Text>
        <Text style={styles.meta}>Movement details visible only to authorized staff.</Text>
      </View>
    </View>
  );
}

const styles=StyleSheet.create({
  root:{flex:1,padding:20,backgroundColor:'#F7F8FA'},
  title:{fontSize:28,fontWeight:'700',marginBottom:20},
  hero:{backgroundColor:'#111',padding:20,borderRadius:18,marginBottom:12},
  label:{fontSize:10,fontWeight:'700',letterSpacing:1,color:'#777'},
  heading:{fontSize:18,fontWeight:'700',marginTop:7},
  light:{color:'#DDD',marginTop:6},
  card:{backgroundColor:'#FFF',padding:18,borderRadius:16,marginBottom:10},
  meta:{color:'#666',marginTop:6},
  button:{backgroundColor:'#111',padding:12,borderRadius:10,marginTop:12,alignItems:'center'},
  buttonText:{color:'#FFF',fontWeight:'600'}
});
