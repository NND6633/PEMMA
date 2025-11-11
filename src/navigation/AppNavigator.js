import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import BottomTabNavigator from './BottomTabNavigator';
import SessionFormScreen from '../features/SessionFormScreen';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {/* Nhóm màn hình Tab chính */}
        <Stack.Screen 
          name="MainTabs" 
          component={BottomTabNavigator} 
          options={{ headerShown: false }} 
        />
        {/* Màn hình Form (Q2) được mở dạng Modal */}
        <Stack.Screen 
          name="SessionForm" 
          component={SessionFormScreen} 
          options={{ presentation: 'modal', title: 'Add/Edit Session' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}