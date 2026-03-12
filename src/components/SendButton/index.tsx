import { Text, TouchableOpacity, StyleSheet } from 'react-native'


export const SendButton = () => {

  return (
  <TouchableOpacity style={styles.finalizar} >
    <Text style={{color:'#fff', fontWeight:'bold'}}>
      Salvar
    </Text>
  </TouchableOpacity>
  )
}

const styles =StyleSheet.create(
  {
  finalizar:{
    height:40,
    width:200,
    backgroundColor:'orange',
    marginBottom:20,
    borderRadius:5,
    alignItems:'center',
    justifyContent:'center'
  },

  }
)