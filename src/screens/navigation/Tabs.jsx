import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import React from 'react'
import Main from '../Main'
import Perfil from '../(tabs)/Perfil'
import { Ionicons } from "@expo/vector-icons";
import { Relatorios } from '../(tabs)/Relatorios';

const Tab = createBottomTabNavigator()

export default function Tabs() {
  return (
        <Tab.Navigator screenOptions={{
           headerShown: false,
           tabBarStyle:{
            backgroundColor:'#0e2e79',
            height:110,
            justifyContent:'center'
           }
        }} >
            <Tab.Screen name='Main' component={Main} options={{
              tabBarIcon:()=> <Ionicons name='home' size={25} color={'#fff'} />

            }} />
            <Tab.Screen name='Histórico ' component={Relatorios} options={{
              tabBarIcon:()=> <Ionicons name='reader' size={25} color={'#fff'} />

            }} />
            <Tab.Screen name='Perfil' component={Perfil} options={{
              tabBarIcon:()=> <Ionicons name='person' size={25} color={'#fff'} />

            }} />
        </Tab.Navigator>
  )
}