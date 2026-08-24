import React from 'react';
import {ScrollView, View, Text, StyleSheet} from 'react-native';

export function FounderHome() {
  return (
    <ScrollView style={styles.root}>
      <Text style={styles.title}>Good morning</Text>
      <Text style={styles.subtitle}>Founder Office</Text>

      <View style={styles.hero}>
        <Text style={styles.label}>WHAT'S NEXT</Text>
        <Text style={styles.heroTitle}>Investor meeting at 09:30</Text>
        <Text style={styles.meta}>Office · 45 min</Text>
      </View>

      <View style={styles.row}>
        <Metric title="Signals" value="1" />
        <Metric title="Tasks" value="3" />
      </View>
      <View style={styles.row}>
        <Metric title="Messages" value="2" />
        <Metric title="Decisions" value="2" />
      </View>

      <Text style={styles.section}>TODAY</Text>
      <View style={styles.card}><Text>09:30 · Investor Meeting</Text></View>
      <View style={styles.card}><Text>12:00 · Working Lunch</Text></View>
      <View style={styles.card}><Text>14:00 · Product Strategy</Text></View>
    </ScrollView>
  );
}

function Metric({title,value}:{title:string,value:string}) {
  return <View style={styles.metric}><Text style={styles.metricValue}>{value}</Text><Text style={styles.meta}>{title}</Text></View>;
}

const styles=StyleSheet.create({
  root:{flex:1,backgroundColor:'#F7F8FA',padding:20},
  title:{fontSize:28,fontWeight:'700'},
  subtitle:{color:'#777',marginTop:4,marginBottom:20},
  hero:{backgroundColor:'#111',padding:20,borderRadius:18,marginBottom:14},
  label:{fontSize:11,fontWeight:'700',letterSpacing:1,color:'#AAA'},
  heroTitle:{fontSize:20,fontWeight:'700',color:'#FFF',marginTop:8},
  meta:{color:'#777',marginTop:5},
  hero: {backgroundColor:'#111',padding:20,borderRadius:18,marginBottom:14},
  row:{flexDirection:'row',gap:10,marginBottom:10},
  metric:{backgroundColor:'#FFF',borderRadius:14,padding:16,flex:1},
  metricValue:{fontSize:24,fontWeight:'700'},
  section:{fontSize:12,fontWeight:'700',letterSpacing:1,marginTop:14,marginBottom:10},
  card:{backgroundColor:'#FFF',padding:16,borderRadius:14,marginBottom:8}
});
