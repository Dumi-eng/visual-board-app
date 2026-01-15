import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import GoalsScreen from '../screens/GoalsScreen';
import PlanScreen from '../screens/PlanScreen';
import TrackerScreen from '../screens/TrackerScreen';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Tab.Navigator
                screenOptions={({ route }) => ({
                    headerShown: false,
                    tabBarIcon: ({ focused, color, size }) => {
                        let iconName;

                        if (route.name === 'Home') {
                            iconName = focused ? 'home' : 'home-outline';
                        } else if (route.name === 'Goals') {
                            iconName = focused ? 'trophy' : 'trophy-outline';
                        } else if (route.name === 'Plan') {
                            iconName = focused ? 'calendar' : 'calendar-outline';
                        } else if (route.name === 'Tracker') {
                            iconName = focused ? 'stats-chart' : 'stats-chart-outline';
                        }

                        return <Ionicons name={iconName} size={size} color={color} />;
                    },
                    tabBarActiveTintColor: '#4A90E2',
                    tabBarInactiveTintColor: 'gray',
                    tabBarStyle: {
                        paddingBottom: 5,
                        paddingTop: 5,
                        height: 60,
                    },
                })}
            >
                <Tab.Screen name="Home" component={HomeScreen} />
                <Tab.Screen name="Goals" component={GoalsScreen} />
                <Tab.Screen name="Plan" component={PlanScreen} />
                <Tab.Screen name="Tracker" component={TrackerScreen} />
            </Tab.Navigator>
        </NavigationContainer>
    );
}
