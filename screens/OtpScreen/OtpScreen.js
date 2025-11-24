import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  Keyboard,
  TouchableWithoutFeedback,
} from "react-native";
import styles from "./OtpScreenStyle";

const RESEND_TIME = 45; // seconds

const OtpScreen = ({ navigation, route }) => {
  const [secondsRemaining, setSecondsRemaining] = useState(RESEND_TIME);
  const [isResendDisabled, setIsResendDisabled] = useState(true);
  const [code, setCode] = useState(["", "", "", ""]);
  const [isFocused, setIsFocused] = useState(false);

  const inputsRef = useRef([]);

  // Get phone number from navigation params or use default
  const phoneNumber = route?.params?.phoneNumber || "+44 20 **** *678";

  // countdown logic
  useEffect(() => {
    let interval = null;

    if (secondsRemaining > 0) {
      setIsResendDisabled(true);
      interval = setInterval(() => {
        setSecondsRemaining((prev) => prev - 1);
      }, 1000);
    } else {
      setIsResendDisabled(false);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [secondsRemaining]);

  const onChangeCode = (text, index) => {
    const numericText = text.replace(/[^0-9]/g, "");
    const newCode = [...code];
    newCode[index] = numericText;
    setCode(newCode);

    // Move to next input
    if (numericText && index < 3) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const onKeyPress = (e, index) => {
    if (e.nativeEvent.key === "Backspace" && !code[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    if (isResendDisabled) return;

    // TODO: call API to resend OTP here
    console.log("Resending OTP...");

    setSecondsRemaining(RESEND_TIME);
    setCode(["", "", "", ""]);
    inputsRef.current[0]?.focus();
  };

  const handleVerify = (otpValue = null) => {
    const otp = otpValue || code.join("");

    if (otp.length !== 4) return;

    // TODO: verify OTP here
    console.log("Verifying OTP:", otp);

    // Simulate verification success
    navigation.navigate("ProfileSet"); // Uncomment when ready
  };

  const formattedTime = () => {
    const m = Math.floor(secondsRemaining / 60);
    const s = secondsRemaining % 60;
    return `${m.toString().padStart(2, "0")} : ${s
      .toString()
      .padStart(2, "0")}`;
  };

  const isVerifyDisabled = code.some((digit) => digit === "");

  const goBack = () => {
    if (navigation && navigation.goBack) {
      navigation.goBack();
    }
  };

  const goToLogin = () => {
    navigation.navigate("Login");
  };

  const dismissKeyboard = () => {
    Keyboard.dismiss();
  };

  return (
    <TouchableWithoutFeedback onPress={dismissKeyboard}>
      <SafeAreaView style={styles.safe}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={goBack}
              activeOpacity={0.7}
            >
              <Text style={styles.backArrow}>‹</Text>
            </TouchableOpacity>
            <Text style={styles.title}>Verification</Text>
            <View style={styles.placeholder} />
          </View>

          {/* Illustration/Icon */}
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>🔐</Text>
          </View>

          {/* Subtitle */}
          <Text style={styles.subtitle}>
            Code has been sent to{"\n"}
            <Text style={styles.phoneNumber}>{phoneNumber}</Text>
          </Text>

          {/* OTP Inputs */}
          <View style={styles.otpContainer}>
            {code.map((digit, idx) => (
              <TextInput
                key={idx}
                ref={(ref) => (inputsRef.current[idx] = ref)}
                style={[
                  styles.otpInput,
                  digit && styles.otpInputFilled,
                  isFocused &&
                    idx === code.findIndex((c) => c === "") &&
                    styles.otpInputFocused,
                ]}
                keyboardType="number-pad"
                maxLength={1}
                value={digit}
                onChangeText={(text) => onChangeCode(text, idx)}
                onKeyPress={(e) => onKeyPress(e, idx)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                textAlign="center"
                selectionColor="#FF6243"
              />
            ))}
          </View>

          {/* Timer + Resend */}
          <View style={styles.timerSection}>
            <Text style={styles.timerLabel}>Didn't receive code?</Text>

            <View style={styles.timerRow}>
              <Text style={styles.clockIcon}>⏱</Text>
              <Text style={styles.timerText}>{formattedTime()}</Text>
            </View>

            <TouchableOpacity
              onPress={handleResend}
              disabled={isResendDisabled}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.resendText,
                  isResendDisabled
                    ? styles.resendDisabled
                    : styles.resendActive,
                ]}
              >
                Request again
              </Text>
            </TouchableOpacity>
          </View>

          {/* Spacer to push content to bottom */}
          <View style={styles.spacer} />

          {/* Bottom Section */}
          <View style={styles.bottomSection}>
            {/* Verify Button */}
            <TouchableOpacity
              style={[
                styles.verifyButton,
                isVerifyDisabled && styles.verifyButtonDisabled,
              ]}
              onPress={() => handleVerify()}
              disabled={isVerifyDisabled}
              activeOpacity={0.8}
            >
              <Text style={styles.verifyText}>Verify</Text>
            </TouchableOpacity>

            {/* Back to Sign In */}
            <View style={styles.bottomRow}>
              <Text style={styles.backText}>Back to </Text>
              <TouchableOpacity onPress={goToLogin} activeOpacity={0.7}>
                <Text style={styles.signInText}>Sign In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
};

export default OtpScreen;
