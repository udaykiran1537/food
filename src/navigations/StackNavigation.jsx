import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import Home from '../screens/Home';
import Settings from '../screens/Settings';
import { Image } from 'react-native';
import Login from '../screens/Login';
import Splash from '../screens/Splash';
import RestaurantDetails from '../screens/RestaurantDetails';
import Cart from '../screens/Cart';
import BottomTabs from './BottomTabs';
import Liked from '../screens/Liked';
import Payment from '../screens/Payment'


import { useNavigation } from '@react-navigation/native';
import DrawerNavigation from './DrawerNavigation';
import Maps from '../screens/Maps';

 
const Stack = createStackNavigator();
 


const StackNavigation = () => {
  return (
    <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={Splash} />
      
      <Stack.Screen name="Login"  component={Login}/>
      <Stack.Screen name="BottomTabs" component={BottomTabs} />
      

      <Stack.Screen name="Cart" component={Cart} />
      <Stack.Screen name="RestaurantDetails" component={RestaurantDetails}/>
      <Stack.Screen name="Maps" component={Maps}/>
      <Stack.Screen name="Liked" component={Liked}/>
      <Stack.Screen name="Payment" component={Payment}/>
      <Stack.Screen name="Home" component={Home}/>
      

      <Stack.Screen name="Drawer" component={DrawerNavigation} />
      
    </Stack.Navigator>
  );
}

export default StackNavigation;
