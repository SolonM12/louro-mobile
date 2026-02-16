import React from 'react'
import { View, Text, StyleSheet , Image} from 'react-native'

export default function Foto() {
  return (
    <View style={styles.container}>
      <View style={styles.frame}>
          <Image style={styles.image} source={require('../../../../../assets/images/fundo.jpg')}/>
          <Text>
              CIDADE FUTURISTA
          </Text>
          <Text>
            Uma cidade futurista se ergue como um organismo vivo de aço, vidro e luz. Arranha-céus inteligentes mudam de forma e transparência conforme o clima, enquanto jardins suspensos e corredores verdes conectam os prédios, integrando natureza e tecnologia.
          </Text>
      </View>
    </View>
  )
}
const styles = StyleSheet.create({
  frame:{
    width:350,
    height:350,
    backgroundColor: 'pink',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderRadius:10
  },
  image: {
    width:300, height:190, marginTop:20
  },
})
