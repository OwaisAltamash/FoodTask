import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import styles from "./Onboarding3Style";

export default function Onboarding3({ navigation }) {
  return (
    <View style={styles.container}>
      {/* LOGO */}
      <Image
        source={require("../../assets/AppLogo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* APP NAME */}
      <Text style={styles.title}>SPEEDY CHOW</Text>

      {/* VERSION */}
      <Text style={styles.version}>Version 2.1.0</Text>

      {/* TAGLINE */}
      <View style={styles.bottomContainer}>
        <Text style={styles.tagline}>As fast as lightning,</Text>
        <Text style={styles.tagline}>as delicious as thunder!</Text>

        {/* Bottom bar */}
        <View style={styles.bottomBar} />
      </View>

      {/* 👉 Right Arrow Button */}
      <TouchableOpacity
        style={styles.nextButton}
        onPress={() => navigation.navigate("Onboarding4")}
      >
        <MaterialIcons name="arrow-forward-ios" size={26} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}
