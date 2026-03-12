import React, { useState } from 'react'
import { TouchableOpacity, Text , StyleSheet, View} from 'react-native'
import { Entrada } from '../Input'
import { SendButton } from '../SendButton'
//Está funcionando como Logout Button provisóriamente apenas para testes.

export const        AddButton = () => {
    const [cadastro , setCadastro] =  useState(false)
    const handleForm= ()=>{
        {cadastro?setCadastro(false):setCadastro(true)}
    }
    if(cadastro){
        return( 
        <View style={styles.formulario}>
            <Text style={{margin:15, color:'#fff', fontWeight:'800'}}>Nova Ordem de Serviço</Text>
            <TouchableOpacity style={styles.fechar} onPress={handleForm}>
                <Text style={{color:'white',}}>X</Text>
            </TouchableOpacity>
            <Entrada largura={250} titulo='Cliente' placeholder='Nome do Cliente'/>
            <Entrada largura={100} titulo='OS' placeholder='ex.: 1234'/>
            <Entrada largura={100} titulo='Marca' placeholder='ex.: WEG'/>
            <Entrada largura={250} titulo='Número de Serie' placeholder='ex.: AB123456'/>
            <Entrada largura={100} titulo='Potência' placeholder='ex.:30CV'/>
            <Entrada largura={100} titulo='Polos' placeholder='ex.: II Polos'/>
            <Entrada largura={100} titulo='Tensão' placeholder='ex.: 440V'/>
            <Entrada largura={100} titulo='RPM' placeholder='ex.: 1770'/>
            <Entrada largura={100} titulo='Corrente' placeholder='ex.:12.5 A'/>
            <Entrada largura={100} titulo='Isol' placeholder='ex.: F'/>
            <Entrada largura={100} titulo='IP' placeholder='ex.: 55'/>
            <Entrada largura={100} titulo='Cor' placeholder='ex.:Azul'/>
            <Entrada largura={200} titulo='Data Entrada' placeholder='__/__/__'/>
            <SendButton/>
        </View>)
    }

    return (
    <TouchableOpacity style={styles.button} onPress={handleForm}>
        <Text>+</Text>
    </TouchableOpacity>
  )
}
const styles= StyleSheet.create({
    button:{
        position:'absolute',
        width:70,
        height:70,
        backgroundColor:'purple',
        alignItems:'center',
        justifyContent:'center',
        borderRadius:15,
        bottom:31,
        right:18
    },
    formulario:{
        position:'absolute',
        bottom:18,
        right:18,
        width:350,
        height:560,
        flexDirection:'row',
        flexWrap:'wrap',
        alignItems:'center',
        justifyContent:'space-around',
        backgroundColor:'red'
    },
    fechar:{
        backgroundColor:'blue',
        color:'white',
        width:40,
        height:40,
        alignItems:'center',
        justifyContent:'center',
        position:'absolute',
        right:2,
        top:2,
    },
})