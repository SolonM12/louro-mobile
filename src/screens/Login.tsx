import { StatusBar } from 'expo-status-bar';
import React, { useRef, useState} from 'react';
import { StyleSheet, TextInput,Text, View, TouchableOpacity, Image, ImageBackground,} from 'react-native';
import login from '@services/auth/login';
import { useNavigation } from '@react-navigation/native';

export default function Login() {

  const [email,setEmail] = useState('')
  const [senha,setSenha] = useState('')
  const [showPassword, setShowPassword] = useState(true)
  const passwordRef = useRef(null);
  
  const navigation = useNavigation()

  const showHide = ()=>{
    if(showPassword == true){
      setShowPassword(false)
    }
    else{
      setShowPassword(true)
    }
  }
  return (
    <View style={styles.container}>
      <ImageBackground style={styles.fundo} source={require('../../assets/images/fundo.jpg')}>
        <Image style={styles.image} source={require('../../assets/images/logo-reorganizada-branco.png')}>
        </Image>
      </ImageBackground>
      <View style={styles.mainContainer}>
        <View style={styles.inputContainer}>
          <Text>
            Email
          </Text>
          <TextInput style={styles.inputs} placeholder='Digite seu email'
           returnKeyType="next" // tecla “Enter” mostra “Next”
          onSubmitEditing={() => passwordRef.current.focus()} // vai pro próximo
          onChangeText={(text)=>setEmail(text)}
          ></TextInput>
          <Text>
            Senha
          </Text>
          <TextInput ref={passwordRef} style={styles.inputs} placeholder='Digite sua senha' 
          secureTextEntry={showPassword}
          onChangeText={(text)=>setSenha(text)}
          ></TextInput>
          <TouchableOpacity style={styles.mostrar} onPress={()=>showHide()}>
          <Text style={styles.mostrarText}>
           {showPassword?'☐':'☑'} Mostrar Senha 
          </Text>
        </TouchableOpacity>
        </View>
       <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText} onPress={()=>{login(email,senha)}}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText} onPress={()=>navigation.navigate('Cadastro')}>Cadastrar</Text>
        </TouchableOpacity>

      </View>
        <TouchableOpacity>
          <Text>
            Recuperar Senha
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'red',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fundo:{
    flex: 6,               // valor relativo ao outro fle
    width:'100%',  
    backgroundColor: 'blue',
    alignItems:'center',
    justifyContent:'center'
  },
  mainContainer:{
    width:'100%',
    flex:10,
    justifyContent:'flex-start',
    alignItems:'center',
    backgroundColor:'#fff',
  },
  image: {
    width:300, height:90, marginTop:20
  },
  inputContainer:{
    width:'90%',
    height:'35%',
    marginTop:50,
    //backgroundColor:'yellow',
    justifyContent:'space-around'
  },
  inputs:{
    borderWidth: 1.5,
    borderRadius:10,
    borderColor:'#0005',
    width:'100%',
    height:50
    },
  buttonContainer:{
    flexDirection:'row',
    //backgroundColor:'green',
    alignItems:'center',
    justifyContent:'space-between',
    width:'90%',
    height: 90,
  },
  button:{
    width:150,
    height:50,
    backgroundColor:'#0e2e79',
    borderRadius:10,
    alignItems:'center',
    justifyContent:'center',
  },
  buttonText:{
    color:'white',
    fontSize:18,
  },
  mostrar:{
    padding:15,
    justifyContent:'center',
  },
  mostrarText:{
    fontSize:15
  }
});