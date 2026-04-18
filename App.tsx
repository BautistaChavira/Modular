import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useWindowDimensions } from 'react-native';
import { Colors, ThemeSpacing } from './src/utils/theme';
import { useResponsiveDimensions } from './src/utils/responsive';
import Login from './src/Login';
import Home from './src/Home';
import Buscar from './src/Buscar';
import Chat from './src/Chat';
import Perfil from './src/Perfil';
import MisMascotas from './src/MisMascotas';

const Tab = createBottomTabNavigator();

export default function App() {
  const [user, setUser] = useState<any>(null);
  const { isTablet } = useResponsiveDimensions();
  const { width } = useWindowDimensions();

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: any;

            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Buscar') {
              iconName = focused ? 'search' : 'search-outline';
            } else if (route.name === 'Chat') {
              iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
            } else if (route.name === 'MisMascotas') {
              iconName = focused ? 'paw' : 'paw-outline';
            } else if (route.name === 'Perfil') {
              iconName = focused ? 'person' : 'person-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: Colors.primary,
          tabBarInactiveTintColor: Colors.textLight,
          tabBarStyle: {
            backgroundColor: Colors.background,
            borderTopColor: Colors.border,
            borderTopWidth: 1,
            paddingBottom: ThemeSpacing.sm,
            paddingTop: ThemeSpacing.sm,
            height: isTablet ? 70 : 60,
          },
          headerStyle: {
            backgroundColor: Colors.primary,
            elevation: 3,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.25,
          },
          headerTintColor: Colors.textOnPrimary,
          headerTitleStyle: {
            fontWeight: '700',
            fontSize: isTablet ? 20 : 18,
          },
        })}
      >
        <Tab.Screen 
          name="Home" 
          children={() => <Home user={user} />}
          options={{ title: 'Home' }}
        />
        <Tab.Screen 
          name="Buscar" 
          children={() => <Buscar user={user} />}
          options={{ title: 'Buscar Amigos' }}
        />
        <Tab.Screen 
          name="Chat" 
          children={() => <Chat user={user} />}
          options={{ title: 'Chat' }}
        />
        <Tab.Screen 
          name="MisMascotas" 
          children={() => <MisMascotas user={user} />}
          options={{ title: 'Mis Mascotas' }}
        />
        <Tab.Screen 
          name="Perfil" 
          children={() => <Perfil user={user} />}
          options={{ title: 'Perfil' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
