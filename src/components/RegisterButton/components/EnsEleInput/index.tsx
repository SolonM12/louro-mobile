import React, { useState } from 'react'
import { View, Text, TextInput ,TouchableOpacity , StyleSheet} from 'react-native'
import { Picker } from '@react-native-picker/picker'
import { Entrada } from '../../../Input'
import { SendButton } from '../../../SendButton'

export const EnsEleInput = ({fechar}) => {
  const [option, setOption] = useState('megometro');

  const [cabos, setCabos] = useState('3')
  console.log('funciona')
      return(
       <View style={styles.formulario}>
        <View style={{width:'100%'}}>
          <TouchableOpacity style={styles.fechar} onPress={fechar}>
              <Text style={{color:'white',}}>X</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.seletor}>
          <Text>
            Tipo de teste
          </Text>
          <Picker style={{backgroundColor:'blue', width:200}}selectedValue={option} onValueChange={(itemvalue)=>setOption(itemvalue)}>
            <Picker.Item label='Megômetro' value={'megometro'}/>
            <Picker.Item label='Miliohmímetro' value={'miliohmimetro'}/>
          </Picker>
        </View>
        {option=='megometro'?
        <>
        <View style={styles.registro}>
          <Entrada largura={60} titulo='30s' placeholder=''/>
          <Entrada largura={60} titulo='1m' placeholder=''/>
          <Entrada largura={60} titulo='10m' placeholder=''/>
        </View>
        <View style={styles.registro}>
          <Entrada largura={100} titulo='IP:'/>
          <Entrada largura={100} titulo='IA:'/>
        </View>
        </>
        :
        <>
          <View style={styles.seletor}>
            <Text>
              Cabos
            </Text>
            <Picker style={{backgroundColor:'blue', width:200}}selectedValue={cabos} onValueChange={(itemvalue)=>setCabos(itemvalue)}>
              <Picker.Item label='3 Cabos' value={'3'}/>
              <Picker.Item label='6 Cabos' value={'6'}/>
              <Picker.Item label='12 Cabos' value={'12'}/>
            </Picker>
          </View>
          <View style={styles.testContainer}>  
            {
              cabos == '3'?
              (
                <View style={styles.registro}>
                  <Entrada largura={58} titulo='1-2' placeholder=''/>
                  <Entrada largura={58} titulo='2-3' placeholder=''/>
                  <Entrada largura={58} titulo='3-1' placeholder=''/>
                </View>
              ):(
                <View style={styles.registro}>
                  <Entrada largura={58} titulo='1-4' placeholder=''/>
                  <Entrada largura={58} titulo='2-5' placeholder=''/>
                  <Entrada largura={58} titulo='3-6' placeholder=''/>
                </View>
                )
            }
            {cabos=='12'&&
              <View style={styles.registro}>
                <Entrada largura={58} titulo='7-10' placeholder=''/>
                <Entrada largura={58} titulo='8-11' placeholder=''/>
                <Entrada largura={58} titulo='9-12' placeholder=''/>
              </View>
            }
          </View>
          </>
        }
        <SendButton/>
    </View>
      )
    }
const styles =StyleSheet.create({
  formulario:{
        position:'absolute',
        bottom:150,
        right:15,
        width:350,
        height:560,
        flexDirection:'column',
        flexWrap:'wrap',
        alignItems:'center',
        justifyContent:'space-between',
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
    registro:{
      backgroundColor:'green',
      flexDirection:'row',
      marginLeft:-5

    },
    seletor:{
      flexDirection:'row',
      backgroundColor:'grey',
      width:'80%',
      alignItems:'center',
      justifyContent:'flex-end'
    },
    testContainer:{
      width:'100%',
      height:200,
      justifyContent:'space-around',
      // backgroundColor:'grey'

    }

})