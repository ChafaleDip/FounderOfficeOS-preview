import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

export function WhatsNextCard({role='FOUNDER'}:{role?:string}) {
  const labels:any = {
    FOUNDER: 'Review next event and decisions',
    EA: 'Prepare meeting, documents and logistics',
    PA: 'Prepare personal and travel logistics',
    COS: 'Prepare strategic brief and decisions'
  };
  return (
    <View style={styles.card}>
      <Text style={styles.label}>WHAT'S NEXT</Text>
      <Text style={styles.title}>{labels[role] || labels.FOUNDER}</Text>
    </View>
  );
}
const styles=StyleSheet.create({
  card:{backgroundColor:'#FFF',padding:18,borderRadius:16},
  label:{fontSize:11,fontWeight:'700',letterSpacing:1,color:'#666'},
  title:{fontSize:17,fontWeight:'600',marginTop:8}
});
