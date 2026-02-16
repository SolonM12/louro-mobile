import React from 'react'
import { View, Text, StyleSheet} from 'react-native'

export const CardPintura = () => {
  return (
    <View style={styles.card}>
        <Text>Data da Pintura: 31/12/1963</Text>
                <View style={styles.registros}>
                        <Text>Plano de Pintura: Plano 1345</Text>
                </View>
                <View style={styles.registros}>
                        <Text>Medição de camada seca: 0.49 Micrômetros</Text>
                </View>
                <View style={styles.registros}>
                        <Text>Medição de Camada Úmida: 0.50 Micrômetros</Text>
                </View>
        
                <Text>Teste registrado por: {'Soloncy Moura'}</Text>
    </View>  )
}
const styles= StyleSheet.create(
    {
    card:{
            width:300,
            height:250,
            justifyContent:'space-between',
            backgroundColor:'orange',
            borderRadius:10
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