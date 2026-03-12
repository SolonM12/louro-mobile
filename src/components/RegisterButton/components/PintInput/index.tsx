import {View, Text, StyleSheet, TouchableOpacity} from 'react-native'
import { Entrada } from '../../../Input'
import { SendButton } from '../../../SendButton'

export function PintInput() {
  return (
        <View style={styles.formulario}>
                <Text style={{margin:15, color:'#fff', fontWeight:'800'}}>Nova Ordem de Serviço</Text>
                <TouchableOpacity style={styles.fechar}>
                    <Text style={{color:'white',}}>X</Text>
                </TouchableOpacity>
                <Text>Plano de Pintura</Text>
                <Entrada largura={200} titulo=''/>
                <Text>Medição de Camada Seca</Text>
                <Entrada largura={200}  titulo=''/>
                <Text>Medição de Camada Úmida</Text>
                <Entrada largura={200} titulo=''/>
                <SendButton></SendButton>
            </View>
  )
}
const styles = StyleSheet.create({
     formulario:{
        position:'absolute',
        bottom:150,
        right:15,
        width:350,
        height:560,
        flexDirection:'column',
        flexWrap:'wrap',
        alignItems:'center',
        alignContent:'center',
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
    adicionar:{

    }
})
