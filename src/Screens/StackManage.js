import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NavigationContainer } from '@react-navigation/native';
import ListScreen from './ListScreen';
import AddEditScreen from './AddScreen';


const Stack = createNativeStackNavigator();
const StackManage = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator >
                <Stack.Screen name='ListScreen' component={ListScreen} />
                <Stack.Screen name='AddEditScreen' component={AddEditScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default StackManage