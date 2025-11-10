import React from 'react'
import { TouchableOpacity, Text , StyleSheet} from 'react-native'
import { supabase } from '../../services/supabaseClient'

//Está funcionando como Logout Button provisóriamente apenas para testes.

export const AddButton = () => {

    //Função de Logout
    const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
        console.error('Erro ao sair:', error);
        return;
    }}



    return (
    <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text>+</Text>
    </TouchableOpacity>
  )
}
const styles= StyleSheet.create({
    button:{
        position:'absolute',
        width:70,
        height:70,
        backgroundColor:'purple',
        alignItems:'center',
        justifyContent:'center',
        borderRadius:15,
        bottom:31,
        right:18
    }
})