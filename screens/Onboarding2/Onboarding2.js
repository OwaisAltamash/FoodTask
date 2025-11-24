import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import styles from "./Onboarding2Style";

const Onboarding2 = ({ navigation }) => {
  return (
    <View style={styles.container}>
      {/* Center Logo */}
      <Image
        source={require("../../assets/AppLogo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Text */}
      <Text style={styles.title}>As fast as lightning,</Text>
      <Text style={styles.title}>as delicious as thunder!</Text>

      {/* Right Arrow Button */}
      <TouchableOpacity
        style={styles.nextButton}
        onPress={() => navigation.navigate("Onboarding3")}
      >
        <MaterialIcons name="arrow-forward-ios" size={26} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

export default Onboarding2;
