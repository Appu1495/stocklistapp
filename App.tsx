// In App.js in a new project

import * as React from 'react';
import { View, Text } from 'react-native';
import { createStaticNavigation, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from './src/naviation/Home';
import Setting from './src/naviation/Setting';
import { Provider } from 'react-redux';
import { store ,persistor } from './src/redux/store';
import { PersistGate } from 'redux-persist/integration/react';
import { ActivityIndicator } from 'react-native';


const Stack= createNativeStackNavigator()
const App = () =>{

  return(
    <NavigationContainer >
      <Provider store={store}>

      <PersistGate loading={<ActivityIndicator />} persistor={persistor}>

      <Stack.Navigator initialRouteName='Home' screenOptions={{headerShown:false}} >
        <Stack.Screen name='Home' component={Home}></Stack.Screen>
        <Stack.Screen name='Setting' component={Setting}></Stack.Screen>
      </Stack.Navigator>
      </PersistGate>

      </Provider>
    </NavigationContainer>
  )
}

export  default App