import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

export function ProfileScreen() {
  return (
    <View style={styles.root}>
      <View style={styles.avatar}><Text style={styles.initial}>F</Text></View>
      <Text style={styles.name}>Founder</Text>
      <Text style={styles.role}>FOUNDER</Text>
      <View style={styles.card}>
        <Text style={styles.label}>ACCOUNT</Text>
        <Text style={styles.item}>Private executive workspace</Text>
        <Text style={styles.item}>Timezone · Asia/Kolkata</Text>
        <Text style={styles.item}>Notifications · Private</Text>
      </View>
    </View>
  );
}
const styles=StyleSheet.create({
  root:{flex:1,alignItems:'center',padding:24,backgroundColor:'#F7F8FA'},
  avatar:{width:76,height:76,borderRadius:38,backgroundColor:'#111',alignItems:'center',justifyContent:'center'},
  initial:{color:'#FFF',fontSize:30,fontWeight:'700'},
  name:{fontSize:24,fontWeight:'700',marginTop:14},
  role:{fontSize:11,fontWeight:'700',letterSpacing:1,color:'#777',marginTop:4},
  card:{alignSelf:'stretch',backgroundColor:'#FFF',padding:18,borderRadius:16,marginTop:24},
  label:{fontSize:10,fontWeight:'700',letterSpacing:1,color:'#777',marginBottom:10},
  item:{paddingVertical:8}
});
