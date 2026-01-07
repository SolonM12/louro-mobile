import { useNavigation } from '@react-navigation/native'
import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet, Pressable} from 'react-native'


export const Card = () => {

  const navigation =useNavigation();

  return (
  <Pressable 
  onPress={()=>
    navigation.navigate('OsInfo')
  }
  style={styles.corpo}>
    <Text style={styles.titulo}>
        OS:{'1234'}
    </Text>
  </Pressable>
)}

const styles = StyleSheet.create({
    titulo:{
        height:30,
        backgroundColor:'green',
        borderTopLeftRadius:15,
        borderTopRightRadius:15,

    },
    corpo:{
        width:155,
        height:155,
        margin:18,
        backgroundColor:'blue',
        borderRadius:15
    }
    })