import { View, Text, Image } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import Home from '../screens/App/Home';
import { IMAGES } from '../utils/utils';
import Profile from '../screens/App/Profile';
import About from '../screens/App/About';
import Faq from '../screens/App/Faq';


const Tab = createBottomTabNavigator();


const TabNavigator = () => {
    return (
        <Tab.Navigator

            initialRouteName='Search'
            screenOptions={{
                tabBarShowLabel: true,
                headerShown: false,
                tabBarActiveTintColor: '#1D4A98'
            }}

        >
            <Tab.Screen
                name="Search"
                component={Home}
                options={{
                    tabBarLabel: 'Search',
                    tabBarHideOnKeyboard: true,
                    tabBarIcon: ({ color, size }) => (
                        <Image
                            source={IMAGES.search}
                            style={{ width: 20, height: 20, tintColor: color }}
                            resizeMode="contain"
                        />
                    ),
                }}
            />

            <Tab.Screen name="Profile" component={Profile} options={{
                tabBarHideOnKeyboard: true,
                tabBarIcon: ({ color, size }) => (
                    <Image
                        source={IMAGES.profile}
                        style={{ width: 20, height: 20, tintColor: color }}
                        resizeMode="contain"
                    />
                ),
            }} />
            <Tab.Screen name="About Us" component={About} options={{
                tabBarLabel: 'About Us',
                tabBarHideOnKeyboard: true,
                tabBarIcon: ({ color, size }) => (
                    <Image
                        source={IMAGES.about}
                        style={{ width: 20, height: 20, tintColor: color }}
                        resizeMode="contain"
                    />
                ),
            }} />
            <Tab.Screen name="Faq" component={Faq} options={{
                tabBarHideOnKeyboard: true,
                tabBarIcon: ({ color, size }) => (
                    <Image
                        source={IMAGES.faq}
                        style={{ width: 20, height: 20, tintColor: color }}
                        resizeMode="contain"
                    />
                ),
            }} />

        </Tab.Navigator>
    )
}

export default TabNavigator