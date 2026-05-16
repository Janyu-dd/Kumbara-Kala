import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { View, Text, StyleSheet } from 'react-native';

import HomeScreen from '../screens/HomeScreen';
import CatalogScreen from '../screens/CatalogScreen';
import StoryCardScreen from '../screens/StoryCardScreen';
import ArtisanScreen from '../screens/ArtisanScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import COLORS from '../theme/colors';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function TabLabel({ label, focused }) {
  return (
    <Text style={{ color: focused ? COLORS.primary : COLORS.textMuted, fontSize: 10, fontWeight: '600', marginBottom: 2 }}>
      {label}
    </Text>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: COLORS.tabBar,
          borderTopColor: COLORS.border,
          borderTopWidth: 1,
          paddingTop: 6,
          height: 62,
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textMuted,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: ({ focused }) => <TabLabel label="Home" focused={focused} />,
          tabBarIcon: ({ focused, size }) => (
            <Ionicons name={focused ? 'home' : 'home-outline'} size={size} color={focused ? COLORS.primary : COLORS.textMuted} />
          ),
        }}
      />
      <Tab.Screen
        name="Catalog"
        component={CatalogScreen}
        options={{
          tabBarLabel: ({ focused }) => <TabLabel label="Catalog" focused={focused} />,
          tabBarIcon: ({ focused, size }) => (
            <Ionicons name={focused ? 'grid' : 'grid-outline'} size={size} color={focused ? COLORS.primary : COLORS.textMuted} />
          ),
        }}
      />
      <Tab.Screen
        name="StoryCard"
        component={StoryCardScreen}
        options={{
          tabBarLabel: ({ focused }) => <TabLabel label="Story Card" focused={focused} />,
          tabBarIcon: ({ focused, size }) => (
            <View style={focused ? styles.activeTab : styles.inactiveTab}>
              <Ionicons name="sparkles" size={focused ? 22 : size} color={focused ? COLORS.white : COLORS.textMuted} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Artisans"
        component={ArtisanScreen}
        options={{
          tabBarLabel: ({ focused }) => <TabLabel label="Artisans" focused={focused} />,
          tabBarIcon: ({ focused, size }) => (
            <Ionicons name={focused ? 'people' : 'people-outline'} size={size} color={focused ? COLORS.primary : COLORS.textMuted} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{ animation: 'slide_from_bottom' }}
      />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  activeTab: {
    backgroundColor: COLORS.primary,
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -10,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 8,
  },
  inactiveTab: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
