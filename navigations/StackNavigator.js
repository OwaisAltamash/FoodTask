import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { View, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialIcons } from "@expo/vector-icons";
import Onboarding1 from "../screens/Onboarding1/Onboarding1";
import Onboarding2 from "../screens/Onboarding2/Onboarding2";
import Onboarding3 from "../screens/Onboarding3/Onboarding3";
import Onboarding4 from "../screens/Onboarding4/Onboarding4";
import Introduce from "../screens/Introduce/Introduce";
import Login from "../screens/Login/Login";
import Registration from "../screens/registration/Registration";
import OtpScreen from "../screens/OtpScreen/OtpScreen";
import ProfileSet from "../components/ProfileSet/ProfileSet";
import FaceDetectionScreen from "../components/FaceDetection/FaceDetectionScreen";
import Finger from "../components/Finger/Finger";
import PinScreen from "../components/PinScreen/PinScreen";
import Cart from "../components/Cart/Cart";
// import HomeScreen from "../screens/homescreen/HomeScreen";

import TabNavigator from "./TabNavigator";

import { Dimensions, Text } from "react-native";

const Stack = createStackNavigator();
const screenHeight = Dimensions.get("window").height;

const StackNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="HomeScreen">
      <Stack.Screen
        name="Onboarding1"
        component={Onboarding1}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Onboarding2"
        component={Onboarding2}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Onboarding3"
        component={Onboarding3}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Onboarding4"
        component={Onboarding4}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Introduce"
        component={Introduce}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Login"
        component={Login}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Registration"
        component={Registration}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="OtpScreen"
        component={OtpScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="ProfileSet"
        component={ProfileSet}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="FaceDetectionScreen"
        component={FaceDetectionScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Finger"
        component={Finger}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="PinScreen"
        component={PinScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="HomeScreen"
        component={TabNavigator}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Cart"
        component={Cart}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default StackNavigator;
