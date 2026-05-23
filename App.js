import React from 'react';
import Principal from './src/screen/Principal';
import Tela1 from './src/screen/Tela1';
import Tela2 from './src/screen/Tela2';
import Tela3 from './src/screen/Tela3';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

export default function App() {
  const Stack = createNativeStackNavigator();
  return(
   <NavigationContainer>
    <Stack.Navigator initialRouteName='Principal'>
      <Stack.Screen name='Principal' component={Principal}/>
      <Stack.Screen name='Tela1' component={Tela1}/>
      <Stack.Screen name='Tela2' component={Tela2}/>
      <Stack.Screen name='Tela3' component={Tela3}/>
    </Stack.Navigator>
   </NavigationContainer>
  );
}