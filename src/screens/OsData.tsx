import React from 'react'
import { View, Text} from 'react-native'
import { RegisterButton } from '../components/RegisterButton';
export function OsData({route}) {
    const { tipo } = route.params ?? {};
    if(tipo =='Compras'){
      return(
        <View style={{backgroundColor:'red', width:'100%', height:50}}>

        </View>
      )
    }
    else if(tipo =='EnElIni'){}
    else if(tipo =='EnMec'){}
    else if(tipo =='Rel'){}
    else if(tipo =='Orc'){}
    else if(tipo =='Compras'){}
    else if(tipo =='RelBob'){}
    else if(tipo =='RelMont'){}
    else if(tipo =='EnElFin'){}
    else if(tipo =='RelPin'){}
  return (
    <View>
        <Text>{tipo}</Text>
        <RegisterButton Props={tipo} />
    </View>
    )
}
