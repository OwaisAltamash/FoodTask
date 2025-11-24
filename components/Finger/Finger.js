// import React, { useState, useEffect } from "react";
// import { View, Text, TouchableOpacity, Alert, Platform } from "react-native";
// import * as LocalAuthentication from "expo-local-authentication";
// import { useNavigation } from "@react-navigation/native";
// import LottieView from "lottie-react-native";
// import FingerStyle from "./FingerStyle";

// const Finger = () => {
//   const navigation = useNavigation();
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [isBiometricSupported, setIsBiometricSupported] = useState(false);
//   const [hasHardware, setHasHardware] = useState(false);
//   const [isEnrolled, setIsEnrolled] = useState(false);

//   useEffect(() => {
//     checkBiometricSupport();
//   }, []);

//   const checkBiometricSupport = async () => {
//     try {
//       const compatible = await LocalAuthentication.hasHardwareAsync();
//       setHasHardware(compatible);

//       const enrolled = await LocalAuthentication.isEnrolledAsync();
//       setIsEnrolled(enrolled);

//       setIsBiometricSupported(compatible && enrolled);

//       if (!compatible) {
//         Alert.alert(
//           "Not Supported",
//           "Your device does not support biometric authentication."
//         );
//       } else if (!enrolled) {
//         Alert.alert(
//           "Not Set Up",
//           "Please set up biometric authentication in your device settings."
//         );
//       }
//     } catch (error) {
//       console.error("Error checking biometric support:", error);
//       Alert.alert("Error", "Failed to check biometric support.");
//     }
//   };

//   const handleBiometricAuth = async () => {
//     try {
//       const result = await LocalAuthentication.authenticateAsync({
//         promptMessage: "Authenticate with Touch ID",
//         fallbackLabel: "Use Passcode",
//         disableDeviceFallback: false,
//       });

//       if (result.success) {
//         setIsAuthenticated(true);
//         console.log("Authentication successful");
//       } else {
//         Alert.alert("Authentication Failed", "Please try again.");
//       }
//     } catch (error) {
//       console.error("Authentication error:", error);
//       Alert.alert("Error", "Authentication failed. Please try again.");
//     }
//   };

//   const handleContinue = () => {
//     if (isAuthenticated) {
//       navigation.navigate("NextScreen"); // Replace with your actual screen name
//     } else {
//       Alert.alert(
//         "Authentication Required",
//         "Please complete biometric authentication first."
//       );
//     }
//   };

//   const handleSkip = () => {
//     Alert.alert(
//       "Skip Authentication",
//       "Are you sure you want to skip Touch ID setup? Your account will be less secure.",
//       [
//         {
//           text: "Cancel",
//           style: "cancel",
//         },
//         {
//           text: "Skip",
//           onPress: () => navigation.navigate("NextScreen"), // Replace with your actual screen name
//         },
//       ]
//     );
//   };

//   return (
//     <View style={FingerStyle.container}>
//       <View style={FingerStyle.backButtonWrapper}>
//         <TouchableOpacity
//           style={FingerStyle.backButton}
//           onPress={() => navigation.goBack()}
//           activeOpacity={0.7}
//         >
//           <Text style={FingerStyle.backArrow}>‹</Text>
//         </TouchableOpacity>
//       </View>
//       <View style={FingerStyle.content}>
//         {/* Header */}
//         <View style={FingerStyle.header}>
//           <Text style={FingerStyle.title}>Touch ID Security</Text>
//           <Text style={FingerStyle.subtitle}>
//             Secure your account with your fingerprint using Touch ID
//           </Text>
//         </View>

//         {/* Fingerprint Icon */}
//         <View
//           style={[
//             FingerStyle.fingerprintCircle,
//             isAuthenticated && FingerStyle.fingerprintCircleSuccess,
//           ]}
//         >
//           <LottieView
//             source={require("../../assets/FingerPrint3.json")}
//             autoPlay
//             loop={!isAuthenticated}
//             style={{ width: 120, height: 120 }}
//           />
//         </View>

//         {isAuthenticated && (
//           <Text style={FingerStyle.successText}>Authentication successful</Text>
//         )}

//         {/* Authentication Status */}
//         <View style={FingerStyle.statusContainer}>
//           <View style={FingerStyle.statusItem}>
//             <View
//               style={[
//                 FingerStyle.checkbox,
//                 isAuthenticated && FingerStyle.checkboxChecked,
//               ]}
//             >
//               {isAuthenticated && <Text style={FingerStyle.checkmark}>✓</Text>}
//             </View>
//             <Text style={FingerStyle.statusText}>
//               Authentication successful
//             </Text>
//           </View>
//         </View>

//         {/* Buttons */}
//         <View style={FingerStyle.buttonContainer}>
//           <TouchableOpacity
//             style={[
//               FingerStyle.continueButton,
//               !isAuthenticated && FingerStyle.continueButtonDisabled,
//             ]}
//             onPress={handleContinue}
//             disabled={!isAuthenticated}
//           >
//             <Text style={FingerStyle.continueButtonText}>Continue</Text>
//           </TouchableOpacity>

//           <TouchableOpacity style={FingerStyle.skipButton} onPress={handleSkip}>
//             <Text style={FingerStyle.skipButtonText}>Skip</Text>
//           </TouchableOpacity>
//         </View>

//         {/* Biometric Info */}
//         {!isBiometricSupported && (
//           <View style={FingerStyle.infoContainer}>
//             <Text style={FingerStyle.infoText}>
//               {!hasHardware
//                 ? "Your device does not support biometric authentication."
//                 : "Please set up biometric authentication in your device settings."}
//             </Text>
//           </View>
//         )}

//         {/* Authentication Prompt */}
//         {isBiometricSupported && !isAuthenticated && (
//           <TouchableOpacity
//             style={FingerStyle.authPromptButton}
//             onPress={handleBiometricAuth}
//           >
//             <Text style={FingerStyle.authPromptText}>
//               Tap to Authenticate with Touch ID
//             </Text>
//           </TouchableOpacity>
//         )}
//       </View>
//     </View>
//   );
// };

// export default Finger;

import React, { useState, useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, Alert, Platform } from "react-native";
import * as LocalAuthentication from "expo-local-authentication";
import { useNavigation } from "@react-navigation/native";
import LottieView from "lottie-react-native";
import FingerStyle from "./FingerStyle";

const Finger = () => {
  const navigation = useNavigation();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isBiometricSupported, setIsBiometricSupported] = useState(false);
  const [hasHardware, setHasHardware] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const animationRef = useRef(null);

  useEffect(() => {
    checkBiometricSupport();
  }, []);

  useEffect(() => {
    if (isAuthenticated && animationRef.current) {
      // Stop the loop when authenticated
      setTimeout(() => {
        animationRef.current?.pause();
      }, 1000);
    }
  }, [isAuthenticated]);

  const checkBiometricSupport = async () => {
    try {
      setIsLoading(true);
      const compatible = await LocalAuthentication.hasHardwareAsync();
      setHasHardware(compatible);

      const enrolled = await LocalAuthentication.isEnrolledAsync();
      setIsEnrolled(enrolled);

      setIsBiometricSupported(compatible && enrolled);

      if (compatible && enrolled) {
        // Auto-start authentication if supported
        setTimeout(() => {
          handleBiometricAuth();
        }, 1000);
      }
    } catch (error) {
      console.error("Error checking biometric support:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBiometricAuth = async () => {
    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: "Authenticate with Biometrics",
        fallbackLabel: "Use Passcode",
        disableDeviceFallback: false,
      });

      if (result.success) {
        setIsAuthenticated(true);
        // Play success animation
        if (animationRef.current) {
          animationRef.current.play(0, 75); // Play to frame 75 for success
        }
      } else {
        Alert.alert("Authentication Failed", "Please try again.");
      }
    } catch (error) {
      console.error("Authentication error:", error);
      Alert.alert("Error", "Authentication failed. Please try again.");
    }
  };

  const handleContinue = () => {
    if (isAuthenticated) {
      navigation.navigate("PinScreen"); // Replace with your actual screen name
    } else {
      Alert.alert(
        "Authentication Required",
        "Please complete biometric authentication first."
      );
    }
  };

  const handleSkip = () => {
    Alert.alert(
      "Skip Authentication",
      "Are you sure you want to skip biometric setup? Your account will be less secure.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Skip",
          onPress: () => navigation.navigate("NextScreen"),
        },
      ]
    );
  };

  return (
    <View style={FingerStyle.container}>
      {/* Back Button */}
      <View style={FingerStyle.backButtonWrapper}>
        <TouchableOpacity
          style={FingerStyle.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Text style={FingerStyle.backArrow}>‹</Text>
        </TouchableOpacity>
      </View>

      <View style={FingerStyle.content}>
        {/* Header */}
        <View style={FingerStyle.header}>
          <Text style={FingerStyle.title}>Biometric Security</Text>
          <Text style={FingerStyle.subtitle}>
            Secure your account with{" "}
            {Platform.OS === "ios" ? "Touch ID" : "fingerprint"} authentication
          </Text>
        </View>

        {/* Animation Container */}
        <View style={FingerStyle.animationContainer}>
          <View
            style={[
              FingerStyle.animationWrapper,
              isAuthenticated && FingerStyle.animationWrapperSuccess,
            ]}
          >
            <LottieView
              ref={animationRef}
              source={require("../../assets/FingerPrint.json")}
              autoPlay
              loop={!isAuthenticated}
              style={FingerStyle.animation}
            />
          </View>

          {isAuthenticated ? (
            <View style={FingerStyle.successContainer}>
              <Text style={FingerStyle.successText}>
                ✓ Authentication Successful
              </Text>
              <Text style={FingerStyle.successSubtext}>
                Your identity has been verified successfully
              </Text>
            </View>
          ) : (
            <View style={FingerStyle.promptContainer}>
              <Text style={FingerStyle.promptText}>
                {isLoading
                  ? "Checking biometric support..."
                  : "Touch the sensor to authenticate"}
              </Text>
            </View>
          )}
        </View>

        {/* Status Indicators */}
        <View style={FingerStyle.statusContainer}>
          <View style={FingerStyle.statusItem}>
            <View
              style={[
                FingerStyle.statusIndicator,
                isBiometricSupported && FingerStyle.statusIndicatorActive,
              ]}
            >
              <Text style={FingerStyle.statusNumber}>1</Text>
            </View>
            <View style={FingerStyle.statusTextContainer}>
              <Text style={FingerStyle.statusTitle}>Biometric Check</Text>
              <Text style={FingerStyle.statusDescription}>
                {isBiometricSupported
                  ? "Device supports biometric authentication"
                  : "Checking device compatibility..."}
              </Text>
            </View>
          </View>

          <View style={FingerStyle.statusDivider} />

          <View style={FingerStyle.statusItem}>
            <View
              style={[
                FingerStyle.statusIndicator,
                isAuthenticated && FingerStyle.statusIndicatorActive,
              ]}
            >
              <Text style={FingerStyle.statusNumber}>2</Text>
            </View>
            <View style={FingerStyle.statusTextContainer}>
              <Text style={FingerStyle.statusTitle}>Identity Verification</Text>
              <Text style={FingerStyle.statusDescription}>
                {isAuthenticated
                  ? "Your identity has been verified"
                  : "Waiting for authentication..."}
              </Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={FingerStyle.actionContainer}>
          <TouchableOpacity
            style={[
              FingerStyle.primaryButton,
              (!isAuthenticated || isLoading) &&
                FingerStyle.primaryButtonDisabled,
            ]}
            onPress={handleContinue}
            disabled={!isAuthenticated || isLoading}
          >
            <Text style={FingerStyle.primaryButtonText}>
              {isLoading ? "Checking..." : "Continue to App"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={FingerStyle.secondaryButton}
            onPress={handleSkip}
            disabled={isLoading}
          >
            <Text style={FingerStyle.secondaryButtonText}>Skip for Now</Text>
          </TouchableOpacity>

          {isBiometricSupported && !isAuthenticated && !isLoading && (
            <TouchableOpacity
              style={FingerStyle.authButton}
              onPress={handleBiometricAuth}
            >
              <Text style={FingerStyle.authButtonText}>Try Again</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Device Info */}
        {!isBiometricSupported && !isLoading && (
          <View style={FingerStyle.infoBox}>
            <Text style={FingerStyle.infoTitle}>Device Compatibility</Text>
            <Text style={FingerStyle.infoText}>
              {!hasHardware
                ? "Your device doesn't support biometric authentication. You can skip this step."
                : "Biometric authentication is not set up on your device. Please set it up in your device settings to use this feature."}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default Finger;
