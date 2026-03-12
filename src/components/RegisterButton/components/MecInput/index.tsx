import { Picker } from '@react-native-picker/picker'
import React, { useState } from 'react'
import { View, Text, StyleSheet, TouchableOpacity ,TextInput} from 'react-native'
import { SendButton } from '../../../SendButton'

export const MecInput = () => {
    const [value , setValue ] = useState<string>('tampa')
    const renderFormulario = (componente:string)=>{
        switch(componente){
            case 'tampa':
                return(
                    <View style={styles.container}>
                        <Text style={styles.title}>
                            D1 LA - Cubo do rolamento (max:{} , min:{})
                        </Text>
                        <View style={{flexDirection:'row', alignItems:'center',justifyContent:'space-around',width:'100%'}}>
                            <View style={styles.medicoes}>
                                <Text>
                                    #1
                                </Text>
                                <TextInput>

                                </TextInput>
                            </View>
                            <View style={styles.medicoes}>
                                <Text>
                                    #2
                                </Text>
                                <TextInput>

                                </TextInput>
                        </View>
                        </View>
                        <Text style={styles.title}>
                            D1 LOA - Cubo do rolamento (max:{} , min:{})
                        </Text>
                        <View style={{flexDirection:'row', alignItems:'center',justifyContent:'space-around',width:'100%'}}>
                            <View style={styles.medicoes}>
                                <Text>
                                    #1
                                </Text>
                                <TextInput>

                                </TextInput>
                            </View>
                            <View style={styles.medicoes}>
                                <Text>
                                    #2
                                </Text>
                                <TextInput>

                                </TextInput>
                            </View> 
                        </View>
                    </View>
                )
            case 'eixo':
                return(
                    <View style={styles.container}>
                        <Text style={styles.title}>
                            D1 - Assento do rolamento LA (max:{} , min:{})
                        </Text>
                        <View style={{flexDirection:'row', alignItems:'center',justifyContent:'space-around',width:'100%'}}>
                            <View style={styles.medicoes}>
                                <Text>
                                    #1
                                </Text>
                                <TextInput>

                                </TextInput>
                            </View>
                            <View style={styles.medicoes}>
                                <Text>
                                    #2
                                </Text>
                                <TextInput>

                                </TextInput>
                        </View>
                        </View>
                        <Text style={styles.title}>
                            D2 - Assento do rolamento LOA (max:{} , min:{})
                        </Text>
                        <View style={{flexDirection:'row', alignItems:'center',justifyContent:'space-around',width:'100%'}}>
                            <View style={styles.medicoes}>
                                <Text>
                                    #1
                                </Text>
                                <TextInput>

                                </TextInput>
                            </View>
                            <View style={styles.medicoes}>
                                <Text>
                                    #2
                                </Text>
                                <TextInput>

                                </TextInput>
                            </View> 
                        </View>
                        <Text style={styles.title}>
                            AP - Assento da Polia LA (max:{} , min:{})
                        </Text>
                        <View style={{flexDirection:'row', alignItems:'center',justifyContent:'space-around',width:'100%'}}>
                            <View style={styles.medicoes}>
                                <Text>
                                    #1
                                </Text>
                                <TextInput>

                                </TextInput>
                            </View>
                            <View style={styles.medicoes}>
                                <Text>
                                    #2
                                </Text>
                                <TextInput>

                                </TextInput>
                            </View> 
                        </View>
                        <Text style={styles.title}>
                            L - Distância entre encostos (max:{} , min:{})
                        </Text>
                        <View style={{flexDirection:'row', alignItems:'center',justifyContent:'space-around',width:'100%'}}>
                            <View style={styles.medicoes}>
                                <Text>
                                    #1
                                </Text>
                                <TextInput>

                                </TextInput>
                            </View>
                            <View style={styles.medicoes}>
                                <Text>
                                    #2
                                </Text>
                                <TextInput>

                                </TextInput>
                            </View> 
                        </View>
                    </View>
                )
            case 'carcaca':
                return(
                    <></>
                )
            case 'flange':
                return(
                    <View style={styles.container}>
                        <Text style={styles.title}>
                            E1 - Batimento de Eixo (max:{} , min:{})
                        </Text>
                        <View style={{flexDirection:'row', alignItems:'center',justifyContent:'space-around',width:'100%'}}>
                            <View style={styles.medicoes}>
                                <Text>
                                    #1
                                </Text>
                                <TextInput>

                                </TextInput>
                            </View>
                            <View style={styles.medicoes}>
                                <Text>
                                    #2
                                </Text>
                                <TextInput>

                                </TextInput>
                        </View>
                        </View>
                        <Text style={styles.title}>
                            P1 - Perpendicularidade (max:{} , min:{})
                        </Text>
                        <View style={{flexDirection:'row', alignItems:'center',justifyContent:'space-around',width:'100%'}}>
                            <View style={styles.medicoes}>
                                <Text>
                                    #1
                                </Text>
                                <TextInput>

                                </TextInput>
                            </View>
                            <View style={styles.medicoes}>
                                <Text>
                                    #2
                                </Text>
                                <TextInput>

                                </TextInput>
                            </View> 
                        </View>
                        <Text style={styles.title}>
                            C1 - Concentricidade (max:{} , min:{})
                        </Text>
                        <View style={{flexDirection:'row', alignItems:'center',justifyContent:'space-around',width:'100%'}}>
                            <View style={styles.medicoes}>
                                <Text>
                                    #1
                                </Text>
                                <TextInput>

                                </TextInput>
                            </View>
                            <View style={styles.medicoes}>
                                <Text>
                                    #2
                                </Text>
                                <TextInput>

                                </TextInput>
                            </View> 
                        </View>
                        <Text style={styles.title}>
                            EF - Batimento de Tampa (max:{} , min:{})
                        </Text>
                        <View style={{flexDirection:'row', alignItems:'center',justifyContent:'space-around',width:'100%'}}>
                            <View style={styles.medicoes}>
                                <Text>
                                    #1
                                </Text>
                                <TextInput>

                                </TextInput>
                            </View>
                            <View style={styles.medicoes}>
                                <Text>
                                    #2
                                </Text>
                                <TextInput>

                                </TextInput>
                            </View> 
                        </View>
                    </View>
                )

        }
    }
  return (
    <View style={styles.formulario}>
        <Text style={{margin:15, color:'#fff', fontWeight:'800'}}>Nova Ordem de Serviço</Text>
        <TouchableOpacity style={styles.fechar}>
            <Text style={{color:'white',}}>X</Text>
        </TouchableOpacity>
        <Picker style={styles.seletor} selectedValue={value} onValueChange={(itemvalue)=>setValue(itemvalue)}>
            <Picker.Item label='Tampas' value={'tampa'}/>
            <Picker.Item label='Eixos' value={'eixo'}/>
            <Picker.Item label='Carcaça' value={'carcaca'}/>
            <Picker.Item label='Batimento de Eixo e Flange' value={'flange'}/>
        </Picker>
        {renderFormulario(value)}
        <SendButton/>
    </View>
      )
    }
    const styles = StyleSheet.create({
        container:{
            height:'50%',
            justifyContent:'space-around'
        },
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
    
        },
        seletor:{
        backgroundColor:'white',
        width:200,
        height:55
    },
    title:{},
    medicoes:{
        flexDirection:'row',
        backgroundColor:'orange',
        width:'40%'
    },
    })
    