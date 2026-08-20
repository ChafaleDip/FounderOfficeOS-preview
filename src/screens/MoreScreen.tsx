import React from 'react';
import {View, Text, StyleSheet, Pressable} from 'react-native';

const items = ['Profile','Devices','Notifications','Security','Audit Activity','Settings'];

export function MoreScreen() {
  return (
    <View style={styles.root}>
      <Text style={styles.title}>More</Text>
      {items.map(item => (
        <Pressable key={item} style={styles.row}>
          <Text style={styles.text}>{item}</Text>
          <Text>›</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles=StyleSheet.create({
  root:{flex:1,padding:20,backgroundColor:'#F7F8FA'},
  title:{fontSize:28,fontWeight:'700',marginBottom:20},
  row:{backgroundColor:'#FFF',padding:18,borderRadius:13,marginBottom:8,flexDirection:'row',justifyContent:'space-between'},
  text:{fontSize:16,fontWeight:'600'}
});
