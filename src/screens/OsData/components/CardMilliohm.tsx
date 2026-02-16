import React from 'react'
import { View, StyleSheet, Text } from 'react-native'

export const CardMilliohm = () => {
  return (
    <View style={styles.card}>
        <Text>Milliôhmimetro: 01/01/2026</Text>
        <View style={styles.registros}>
                <Text>1-4</Text>
                <Text>2-5</Text>
                <Text>3-6</Text>
                <View style={styles.registros}>
                    <Text>1.21 </Text>
                    <Text>1.19</Text>
                    <Text>1.21</Text>
                </View>
        </View>
        <View style={styles.registros}>
                <Text>1-4</Text>
                <Text>2-5</Text>
                <Text>3-6</Text>
                <View style={styles.registros}>
                    <Text>1.21 </Text>
                    <Text>1.19</Text>
                    <Text>1.21</Text>
                </View>
        </View>

        <Text>Teste registrado por: {'Soloncy Moura'}</Text>
    </View>
  )
}
const styles= StyleSheet.create(
    {
    card:{
            width:300,
            height:250,
            justifyContent:'space-between',
            backgroundColor:'yellow',
            borderRadius:10,
            margin:10
        },
        registros:{
            flexDirection:'row',
            flexWrap:'wrap',
            backgroundColor:'lightblue',
            alignItems:'center',
            justifyContent:'space-around',
            width:'100%',
            height:40
        },
    }
)