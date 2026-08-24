import React, {useState} from 'react';
import {View, Text, TextInput, Pressable, StyleSheet} from 'react-native';

export function LoginScreen() {
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');

  return (
    <View style={styles.root}>
      <Text style={styles.title}>Founder Office</Text>
      <Text style={styles.subtitle}>Private executive workspace</Text>
      <TextInput style={styles.input} placeholder="Email" autoCapitalize="none"
        value={email} onChangeText={setEmail}/>
      <TextInput style={styles.input} placeholder="Password" secureTextEntry
        value={password} onChangeText={setPassword}/>
      <Pressable style={styles.button}>
        <Text style={styles.buttonText}>Sign in</Text>
      </Pressable>
      <Text style={styles.note}>Production authentication will use a hardened identity flow.</Text>
    </View>
  );
}

const styles=StyleSheet.create({
  root:{flex:1,justifyContent:'center',padding:24,backgroundColor:'#F7F8FA'},
  title:{fontSize:30,fontWeight:'700'},
  subtitle:{color:'#777',marginTop:6,marginBottom:28},
  input:{backgroundColor:'#FFF',padding:15,borderRadius:12,marginBottom:10},
  button:{backgroundColor:'#111',padding:16,borderRadius:12,alignItems:'center',marginTop:8},
  buttonText:{color:'#FFF',fontWeight:'700'},
  note:{fontSize:12,color:'#777',marginTop:16}
});
