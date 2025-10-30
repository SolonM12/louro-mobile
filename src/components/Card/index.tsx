import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet} from 'react-native'

export const Card = () => {
  return (
  <View style={styles.corpo}>
    <Text style={styles.titulo}>
        OS:{'1234'}
    </Text>
    <TouchableOpacity>

    </TouchableOpacity>
  </View>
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