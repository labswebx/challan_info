import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {LoginScreen, HomeScreen} from '../screens';

export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{headerShown: false}} 
        />
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{title: 'Dashboard', headerBackVisible: false, headerTitleAlign: 'center'}} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;