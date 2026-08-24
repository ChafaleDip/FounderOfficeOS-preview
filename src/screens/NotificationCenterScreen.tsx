import React from 'react';
import {View, Text, StyleSheet, Pressable} from 'react-native';

const notifications = [
  {id:'1', title:'Car in 10 minutes', body:'Assigned driver acknowledged.', type:'SIGNAL', unread:true},
  {id:'2', title:'Investor meeting', body:'EA has prepared the documents.', type:'SCHEDULE', unread:true},
  {id:'3', title:'New message from CoS', body:'Two decisions need your attention.', type:'MESSAGE', unread:false}
];

export function NotificationCenterScreen() {
  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.title}>Notifications</Text>
        <Pressable><Text style={styles.action}>Mark all read</Text></Pressable>
      </View>
      {notifications.map(n => (
        <View key={n.id} style={[styles.card, n.unread && styles.unread]}>
          <Text style={styles.type}>{n.type}</Text>
          <Text style={styles.heading}>{n.title}</Text>
          <Text style={styles.body}>{n.body}</Text>
        </View>
      ))}
    </View>
  );
}

const styles=StyleSheet.create({
  root:{flex:1,padding:20,backgroundColor:'#F7F8FA'},
  header:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:20},
  title:{fontSize:28,fontWeight:'700'},
  action:{fontSize:13,fontWeight:'600'},
  card:{backgroundColor:'#FFF',padding:16,borderRadius:14,marginBottom:10},
  unread:{borderWidth:1,borderColor:'#DDD'},
  type:{fontSize:10,fontWeight:'700',letterSpacing:1,color:'#777'},
  heading:{fontSize:16,fontWeight:'700',marginTop:5},
  body:{color:'#555',marginTop:5}
});
