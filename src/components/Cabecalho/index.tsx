import React from 'react'
import { TouchableOpacity, StyleSheet , View, Image, Text} from 'react-native'
import { Ionicons } from "@expo/vector-icons";

export default function Cabecalho({onPressMenu}) {
  return (
      <View style={styles.cabecalho}>
        <Image
          style={styles.image}
          source={require('../../../assets/images/Logo-branca.png')}
        />
        <Text>

        </Text>
        <TouchableOpacity style={styles.menu} onPress={onPressMenu}>
          <Ionicons name="menu" size={30} color='#fff' />
        </TouchableOpacity>
      </View>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1, // ocupa toda a tela ✅
  },
  cabecalho: {
    backgroundColor: '#0e2e79',
    paddingTop: 50,
    paddingBottom: 20,
    paddingLeft: 15,
    flexDirection:'row',
    justifyContent:'space-between'
  },
  image: {
    height: 60,
    width: 60,
  },
  menu:{
    marginTop:18,
    marginRight:20
  }
})