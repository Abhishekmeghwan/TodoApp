import { View, Text } from 'react-native'
import React from 'react'
import StackManage from './src/Screens/StackManage'
//import ListScreen from './src/Screens/ListScreen'

const App = () => {
  return (
    <View style={{ flex: 1 }}>
      <StackManage />
    </View>
  )
}

export default App