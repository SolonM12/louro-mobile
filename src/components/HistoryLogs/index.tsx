import React from 'react'
import { View , Text, StyleSheet} from 'react-native'

export const HistoryLogs = () => {
  return (
    <View style={styles.container}>
        <Text style={styles.content}>
            {'Soloncy'} {'registrou um relatório elétrico'} da OS {'1234'} na data {'01/01/2020'} às {'13:00'}.
        </Text>
    </View>
  )
}
const styles = StyleSheet.create({
    container:{
        margin:10,
        width:'85%',
        height:80,
        alignItems:'center',
        justifyContent:'center',
        backgroundColor:'grey',
        borderColor:'gray',
        borderRadius:10
    },
    content:{
        fontSize:12,
    }
})