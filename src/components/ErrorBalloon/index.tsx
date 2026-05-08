import React from 'react'
import { View, StyleSheet, Text } from 'react-native'

type ErrorBalloonProps = {
    errorMessage:string;
}
export const ErrorBalloon = ({errorMessage}:ErrorBalloonProps) => {
  return (
    <View style={styles.balao}>
        <Text style={styles.texto}>
            Erro: {errorMessage}
        </Text>
    </View>
  )
}
const styles = StyleSheet.create({
        balao:{
            position:'absolute',
            bottom:20,
            left:'5%',
            zIndex:2,
            width:'90%',
            height:50,
            backgroundColor:'grey',
            padding:10,
            borderRadius:5,

        },
        texto:{
            color:'white',
            fontWeight:'bold',
            fontSize:11
        }
    }
)