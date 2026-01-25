import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { View , Text, Pressable, StyleSheet, ScrollView, TouchableOpacity} from 'react-native'

export const OsInfo = () => {
  const navigation = useNavigation();
  return (
    <View style={{flex:1}}>
      <Text style={styles.Titulo}>
          OS: {1234}
      </Text>
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        <Pressable style={styles.selector} onPress={()=>navigation.navigate('OsData',{tipo:'InspVisual'})}>
            <Text>Inspeção Visual</Text>
        </Pressable>
        <Pressable style={styles.selector} onPress={()=>navigation.navigate('OsData',{tipo:'EnElIni'})}>
            <Text>Ensaios Elétricos</Text>
        </Pressable>
        <Pressable style={styles.selector} onPress={()=>navigation.navigate('OsData',{tipo:'EnMec'})}>
            <Text>Ensaios Mecânicos</Text>
        </Pressable>
        <Pressable style={styles.selector} onPress={()=>navigation.navigate('OsData',{tipo:'Rel'})}>
            <Text>Relatório</Text>
        </Pressable>
        <Pressable style={styles.selector} onPress={()=>navigation.navigate('OsData',{tipo:'Orc'})}>
            <Text>Orçamento</Text>
        </Pressable>
        <Pressable style={styles.selector} onPress={()=>navigation.navigate('OsData',{tipo:'Compras'})}>
            <Text>Compras</Text>
        </Pressable>
        <Pressable style={styles.selector} onPress={()=>navigation.navigate('OsData',{tipo:'RelBob'})}>
            <Text>Relatório de Bobinagem</Text>
        </Pressable>

        <Pressable style={styles.selector} onPress={()=>navigation.navigate('OsData',{tipo:'RelMont'})}>
            <Text>Relatório de Montagem</Text>
        </Pressable>
        <Pressable style={styles.selector} onPress={()=>navigation.navigate('OsData',{tipo:'EnElFin'})}>
            <Text>Ensaios Elétricos finais</Text>
        </Pressable>
        <Pressable style={styles.selector} onPress={()=>navigation.navigate('OsData',{tipo:'RelPin'})}>
            <Text>Relatório de Pintura</Text>
        </Pressable>
      </ScrollView>
      <View style={styles.footer}>
        <TouchableOpacity style={styles.finalizar}>
          <Text style={{color:'#fff'}}>
            Marcar como Entregue
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}
const styles = StyleSheet.create({
  container:{
    // backgroundColor:'#2578c1ff',    
  },
  scrollContent:{
    // flexGrow: 1,
    alignItems:'center',
    justifyContent: 'space-around',
    gap: 12
  },
  selector:{
    height:90,
    width:300,
    borderWidth:2,
    borderRadius:15,
    alignItems:'center',
    justifyContent:'center',
    marginTop:10,
    marginBottom:10
  },
  Titulo:{
    color:'#fff',
    backgroundColor: '#0e2e79',
    flexGrow:1,
    width:'100%',
    paddingTop:60,
    paddingLeft:30,
    paddingBottom:20,
    fontSize:25,
    fontWeight:'bold'
  },
  footer:{
    height:120,
    backgroundColor: '#0e2e79',
    flexShrink:0,
    alignItems:'center',
    
  },
  finalizar:{
    height:40,
    width:200,
    backgroundColor:'orange',
    marginTop:20,
    borderRadius:5
  }
})