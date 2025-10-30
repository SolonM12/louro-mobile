import {React, useState} from 'react'
import { View, Text, TextInput, StyleSheet, TouchableOpacity
 } from 'react-native'
import { Dropdown } from 'react-native-element-dropdown'

export  default function Cadastro (){
  const data =[ 
    {label:'Admin', value:'Admin'},
    {label:'Operador', value:'operador'},
    {label:'Cliente', value:'Cliente'},
  ]
  const [value, setValue] = useState('Escolha seu cargo na empresa')
  return ( 
    <View style={styles.main}>
      <View style={styles.container}>
        <Text> 
        Nome
        </Text>
        <TextInput style={styles.input}>
        </TextInput >
        <Text>
        Email
        </Text>
        <TextInput style={styles.input}>

        </TextInput >
        <Text>
        Senha
        </Text>
        <TextInput style={styles.input}></TextInput>
        <Text>Confirmar Senha</Text>
        <TextInput style={styles.input}></TextInput>
        <Text>Cargo</Text>
        <View style={styles.input}>
          <Dropdown data={data}
          labelField="label"
          valueField="value"
          placeholder="Selecione seu cargo"
          value={value}
          onChange={item => setValue(item.value)}/>
        </View>
      </View>
          <TouchableOpacity style={styles.button}>
                  <Text style={styles.buttonText} onPress={()=>navigation.navigate('Cadastro')}>Cadastrar</Text>
          </TouchableOpacity>
    </View>
  )}
const styles = StyleSheet.create({
      main:{
        width:'100%',
        height:'100%',
        alignItems:'center',
        justifyContent:'flex-start',
      }, 
      input:{
        borderWidth: 1.5,
        borderRadius:10,
        borderColor:'#0005',
        width:'100%',
        height:50,
        marginBottom:20,
        justifyContent:'center'
      },
      container:{
        // backgroundColor:'red',
        height:'65%',
        width:'90%',
        marginTop:70,
        alignItems:'flex-start',
        justifyContent:'center'
      },
      button:{
        width:150,
        height:50,
        backgroundColor:'#0e2e79',
        borderRadius:10,
        alignItems:'center',
        justifyContent:'center',
      },
      buttonText:{
        color:'white',
        fontSize:18,
      }
})