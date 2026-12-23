import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { colors } from '../styles/global';

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: colors.background,
                    borderTopColor: colors.surface,
                },
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textSecondary,
            }}
        >
            <Tabs.Screen
                name='index'
                options={{
                    title: 'Home',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name='home' size={size} color={color} />
                    ),     
                }}
            />
            <Tabs.Screen
                name='addMeals'
                options={{
                    title: 'Add Meal',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name='add-circle' size={size} color={color} />
                    ),
                }}
            />

            <Tabs.Screen
                name='meals'
                options={{
                    title: 'All Meal',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name='list' size={size} color={color} />
                    ),
                }}

            />

            <Tabs.Screen
                name='settings'
                options={{
                    title: 'Settings',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name='settings' size = {size} color={color}/>
                    )
                }}
            
            />
        </Tabs>
    )
}