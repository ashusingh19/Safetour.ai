import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import SplashScreen from "../screens/SplashScreen";
import OnboardingScreen from "../screens/OnboardingScreen";
import LoginScreen from "../screens/LoginScreen";
import SignupScreen from "../screens/SignupScreen";
import PlanTripScreen from "../screens/PlanTripScreen";
import MainTabs from "./MainTabs";
import TripDetailScreen from "../screens/TripDetailScreen";
import HotelDetailsScreen from "../screens/HotelDetailsScreen";

const Stack = createNativeStackNavigator();

const AppNavigator = ()=> {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="TripDetail" component={TripDetailScreen}/>
        <Stack.Screen name="HotelDetails" component={HotelDetailsScreen}/>

        <Stack.Screen
          name="PlanTrip"
          component={PlanTripScreen}
          options={{ headerShown: true, title: "Plan Trip" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
export default  AppNavigator