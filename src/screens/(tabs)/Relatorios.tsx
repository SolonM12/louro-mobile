import React from 'react'
import { View , Text, FlatList, ScrollView} from 'react-native'
import { HistoryLogs } from '../../components/HistoryLogs'

export const Relatorios = () => {
  return (
    <ScrollView style={{height:'100%'}} contentContainerStyle={{alignItems:'center'}}>
      <HistoryLogs/>
      <HistoryLogs/>
      <HistoryLogs/>
      <HistoryLogs/>
      <HistoryLogs/>
      <HistoryLogs/>
      <HistoryLogs/>
      <HistoryLogs/>
      <HistoryLogs/>
      <HistoryLogs/>
      <HistoryLogs/>
      <HistoryLogs/>
    </ScrollView>
  )
}
