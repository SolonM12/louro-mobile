import React from 'react';
import { View, Image, Text, StyleSheet, ScrollView } from 'react-native';
import { Card } from '../components/Card';
import { AddButton } from '../components/AddButton';
import AsyncStorage from '@react-native-async-storage/async-storage';

AsyncStorage.getItem('@supabase.auth.token').then(console.log);

function Main() {
  return (
    <View style={styles.container}>
      {/* Cabeçalho */}
      <View style={styles.cabecalho}>
        <Image
          style={styles.image}
          source={require('../../assets/images/Logo-branca.png')}
        />
      </View>

      {/* Corpo com rolagem */}
      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.scrollContent}
      >
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
      </ScrollView>
        <AddButton />

      {/* Navegação */}
      <View style={styles.navigation}></View>
    </View>
  );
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
  },
  image: {
    height: 60,
    width: 60,
  },
  body: {
    backgroundColor: 'red',
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    paddingBottom: 13, // pra não ficar escondido atrás da navigation
  },
  navigation: {
    backgroundColor: 'green',
    height: 115, // altura fixa em vez de flex
  },
});

export default Main;
