import React, { useState } from 'react'
import { View, Text, ScrollView, StyleSheet} from 'react-native'
import { RegisterButton } from '../../components/RegisterButton';
import { CardMegometro } from './components/CardMegometro';
import { CardMilliohm } from './components/CardMilliohm';
import { TableOrcamento } from './components/TableOrcamento';
import renderComponents from './utils/render';
import MedicaoCard from './components/CardMec';
import Foto from './components/Foto';
import { Color } from 'react-native/types_generated/Libraries/Animated/AnimatedExports';
import { lista } from './utils/exemplos';
import { renderInput } from '../../components/RegisterButton/utils/renderInput';
export function OsData({route}) {

  
    const [open, setOpen] = useState(false)
    const handleOpen= ()=>{
      open?console.log('handle Open ativado'):console.log('handle Open desativado');
      setOpen(prev=>!prev)
    }
    const { tipo, titulo, funcaoBotao} = route.params ?? {};
  return (
    <View style={{backgroundColor:'red', width:'100%', height:'100%', alignItems:'center', justifyContent:'space-around'}}>
        <View style={styles.cabecalho}>
          <Text style={styles.cabecaclhoText}>{titulo}</Text>
          <View style={styles.cabecaclhoText}>
            <Text style={styles.cabecalhoInfoText}>Os:1234</Text>
            <Text style={styles.cabecalhoInfoText}>Cliente</Text>
          </View>
        </View>
        <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 10,  alignItems:'center', justifyContent:'space-around'}}>
          {renderComponents(tipo, lista)}
        </ScrollView>
          {open && renderInput(tipo, handleOpen)}
        <View style={styles.buttonContainer}>
          <RegisterButton Props={funcaoBotao} abrir={handleOpen}/>
        </View>
    </View>
    )
}
const styles = StyleSheet.create({
  cabecalho:{
    backgroundColor:'#0e2e79',
    height:100,
    width:'100%',
    justifyContent:'space-around',
    flexDirection:'row'
  },
  cabecaclhoText:{
    paddingTop:40,
    color:'#fff',
    fontSize:25
  },
  cabecalhoInfo:{
    alignItems:'center',
    justifyContent:'center',
    width:100
    },
  cabecalhoInfoText:{
    color:'white',
    fontSize:15,
  },
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
    width:'100%',
   
  },
  buttonContainer:{
    height:135,
    backgroundColor:'#0e2e79',
    width:'100%',
    alignItems:'center'
  }
  })