import React from 'react';
import { StyleSheet, View, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { TravelProvider } from './context/TravelContext';
import Home from './component/Home';
import Destiny from './component/Destiny';
import Hospedation from './component/Hospedation';
import Budget from './component/Budget';
import Preference from './component/Preference';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <TravelProvider>
        <NavigationContainer>
          <StatusBar style="dark" />
          <Tab.Navigator
            screenOptions={({ route }) => ({
              tabBarIcon: ({ focused, color, size }) => {
                let iconName: keyof typeof Ionicons.glyphMap = 'home';

                if (route.name === 'Home') {
                  iconName = focused ? 'home' : 'home-outline';
                } else if (route.name === 'Destinos') {
                  iconName = focused ? 'map' : 'map-outline';
                } else if (route.name === 'Hospedagem') {
                  iconName = focused ? 'bed' : 'bed-outline';
                } else if (route.name === 'Orçamento') {
                  iconName = focused ? 'cash' : 'cash-outline';
                } else if (route.name === 'Preferências') {
                  iconName = focused ? 'options' : 'options-outline';
                }

                return <Ionicons name={iconName} size={22} color={color} />;
              },
              tabBarActiveTintColor: '#3B82F6',
              tabBarInactiveTintColor: '#9CA3AF',
              tabBarStyle: styles.tabBar,
              tabBarLabelStyle: styles.tabBarLabel,
              headerShown: false,
              tabBarHideOnKeyboard: true,
            })}
          >
            <Tab.Screen name="Home" component={Home} />
            <Tab.Screen name="Destinos" component={Destiny} />
            <Tab.Screen name="Hospedagem" component={Hospedation} />
            <Tab.Screen name="Orçamento" component={Budget} />
            <Tab.Screen name="Preferências" component={Preference} />
          </Tab.Navigator>
        </NavigationContainer>
      </TravelProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#ffffff',
    borderTopWidth: 0,
    height: Platform.OS === 'ios' ? 88 : 65,
    paddingBottom: Platform.OS === 'ios' ? 28 : 10,
    paddingTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 8,
  },
  tabBarLabel: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
});
