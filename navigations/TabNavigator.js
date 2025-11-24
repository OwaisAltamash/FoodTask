import React, { useRef } from "react";
import {
  View,
  TouchableOpacity,
  Text,
  Animated,
  StyleSheet,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import LottieView from "lottie-react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";

import HomeScreen from "../screens/homescreen/HomeScreen"
import Restaurant from "../screens/restaurant/Restaurent"
import Order from "../screens/order/Order"
import Reward from "../screens/reward/Reward";

const Tab = createBottomTabNavigator();

const CustomTabBar = ({ state, descriptors, navigation }) => {
  const animationRef = useRef([]);

  const handlePress = (index, route) => {
    navigation.navigate(route.name);

    if (animationRef.current[index]) {
      animationRef.current[index].play();
    }
  };

  return (
    <LinearGradient
      colors={["#FFA500", "#FFFFFF"]}
      start={{ x: 0, y: 1 }}
      end={{ x: 1, y: 0 }}
      style={styles.tabBarContainer}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;

        return (
          <TouchableOpacity
            key={route.key}
            onPress={() => handlePress(index, route)}
            style={styles.tabButton}
          >
            <View style={isFocused ? styles.activeTab : styles.inactiveTab}>
              {isFocused && (
                <LottieView
                  ref={(el) => (animationRef.current[index] = el)}
                  source={require("../assets/CircleAnimation.json")}
                  autoPlay
                  loop
                  style={styles.lottie}
                />
              )}
              {options.tabBarIcon({
                color: isFocused ? "#E84C4F" : "fff",
                size: 26,
              })}
            </View>
            <Text
              style={{
                color: "red",
                fontSize: 11,
                marginTop: 5,
                fontWeight: "bold",
              }}
            >
              {route.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </LinearGradient>
  );
};

const TabNavigator = () => {
  const navigation = useNavigation();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: route.name !== "Home",
        headerTitle: "Spot2Delivery",
        headerTintColor: "#fff",
        headerTitleAlign: "center",
        headerBackground: () => (
          <LinearGradient
            colors={["#FFB347", "#FFCC33"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ flex: 1 }}
          />
        ),
        headerTitleStyle: {
          fontSize: 20,
          fontWeight: "bold",
          color: "fff",
          letterSpacing: 1,
        },
        headerLeft: ({ canGoBack }) =>
          canGoBack && (
            <Ionicons
              name="arrow-back"
              size={24}
              color="#fff"
              style={{ marginLeft: 15 }}
              onPress={() => navigation.goBack()}
            />
          ),
        tabBarActiveTintColor: "#E84C4F",
        tabBarInactiveTintColor: "#999",
        tabBarStyle: {
          backgroundColor: "transparent",
          height: 65,
          borderTopLeftRadius: 25,
          borderTopRightRadius: 25,
          position: "absolute",
        },
      })}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="shield-home"
              size={size}
              color="purple"
            />
          ),
        }}
      />

      <Tab.Screen
        name="Restaurent"
        component={Restaurant}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="food" size={size} color="red" />
          ),
        }}
      />

      <Tab.Screen
        name="Order"
        component={Order}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="receipt" size={size} color="red" />
          ),
        }}
      />

      <Tab.Screen
        name="Rewards"
        component={Reward}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="gift" size={size} color="red" />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBarContainer: {
    flexDirection: "row",
    height: 65,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    overflow: "visible",
    backgroundColor: "transparent",
  },
  tabButton: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  activeTab: {
    position: "absolute",
    top: -20,
    backgroundColor: "#FFF",
    borderRadius: 30,
    padding: 10,
    elevation: 5,
    zIndex: 1,
  },
  inactiveTab: {
    justifyContent: "center",
    alignItems: "center",
  },
  lottie: {
    width: 50,
    height: 50,
    position: "absolute",
  },
});

export default TabNavigator;