import React from 'react'
import { View, Text, StyleSheet, FlatList} from 'react-native'


export const TableOrcamento = ({Lista}) => {
  return (
    <View style={styles.container}> 
        <Text style={styles.header}>ID    | Descrição  |  Categoria  | Quantidade </Text>
        <FlatList
        data={Lista}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.linha}>
            <Text>{item.id}</Text>
            <Text>{item.desc}</Text>
            <Text>{item.categ}</Text>
            <Text>{item.quant}</Text>
          </View>
        )}
      />
    </View>
  )
}

const styles =  StyleSheet.create(
    {
        container:{
            width:350,
            height:550,
            justifyContent:'space-between',
            backgroundColor:'green',
            borderRadius:10
        },
        header:{
            width:'100%',
            height:50,
            backgroundColor:'lightblue',
            marginTop:10

        },
        linha:{
            flexDirection:'row',
            alignItems:'center',
            justifyContent:'space-between',
            borderColor:'#000',
            borderWidth:0.5,

        }
    }
)