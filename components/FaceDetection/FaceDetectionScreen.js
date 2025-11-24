// import React, { useState, useEffect } from "react";
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   Alert,
//   ActivityIndicator,
// } from "react-native";
// import { CameraView, useCameraPermissions } from "expo-camera";
// import styles from "./FaceDetectionScreenStyle";

// const FaceDetectionScreen = ({ navigation }) => {
//   const [isFaceDetected, setIsFaceDetected] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [authenticationStatus, setAuthenticationStatus] = useState("pending");
//   const [scanning, setScanning] = useState(true);
//   const [attemptCount, setAttemptCount] = useState(0);
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [permission, requestPermission] = useCameraPermissions();

//   // Simulate stored face data (in real app, this would be securely stored)
//   const [registeredFace] = useState({
//     id: "user_face_001",
//     isRegistered: true,
//     features: "simulated_face_features", // In real app, this would be biometric data
//   });

//   useEffect(() => {
//     if (permission && !permission.granted) {
//       requestPermission();
//     }
//   }, [permission]);

//   // Simulate face detection with authentication
//   useEffect(() => {
//     let scanTimer;

//     if (
//       permission?.granted &&
//       scanning &&
//       !isFaceDetected &&
//       attemptCount < 3
//     ) {
//       scanTimer = setInterval(() => {
//         // Simulate face detection with authentication check
//         if (Math.random() > 0.7) {
//           simulateFaceAuthentication();
//         }
//       }, 3000);
//     }

//     return () => {
//       if (scanTimer) clearInterval(scanTimer);
//     };
//   }, [permission?.granted, scanning, isFaceDetected, attemptCount]);

//   const simulateFaceAuthentication = () => {
//     setAttemptCount((prev) => prev + 1);

//     // Simulate biometric matching
//     const isAuthenticFace = Math.random() > 0.5; // 50% chance it's the correct face

//     if (isAuthenticFace) {
//       handleAuthenticatedFaceDetected();
//     } else {
//       handleUnknownFaceDetected();
//     }
//   };

//   const handleAuthenticatedFaceDetected = () => {
//     setIsFaceDetected(true);
//     setAuthenticationStatus("success");
//     setScanning(false);
//     setIsAuthenticated(true);

//     // Simulate authentication process
//     setIsLoading(true);
//     setTimeout(() => {
//       setIsLoading(false);
//     }, 1500);
//   };

//   const handleUnknownFaceDetected = () => {
//     setAuthenticationStatus("unknown_face");
//     setIsLoading(true);

//     setTimeout(() => {
//       setIsLoading(false);
//       setAuthenticationStatus("pending");

//       if (attemptCount >= 3) {
//         Alert.alert(
//           "Authentication Failed",
//           "Unable to recognize your face. Please try again or use another method.",
//           [
//             {
//               text: "Try Again",
//               onPress: handleReset,
//             },
//             {
//               text: "Use Password",
//               onPress: handleSkip,
//             },
//           ]
//         );
//       }
//     }, 1000);
//   };

//   const handleManualAuthentication = () => {
//     if (!isFaceDetected) {
//       simulateFaceAuthentication();
//     }
//   };

//   const handleReset = () => {
//     setIsFaceDetected(false);
//     setAuthenticationStatus("pending");
//     setIsLoading(false);
//     setScanning(true);
//     setAttemptCount(0);
//     setIsAuthenticated(false);
//   };

//   const handleContinue = () => {
//     if (isAuthenticated) {
//       Alert.alert("Success", "Face ID authentication completed successfully!");
//       // Navigate to next screen or perform action
//       // navigation.navigate('HomeScreen');
//     }
//   };

//   const handleSkip = () => {
//     Alert.alert(
//       "Skip Face ID",
//       "Are you sure you want to skip Face ID setup? You can set it up later in settings.",
//       [
//         {
//           text: "Cancel",
//           style: "cancel",
//         },
//         {
//           text: "Skip",
//           style: "destructive",
//           onPress: () => {
//             Alert.alert("Skipped", "Face ID setup skipped successfully.");
//             // navigation.navigate('HomeScreen');
//           },
//         },
//       ]
//     );
//   };

//   const getStatusMessage = () => {
//     switch (authenticationStatus) {
//       case "success":
//         return "✓ Authentication successful";
//       case "unknown_face":
//         return "Face not recognized. Please try again.";
//       case "failed":
//         return "Authentication failed. Please position your face properly.";
//       default:
//         return "Please position your face in front of the camera to authenticate with Face ID";
//     }
//   };

//   const getStatusTextStyle = () => {
//     switch (authenticationStatus) {
//       case "success":
//         return styles.successText;
//       case "unknown_face":
//         return styles.errorText;
//       case "failed":
//         return styles.errorText;
//       default:
//         return styles.pendingText;
//     }
//   };

//   const renderCameraContent = () => {
//     if (!permission) {
//       return (
//         <View style={styles.centerContent}>
//           <Text style={styles.infoText}>Requesting camera permission...</Text>
//         </View>
//       );
//     }

//     if (!permission.granted) {
//       return (
//         <View style={styles.centerContent}>
//           <Text style={styles.errorText}>
//             Camera permission is required for Face ID authentication.
//           </Text>
//           <TouchableOpacity
//             style={styles.permissionButton}
//             onPress={requestPermission}
//           >
//             <Text style={styles.permissionButtonText}>Grant Permission</Text>
//           </TouchableOpacity>
//         </View>
//       );
//     }

//     return (
//       <View style={styles.cameraWrapper}>
//         <CameraView
//           style={styles.camera}
//           facing="front"
//           onBarcodeScanned={() => {}} // Required prop
//         />

//         {/* Overlay with absolute positioning */}
//         <View style={styles.overlayContainer}>
//           {/* Face guide frame */}
//           <View
//             style={[
//               styles.faceFrame,
//               authenticationStatus === "unknown_face" && styles.faceFrameError,
//               authenticationStatus === "success" && styles.faceFrameSuccess,
//             ]}
//           />

//           {/* Scanning animation */}
//           {scanning && !isFaceDetected && attemptCount < 3 && (
//             <View style={styles.scanningOverlay}>
//               <ActivityIndicator
//                 size="small"
//                 color={
//                   authenticationStatus === "unknown_face"
//                     ? "#FF3B30"
//                     : "#007AFF"
//                 }
//               />
//               <Text style={styles.scanningText}>
//                 {authenticationStatus === "unknown_face"
//                   ? "Face not recognized"
//                   : "Scanning for face..."}
//               </Text>
//             </View>
//           )}

//           {/* Attempt counter */}
//           {attemptCount > 0 && !isFaceDetected && (
//             <View style={styles.attemptCounter}>
//               <Text style={styles.attemptText}>
//                 Attempt {attemptCount} of 3
//               </Text>
//             </View>
//           )}

//           {/* Status indicator */}
//           <View style={styles.statusContainer}>
//             {isLoading ? (
//               <ActivityIndicator
//                 size="large"
//                 color={
//                   authenticationStatus === "unknown_face"
//                     ? "#FF3B30"
//                     : "#4CAF50"
//                 }
//               />
//             ) : (
//               <View style={styles.statusContent}>
//                 <Text style={[styles.statusText, getStatusTextStyle()]}>
//                   {getStatusMessage()}
//                 </Text>
//               </View>
//             )}
//           </View>

//           {/* Demo controls */}
//           <View style={styles.demoControls}>
//             <TouchableOpacity
//               style={[
//                 styles.demoButton,
//                 isFaceDetected && styles.demoButtonDisabled,
//                 authenticationStatus === "unknown_face" &&
//                   styles.demoButtonError,
//               ]}
//               onPress={handleManualAuthentication}
//               disabled={isFaceDetected || attemptCount >= 3}
//             >
//               <Text style={styles.demoButtonText}>
//                 {isFaceDetected
//                   ? "Authenticated"
//                   : authenticationStatus === "unknown_face"
//                   ? "Try Again"
//                   : "Test Authentication"}
//               </Text>
//             </TouchableOpacity>

//             {(isFaceDetected || attemptCount >= 3) && (
//               <TouchableOpacity
//                 style={[styles.demoButton, styles.resetButton]}
//                 onPress={handleReset}
//               >
//                 <Text style={styles.demoButtonText}>
//                   {attemptCount >= 3 ? "Reset" : "Try Different Face"}
//                 </Text>
//               </TouchableOpacity>
//             )}
//           </View>
//         </View>
//       </View>
//     );
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Face ID Security</Text>
//       <Text style={styles.subtitle}>
//         Secure your account with your face using Face ID
//       </Text>

//       <View style={styles.cameraContainer}>{renderCameraContent()}</View>

//       <View style={styles.buttonContainer}>
//         <TouchableOpacity
//           style={[
//             styles.continueButton,
//             (!isAuthenticated || isLoading) && styles.disabledButton,
//           ]}
//           onPress={handleContinue}
//           disabled={!isAuthenticated || isLoading}
//         >
//           <Text style={styles.continueButtonText}>
//             {isLoading ? "Authenticating..." : "Continue"}
//           </Text>
//         </TouchableOpacity>

//         <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
//           <Text style={styles.skipButtonText}>Skip</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// };

// export default FaceDetectionScreen;

import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { MaterialIcons } from "@expo/vector-icons";
import styles from "./FaceDetectionScreenStyle";

const FaceDetectionScreen = ({ navigation }) => {
  const [isFaceDetected, setIsFaceDetected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [authenticationStatus, setAuthenticationStatus] = useState("pending");
  const [scanning, setScanning] = useState(true);
  const [attemptCount, setAttemptCount] = useState(0);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();

  // Simulated stored face data
  const [registeredFace] = useState({
    id: "user_face_001",
    isRegistered: true,
    features: "simulated_face_features",
  });

  useEffect(() => {
    if (permission && !permission.granted) {
      requestPermission();
    }
  }, [permission]);

  // Auto face detection simulation
  useEffect(() => {
    let scanTimer;

    if (
      permission?.granted &&
      scanning &&
      !isFaceDetected &&
      attemptCount < 3
    ) {
      scanTimer = setInterval(() => {
        // Simulate face detection
        if (Math.random() > 0.7) {
          simulateFaceAuthentication();
        }
      }, 2500);
    }

    return () => {
      if (scanTimer) clearInterval(scanTimer);
    };
  }, [permission?.granted, scanning, isFaceDetected, attemptCount]);

  // Simulated authentication
  const simulateFaceAuthentication = () => {
    setAttemptCount((prev) => prev + 1);

    const isAuthenticFace = Math.random() > 0.5; // match or mismatch

    if (isAuthenticFace) {
      handleAuthenticatedFaceDetected();
    } else {
      handleUnknownFaceDetected();
    }
  };

  // SUCCESS → activate Continue button
  const handleAuthenticatedFaceDetected = () => {
    setIsFaceDetected(true);
    setAuthenticationStatus("success");
    setScanning(false);
    setIsAuthenticated(true);

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 1200);
  };

  const handleUnknownFaceDetected = () => {
    setAuthenticationStatus("unknown_face");

    setTimeout(() => {
      setAuthenticationStatus("pending");
    }, 1200);

    if (attemptCount >= 3) {
      Alert.alert(
        "Face Not Recognized",
        "Unable to verify your face. Try again later or use another method.",
        [
          { text: "OK", style: "cancel" },
          {
            text: "Use Password",
            onPress: () => navigation.navigate("Finger"), // or password screen
          },
        ]
      );
    }
  };

  const getStatusMessage = () => {
    switch (authenticationStatus) {
      case "success":
        return "✓ Authentication Successful";
      case "unknown_face":
        return "Face not recognized. Trying again...";
      default:
        return "Position your face properly to authenticate";
    }
  };

  const getStatusTextStyle = () => {
    switch (authenticationStatus) {
      case "success":
        return styles.successText;
      case "unknown_face":
        return styles.errorText;
      default:
        return styles.pendingText;
    }
  };

  const renderCameraContent = () => {
    if (!permission) {
      return (
        <View style={styles.centerContent}>
          <Text style={styles.infoText}>Requesting camera permission...</Text>
        </View>
      );
    }

    if (!permission.granted) {
      return (
        <View style={styles.centerContent}>
          <Text style={styles.errorText}>
            Camera permission is required for Face ID.
          </Text>
          <TouchableOpacity
            style={styles.permissionButton}
            onPress={requestPermission}
          >
            <Text style={styles.permissionButtonText}>Grant Permission</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <View style={styles.cameraWrapper}>
        <CameraView
          style={styles.camera}
          facing="front"
          onBarcodeScanned={() => {}}
        />

        <View style={styles.overlayContainer}>
          <View
            style={[
              styles.faceFrame,
              authenticationStatus === "unknown_face" && styles.faceFrameError,
              authenticationStatus === "success" && styles.faceFrameSuccess,
            ]}
          />

          {/* Scanning animation */}
          {scanning && !isFaceDetected && (
            <View style={styles.scanningOverlay}>
              <ActivityIndicator size="small" color="#007AFF" />
              <Text style={styles.scanningText}>Scanning face...</Text>
            </View>
          )}

          {/* Status message */}
          <View style={styles.statusContainer}>
            {isLoading ? (
              <ActivityIndicator size="large" color="#4CAF50" />
            ) : (
              <Text style={[styles.statusText, getStatusTextStyle()]}>
                {getStatusMessage()}
              </Text>
            )}
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.backButtonWrapper}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.title}>Face ID Security</Text>
      <Text style={styles.subtitle}>Secure your account with your face</Text>

      <View style={styles.cameraContainer}>{renderCameraContent()}</View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[
            styles.continueButton,
            (!isAuthenticated || isLoading) && styles.disabledButton,
          ]}
          onPress={() => navigation.navigate("Finger")}
          disabled={!isAuthenticated || isLoading}
        >
          <Text style={styles.continueButtonText}>
            {isLoading ? "Authenticating..." : "Continue"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.skipButton}
          onPress={() => navigation.navigate("Finger")}
        >
          <Text style={styles.skipButtonText}>Skip</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default FaceDetectionScreen;
