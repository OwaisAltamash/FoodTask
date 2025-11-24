import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Keyboard,
  TouchableWithoutFeedback,
  SafeAreaView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import PinScreenStyle from "./PinScreenStyle";

const PinScreen = () => {
  const navigation = useNavigation();
  const [pin, setPin] = useState(["", "", "", ""]);
  const [isFocused, setIsFocused] = useState(false);
  const inputsRef = useRef([]);

  useEffect(() => {
    // Auto-focus the first input when component mounts
    const timer = setTimeout(() => {
      inputsRef.current[0]?.focus();
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const handlePinChange = (text, index) => {
    // Only allow numbers
    const numericText = text.replace(/[^0-9]/g, "");
    const newPin = [...pin];
    newPin[index] = numericText;
    setPin(newPin);

    // Move to next input
    if (numericText && index < 3) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const onKeyPress = (e, index) => {
    if (e.nativeEvent.key === "Backspace" && !pin[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleContinue = () => {
    const pinValue = pin.join("");

    if (pinValue.length === 4) {
      console.log("PIN entered:", pinValue);
    //   Alert.alert("Success", "PIN has been set successfully!");
      navigation.navigate("HomeScreen");
    } else {
      Alert.alert("Incomplete PIN", "Please enter a 4-digit PIN.");
    }
  };

  const handleSkip = () => {
    Alert.alert(
      "Skip PIN Setup",
      "Are you sure you want to skip PIN setup? Your account will be less secure.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Skip",
          onPress: () => navigation.navigate("HomeScreen"),
        },
      ]
    );
  };

  const dismissKeyboard = () => {
    Keyboard.dismiss();
  };

  const isContinueDisabled = pin.some((digit) => digit === "");

  return (
    <TouchableWithoutFeedback onPress={dismissKeyboard}>
      <SafeAreaView style={PinScreenStyle.safe}>
        <View style={PinScreenStyle.container}>
          {/* Header */}
          <View style={PinScreenStyle.header}>
            <TouchableOpacity
              style={PinScreenStyle.backButton}
              onPress={() => navigation.goBack()}
              activeOpacity={0.7}
            >
              <Text style={PinScreenStyle.backArrow}>‹</Text>
            </TouchableOpacity>
            <Text style={PinScreenStyle.title}>PIN Security</Text>
            <View style={PinScreenStyle.placeholder} />
          </View>

          {/* Illustration/Icon */}
          <View style={PinScreenStyle.iconContainer}>
            <Text style={PinScreenStyle.icon}>🔒</Text>
          </View>

          {/* Subtitle */}
          <Text style={PinScreenStyle.subtitle}>
            Protect your account with a secure PIN
          </Text>

          {/* PIN Inputs */}
          <View style={PinScreenStyle.pinContainer}>
            {pin.map((digit, idx) => (
              <TextInput
                key={idx}
                ref={(ref) => (inputsRef.current[idx] = ref)}
                style={[
                  PinScreenStyle.pinInput,
                  digit && PinScreenStyle.pinInputFilled,
                  isFocused &&
                    idx === pin.findIndex((c) => c === "") &&
                    PinScreenStyle.pinInputFocused,
                ]}
                keyboardType="number-pad"
                maxLength={1}
                value={digit}
                onChangeText={(text) => handlePinChange(text, idx)}
                onKeyPress={(e) => onKeyPress(e, idx)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                textAlign="center"
                selectionColor="#2563EB"
              />
            ))}
          </View>

          {/* Status Indicators */}
          <View style={PinScreenStyle.statusContainer}>
            <View style={PinScreenStyle.statusItem}>
              <View
                style={[
                  PinScreenStyle.statusIndicator,
                  pin.some((digit) => digit !== "") &&
                    PinScreenStyle.statusIndicatorActive,
                ]}
              >
                <Text style={PinScreenStyle.statusNumber}>1</Text>
              </View>
              <View style={PinScreenStyle.statusTextContainer}>
                <Text style={PinScreenStyle.statusTitle}>PIN Entry</Text>
                <Text style={PinScreenStyle.statusDescription}>
                  {pin.every((digit) => digit !== "")
                    ? "4-digit PIN entered successfully"
                    : `Enter ${
                        4 - pin.filter((digit) => digit !== "").length
                      } more digit${
                        4 - pin.filter((digit) => digit !== "").length !== 1
                          ? "s"
                          : ""
                      }`}
                </Text>
              </View>
            </View>

            <View style={PinScreenStyle.statusDivider} />

            <View style={PinScreenStyle.statusItem}>
              <View
                style={[
                  PinScreenStyle.statusIndicator,
                  pin.every((digit) => digit !== "") &&
                    PinScreenStyle.statusIndicatorActive,
                ]}
              >
                <Text style={PinScreenStyle.statusNumber}>2</Text>
              </View>
              <View style={PinScreenStyle.statusTextContainer}>
                <Text style={PinScreenStyle.statusTitle}>Verification</Text>
                <Text style={PinScreenStyle.statusDescription}>
                  {pin.every((digit) => digit !== "")
                    ? "Ready to secure your account"
                    : "Complete PIN entry to continue"}
                </Text>
              </View>
            </View>
          </View>

          {/* Spacer to push content to bottom */}
          <View style={PinScreenStyle.spacer} />

          {/* Action Buttons */}
          <View style={PinScreenStyle.bottomSection}>
            <TouchableOpacity
              style={[
                PinScreenStyle.primaryButton,
                isContinueDisabled && PinScreenStyle.primaryButtonDisabled,
              ]}
              onPress={handleContinue}
              disabled={isContinueDisabled}
              activeOpacity={0.8}
            >
              <Text style={PinScreenStyle.primaryButtonText}>Continue</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={PinScreenStyle.secondaryButton}
              onPress={handleSkip}
              activeOpacity={0.7}
            >
              <Text style={PinScreenStyle.secondaryButtonText}>Skip</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
};

export default PinScreen;
