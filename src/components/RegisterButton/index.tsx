import React from 'react'
import { Text, TouchableOpacity, StyleSheet } from 'react-native'
export const RegisterButton = ({Props}) => {
  return (
  <TouchableOpacity style={styles.finalizar}>
    <Text style={{color:'#fff'}}>
      {Props}
    </Text>
  </TouchableOpacity>
  )
}

const styles =StyleSheet.create(
  {
  finalizar:{
    height:40,
    width:200,
    backgroundColor:'orange',
    marginTop:20,
    borderRadius:5
  },

  }
)