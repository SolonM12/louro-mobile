import { View, Text, TextInput, StyleSheet } from 'react-native'

type EntradaProps={
    largura?:number,
    altura?:number,
    placeholder?:string,
    titulo:string
}
export const Entrada = ({largura, titulo, placeholder}:EntradaProps ) => {

  return (
    <View style={[styles.corpo, {width: largura + 50}]}>
        <Text style={styles.Titulo}> {titulo}</Text>
        <TextInput style={[styles.clicavel, {width:largura}]} placeholder={placeholder}>

        </TextInput>
    </View>
  )
}

const styles= StyleSheet.create({
    corpo:{
        backgroundColor:'white',
        flexDirection:'row',
        alignItems:'center',
        // justifyContent:'center',
        borderWidth:1,
        borderColor:'#c9c9c9',
        borderRadius:10,
        margin:5
    },
    Titulo:{
        // backgroundColor:"purple",
        textAlign:'center',
        height:20,
        paddingLeft:5,
        paddingRight:5
    },
    clicavel:{
        backgroundColor:'purple'
    }
})