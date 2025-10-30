import {View, Text} from 'react-native'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator , screenOptions} from '@react-navigation/native-stack'
import Login from '@screens/Login'
import Cadastro from '@screens/Cadastro'
import Main from './src/screens/Main'
import { supabase } from './src/services/supabaseClient'
import { useEffect, useState } from 'react'

const Stack =  createNativeStackNavigator();

export default function App(){
  const [session, setSession] = useState(null);

  useEffect(()=>{
    setTimeout(async () => {
  const { data } = await supabase.auth.getSession();
  console.log('Sessão:', data.session);
}, 1000);

    const {data: listener} = supabase.auth.onAuthStateChange((_event, session)=>{
      setSession(session)
    })
    return()=>listener.subscription.unsubscribe()
},[])
  return(
    <NavigationContainer  >
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {session?
        <Stack.Screen name='Main' component={Main}/>
        :
        <Stack.Screen name='Login' component={Login}/>
      }
        <Stack.Screen name='Cadastro' component={Cadastro}/>
      </Stack.Navigator>
    </NavigationContainer> 
  )
}