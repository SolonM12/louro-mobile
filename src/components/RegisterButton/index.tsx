import { Text, TouchableOpacity, StyleSheet } from 'react-native'


export const RegisterButton = ({Props, abrir}) => {

  return (
  <TouchableOpacity style={styles.finalizar} onPress={abrir}>
    <Text style={{color:'#fff', fontWeight:500}}>
      {Props}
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
    marginTop:20,
    borderRadius:5,
    alignItems:'center',
    justifyContent:'center'
  },

  }
)