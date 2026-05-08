import React from 'react'
import { Text, View, Image, StyleSheet, TouchableOpacity, ActivityIndicator} from 'react-native'
import logout from '../../services/auth/logout'
import { crud } from '../../services/Crud/crud'
import { useAuth } from '../../contexts/AuthContext'


export default function Perfil() {
 
  const {usuario, loading} = useAuth();

  if (loading) {
    return (
      <View style={styles.Container}>
        <ActivityIndicator size="large" color="grey" />
      </View>
    )
  }
  return (
    <View style={styles.Container}>
      <View style={styles.Foto}>
        <Image/>
      </View>
      <Text style={{fontSize:16, fontWeight:'bold'}}>
        {usuario.nome} 
      </Text>
      <Text style={{fontSize:20, fontWeight:'bold'}}>
        Unidade - {usuario.tb_unidade.nome}
      </Text>
      <TouchableOpacity style={styles.Button}>
        <Text>Editar Perfil</Text>
      </TouchableOpacity>
      <View style={styles.Description}>

      </View>
      <TouchableOpacity style={styles.Button} onPress={logout}>
        <Text>Fazer Logout</Text>
      </TouchableOpacity>
    </View>
  )
}
const styles = StyleSheet.create({
    Foto:{
      backgroundColor:'green',
      width:100,
      height:100,
      borderRadius:100
    },
    Container:{
      alignItems:'center',
      height:'100%',
      justifyContent:'space-around'
    },
    Button:{
      backgroundColor:'orange',
      width:250,
      height:50,
      borderRadius:15,
      alignItems:'center',
      justifyContent:'center'
    },
    Description:{
      height:300,
      width:320,
      backgroundColor:'purple',
      borderRadius:15,
    }
})