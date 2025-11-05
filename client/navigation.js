import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

import { View, Text } from 'react-native'
import React from 'react'
import HomeScreen from './screens/HomeScreen';
import RestuarantScreen from './screens/RestaurantScreen';
import CartScreen from './screens/CartScreen';
import { StackScreen } from 'react-native-screens';
import OrderPrepairingScreen from './screens/OrderPrepairingScreen';
import DeliveryScreen from './screens/DeliveryScreen';
export default function Navigation() {
    return (
        <NavigationContainer >
            <Stack.Navigator
                screenOptions={{ headerShown: false }}
                initialRouteName="Home">
                <Stack.Screen
                    name="Home"
                    component={HomeScreen}
                />
                <Stack.Screen
                    name="Restaurant"
                    component={RestuarantScreen}
                />
                <Stack.Screen
                    name="Cart"
                    component={CartScreen}
                    options={{
                        
                        animation: 'slide_from_bottom',
                    }}
                />
                <Stack.Screen
                    name="OrderPrepairing"
                    component={OrderPrepairingScreen}
                    options={{
                        
                        animation: 'slide_from_bottom',
                    }}
                />
                <Stack.Screen
                    name="Delivery"
                    component={DeliveryScreen
                    }
                    options={{
                        
                        animation: 'slide_from_bottom',
                    }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    )
}