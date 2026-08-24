import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

export function SignalLiveStatus({status='ACKNOWLEDGED'}:{status?:string}) {
  const steps=['SENT','DELIVERED','ACKNOWLEDGED','IN_PROGRESS','COMPLETED'];
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Signal status</Text>
      <View style={styles.steps}>
        {steps.map((step,i)=>(
          <View key={step} style={styles.step}>
            <View style={[styles.dot, steps.indexOf(status)>=i && styles.active]} />
            <Text style={styles.label}>{step}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
const styles=StyleSheet.create({
  card:{backgroundColor:'#FFF',padding:18,borderRadius:16},
  title:{fontSize:17,fontWeight:'700',marginBottom:14},
  steps:{gap:10},
  step:{flexDirection:'row',alignItems:'center',gap:8},
  dot:{width:10,height:10,borderRadius:5,backgroundColor:'#CCC'},
  active:{backgroundColor:'#111'},
  label:{fontSize:12,fontWeight:'600'}
});
