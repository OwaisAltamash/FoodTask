import React, { useEffect } from "react";
import { View, ImageBackground } from "react-native";
import styles from "./Onboarding1Style";

const Onboarding1 = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate("Onboarding2");
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.indicator} />
    </View>
  );
};

export default Onboarding1;
