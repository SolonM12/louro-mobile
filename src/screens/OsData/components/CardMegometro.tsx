import React from 'react'
import { View, Text ,StyleSheet} from 'react-native'

export const CardMegometro = () => {
  return (
    <View style={styles.card}>
        <Text>
            Megômetro : 01/01/2026
        </Text>
        <View style={styles.registros}>
            <Text>30 Seg</Text>
            <Text> 1 min</Text>
            <Text>10 min</Text>
            <View style={styles.registros}>
            <Text>1,5G</Text>
            <Text>250M</Text>
            <Text>2G</Text>
            </View>
        </View>
        <View style={styles.registros}>
            <Text>IP:</Text>
            <Text>IA:</Text>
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
            backgroundColor:'green',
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