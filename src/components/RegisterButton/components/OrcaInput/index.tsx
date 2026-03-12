import { View, Text, StyleSheet, TouchableOpacity } from "react-native"
import { SendButton } from "../../../SendButton"
import { Entrada } from "../../../Input"
import { Picker } from "@react-native-picker/picker"
import { useState } from "react"


export const OrcaInput = () => {
    const [categoria, setCategoria] = useState('componente')
  return (
    <View style={styles.formulario}>
                <Text style={{margin:15, color:'#fff', fontWeight:'800'}}>Nova Ordem de Serviço</Text>
                <TouchableOpacity style={styles.fechar}>
                    <Text style={{color:'white',}}>X</Text>
                </TouchableOpacity>
                <View style={styles.row}>
                    <View>
                        <Text>Categoria</Text>
                        <Picker style={styles.seletor} selectedValue={categoria} onValueChange={(itemValue)=>setCategoria(itemValue)}>
                            <Picker.Item label="Componente" value={'componente'}/>
                            <Picker.Item label="Serviço" value={'servico'}/>
                        </Picker>
                    </View>
                    <View>
                        <Text>Item</Text>
                            {categoria=='componente'?    
                            <Picker style={styles.seletor} selectedValue={'selecione'}>
                                <Picker.Item label="Selecione" value={'selecione'}/>
                                <Picker.Item label="Rolamento" value={'rol'}/>
                                <Picker.Item label="Tampa Dianteira" value={''}/>
                                <Picker.Item label="Tampa Traseira" value={''}/>
                                <Picker.Item label="Tampa defletora" value={''}/>
                            </Picker>
                            :
                            <Picker style={styles.seletor} selectedValue={'selecione'}>
                                <Picker.Item label="Selecione" value={'selecione'}/>
                                <Picker.Item label="Rebobinamento" value={''}/>
                                <Picker.Item label="Rejuvenescimento" value={''}/>
                                <Picker.Item label="Pintura" value={''}/>
                                <Picker.Item label="Balanceamento" value={''}/>
                            </Picker>
                        }
                    </View>
                    <View>
                        <Text>Descrição</Text>
                        <Entrada largura={144} titulo=""/>
                    </View>
                    <View>
                        <Text>Quantidade</Text>
                        <Entrada largura={50} titulo=""/>
                    </View>
                </View>
                <SendButton/>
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

    },
    seletor:{
        backgroundColor:'white',
        width:200,
        height:55
    },
    row:{
        flexDirection:'column',
        alignItems:'center',
        backgroundColor:'grey',
        width:'100%'
    },
    col:{
        flexDirection:'column',
        alignItems:'center',
        justifyContent:'center'
    }
})
