import {View, Text} from 'react-native'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator , screenOptions} from '@react-navigation/native-stack'
import {Main, Login, Cadastro} from '@screens'
import { supabase } from './src/services/supabaseClient'
import { useEffect, useState } from 'react'
import DrawerMenu from './src/screens/navigation/DrawerMenu'
import { OsInfo } from './src/screens/OsInfo'
import { OsData } from './src/screens/OsData'
import CameraScreen from './src/screens/CameraScreen'
import { AuthProvider } from './src/contexts/AuthContext'


const Stack =  createNativeStackNavigator();

export default function App(){
  const [session, setSession] = useState(null);


  useEffect(()=>{
    const loadSession = async ()=>{
    const { data } = await supabase.auth.getSession();
    setSession(data.session)
    }

    const {data: listener} = supabase.auth.onAuthStateChange((_event, session)=>{
      setSession(session)
    })

    return()=>listener.subscription.unsubscribe()
},[])
  return(
    <AuthProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {session ? (
      <>
        <Stack.Screen name="Drawer" component={DrawerMenu} />
        <Stack.Screen name="OsInfo" component={OsInfo} />
        <Stack.Screen name="OsData" component={OsData}/>
        <Stack.Screen name="Camera" component={CameraScreen}/>
      </>
    ) : (
      <>
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Cadastro" component={Cadastro} />
      </>
    )}
        </Stack.Navigator>
      </NavigationContainer> 
    </AuthProvider>
  )
}