import React from "react";
import { View, Text, ImageBackground, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import styles from "./Onboarding4Style";

export default function Onboarding4({ navigation }) {
  return (
    <ImageBackground
      source={require("../../assets/background.png")}
      style={styles.background}
      resizeMode="cover"
    >
      {/* BOTTOM TEXT */}
      <View style={styles.bottomContainer}>
        <Text style={styles.tagline}>Welcome to</Text>
        <Text style={styles.taglines}>SPEEDY CHOW</Text>

        {/* Bottom Slider Bar */}
        <View style={styles.bottomBar} />
      </View>

      {/* 👉 Right Arrow Button */}
      <TouchableOpacity
        style={styles.nextButton}
        onPress={() => navigation.navigate("Introduce")}
      >
        <MaterialIcons name="arrow-forward-ios" size={26} color="#fff" />
      </TouchableOpacity>
    </ImageBackground>
  );
}
