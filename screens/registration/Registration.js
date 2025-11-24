// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   Image,
//   ScrollView,
//   KeyboardAvoidingView,
//   Platform,
//   Modal,
//   FlatList,
// } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import styles from "./RegistrationStyle";

// const countryList = [
//   { code: "+91", name: "India", flag: "🇮🇳" },
//   { code: "+1", name: "USA", flag: "🇺🇸" },
//   { code: "+44", name: "UK", flag: "🇬🇧" },
//   { code: "+971", name: "UAE", flag: "🇦🇪" },
//   { code: "+61", name: "Australia", flag: "🇦🇺" },
//   { code: "+65", name: "Singapore", flag: "🇸🇬" },
//   { code: "+60", name: "Malaysia", flag: "🇲🇾" },
//   { code: "+86", name: "China", flag: "🇨🇳" },
// ];

// const Registration = () => {
//   const [countryCode, setCountryCode] = useState("+91");
//   const [phoneNumber, setPhoneNumber] = useState("");
//   const [password, setPassword] = useState("");
//   const [rememberMe, setRememberMe] = useState(false);
//   const [countryModal, setCountryModal] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);

//   const navigation = useNavigation();

//   const handleRememberMe = () => {
//     setRememberMe(!rememberMe);
//   };

//   const handleSignIn = () => {
//     console.log("Sign in:", countryCode + phoneNumber, password);
//     // Add your authentication logic here
//   };

//   const handleSocialLogin = (provider) => {
//     console.log("Social login with:", provider);
//   };

//   const goToLogin = () => {
//     navigation.navigate("Login");
//   };

//   const handleCountrySelect = (item) => {
//     setCountryCode(item.code);
//     setCountryModal(false);
//   };

//   const formatPhoneNumber = (text) => {
//     // Remove all non-digit characters
//     const cleaned = text.replace(/\D/g, "");

//     // Format based on UK number pattern: XX XXXX XXXX
//     let formatted = cleaned;
//     if (cleaned.length > 2) {
//       formatted = `${cleaned.slice(0, 2)} ${cleaned.slice(2, 6)}`;
//       if (cleaned.length > 6) {
//         formatted += ` ${cleaned.slice(6, 10)}`;
//       }
//     }

//     setPhoneNumber(formatted);
//   };

//   const toggleShowPassword = () => {
//     setShowPassword(!showPassword);
//   };

//   const renderCountryItem = ({ item }) => (
//     <TouchableOpacity
//       style={[
//         styles.countryItem,
//         countryCode === item.code && styles.selectedCountryItem,
//       ]}
//       onPress={() => handleCountrySelect(item)}
//     >
//       <Text style={styles.countryFlag}>{item.flag}</Text>
//       <View style={styles.countryTextContainer}>
//         <Text style={styles.countryName}>{item.name}</Text>
//         <Text style={styles.countryCode}>{item.code}</Text>
//       </View>
//       {countryCode === item.code && <Text style={styles.checkmark}>✓</Text>}
//     </TouchableOpacity>
//   );

//   return (
//     <KeyboardAvoidingView
//       style={styles.container}
//       behavior={Platform.OS === "ios" ? "padding" : "height"}
//     >
//       <ScrollView
//         contentContainerStyle={styles.scrollContainer}
//         showsVerticalScrollIndicator={false}
//       >
//         {/* Header */}
//         <View style={styles.header}>
//           <Text style={styles.title}>Registration</Text>
//           <Text style={styles.subtitle}>
//             Enter your phone number to continue
//           </Text>
//         </View>

//         {/* Phone Number Input */}
//         <View style={styles.inputSection}>
//           <Text style={styles.inputLabel}>Phone Number</Text>
//           <View style={styles.phoneInputContainer}>
//             <TouchableOpacity
//               style={styles.countrySelector}
//               onPress={() => setCountryModal(true)}
//             >
//               <Text style={styles.flagText}>
//                 {countryList.find((c) => c.code === countryCode)?.flag}
//               </Text>
//               <Text style={styles.countryCodeText}>{countryCode}</Text>
//               <Text style={styles.dropdownIcon}>⌄</Text>
//             </TouchableOpacity>

//             <TextInput
//               style={styles.phoneInput}
//               value={phoneNumber}
//               onChangeText={formatPhoneNumber}
//               placeholder="00 0000 0000"
//               keyboardType="phone-pad"
//               placeholderTextColor="#999"
//               maxLength={13}
//             />
//           </View>
//         </View>

//         {/* Password Input */}
//         <View style={styles.inputSection}>
//           <Text style={styles.inputLabel}>Password</Text>
//           <View style={styles.passwordInputContainer}>
//             <TextInput
//               style={styles.passwordInput}
//               value={password}
//               onChangeText={setPassword}
//               placeholder="Enter your password"
//               secureTextEntry={!showPassword}
//               placeholderTextColor="#999"
//             />
//             <TouchableOpacity
//               style={styles.eyeIcon}
//               onPress={toggleShowPassword}
//             >
//               <Text style={styles.eyeIconText}>
//                 {showPassword ? "🙈" : "👁️"}
//               </Text>
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* Remember Me - Keep it here with phone input */}
//         <View style={styles.rememberMeContainer}>
//           <TouchableOpacity
//             style={styles.checkboxContainer}
//             onPress={handleRememberMe}
//           >
//             <View
//               style={[styles.checkbox, rememberMe && styles.checkboxChecked]}
//             >
//               {rememberMe && <Text style={styles.checkmark}>✓</Text>}
//             </View>
//             <Text style={styles.rememberMeText}>Remember me</Text>
//           </TouchableOpacity>
//         </View>

//         {/* Spacer to push content to bottom */}
//         <View style={styles.spacer} />

//         {/* Bottom Section - Only Sign In to Register Link */}
//         <View style={styles.bottomSection}>
//           {/* Sign In Button */}
//           <TouchableOpacity
//             style={[
//               styles.signInButton,
//               (!phoneNumber || phoneNumber.length < 5 || !password) &&
//                 styles.signInButtonDisabled,
//             ]}
//             onPress={handleSignIn}
//             disabled={!phoneNumber || phoneNumber.length < 5 || !password}
//           >
//             <Text style={styles.signInButtonText}>Sign Up</Text>
//           </TouchableOpacity>

//           {/* Divider */}
//           <View style={styles.dividerContainer}>
//             <View style={styles.dividerLine} />
//             <Text style={styles.dividerText}>Or sign in with</Text>
//             <View style={styles.dividerLine} />
//           </View>

//           {/* Social Login Buttons */}
//           <View style={styles.socialButtonsContainer}>
//             <TouchableOpacity
//               style={styles.socialButton}
//               onPress={() => handleSocialLogin("google")}
//             >
//               <Image
//                 source={require("../../assets/google.png")}
//                 style={styles.socialIcon}
//               />
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={styles.socialButton}
//               onPress={() => handleSocialLogin("facebook")}
//             >
//               <Image
//                 source={require("../../assets/facebook.png")}
//                 style={styles.socialIcon}
//               />
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={styles.socialButton}
//               onPress={() => handleSocialLogin("apple")}
//             >
//               <Image
//                 source={require("../../assets/apple.png")}
//                 style={styles.socialIcon}
//               />
//             </TouchableOpacity>
//           </View>

//           {/* Register Link */}
//           <View style={styles.registerContainer}>
//             <Text style={styles.registerText}>Already have an account? </Text>
//             <TouchableOpacity onPress={goToLogin}>
//               <Text style={styles.registerLink}>Login</Text>
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* Country Code Modal */}
//         <Modal
//           visible={countryModal}
//           transparent
//           animationType="slide"
//           statusBarTranslucent
//         >
//           <View style={styles.modalOverlay}>
//             <View style={styles.modalContainer}>
//               <View style={styles.modalHeader}>
//                 <Text style={styles.modalTitle}>Select Country</Text>
//                 <TouchableOpacity
//                   style={styles.modalCloseIcon}
//                   onPress={() => setCountryModal(false)}
//                 >
//                   <Text style={styles.modalCloseIconText}>×</Text>
//                 </TouchableOpacity>
//               </View>

//               <FlatList
//                 data={countryList}
//                 keyExtractor={(item) => item.code}
//                 renderItem={renderCountryItem}
//                 showsVerticalScrollIndicator={false}
//                 style={styles.countryList}
//               />
//             </View>
//           </View>
//         </Modal>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// };

// export default Registration;

import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Modal,
  FlatList,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import styles from "./RegistrationStyle";

const countryList = [
  { code: "+91", name: "India", flag: "🇮🇳" },
  { code: "+1", name: "USA", flag: "🇺🇸" },
  { code: "+44", name: "UK", flag: "🇬🇧" },
  { code: "+971", name: "UAE", flag: "🇦🇪" },
  { code: "+61", name: "Australia", flag: "🇦🇺" },
  { code: "+65", name: "Singapore", flag: "🇸🇬" },
  { code: "+60", name: "Malaysia", flag: "🇲🇾" },
  { code: "+86", name: "China", flag: "🇨🇳" },
];

const Registration = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [countryModal, setCountryModal] = useState(false);

  const navigation = useNavigation();

  const handleSignUp = () => {
    console.log("Sign up:", {
      fullName,
      email,
      phoneNumber: countryCode + phoneNumber,
    });
    // Add your registration logic here
    // After successful registration, navigate to Login
    navigation.navigate("OtpScreen");
  };

  const handleSocialLogin = (provider) => {
    console.log("Social login with:", provider);
  };

  const goToLogin = () => {
    navigation.navigate("Login");
  };

  const handleCountrySelect = (item) => {
    setCountryCode(item.code);
    setCountryModal(false);
  };

  const formatPhoneNumber = (text) => {
    // Remove all non-digit characters
    const cleaned = text.replace(/\D/g, "");

    // Format based on UK number pattern: XX XXXX XXXX
    let formatted = cleaned;
    if (cleaned.length > 2) {
      formatted = `${cleaned.slice(0, 2)} ${cleaned.slice(2, 6)}`;
      if (cleaned.length > 6) {
        formatted += ` ${cleaned.slice(6, 10)}`;
      }
    }

    setPhoneNumber(formatted);
  };

  const renderCountryItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.countryItem,
        countryCode === item.code && styles.selectedCountryItem,
      ]}
      onPress={() => handleCountrySelect(item)}
    >
      <Text style={styles.countryFlag}>{item.flag}</Text>
      <View style={styles.countryTextContainer}>
        <Text style={styles.countryName}>{item.name}</Text>
        <Text style={styles.countryCode}>{item.code}</Text>
      </View>
      {countryCode === item.code && <Text style={styles.checkmark}>✓</Text>}
    </TouchableOpacity>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Registration</Text>
          <Text style={styles.subtitle}>
            Create your account to get started
          </Text>
        </View>

        {/* Full Name Input */}
        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>Full Name</Text>
          <View style={styles.textInputContainer}>
            <TextInput
              style={styles.textInput}
              value={fullName}
              onChangeText={setFullName}
              placeholder="Enter your full name"
              placeholderTextColor="#999"
            />
          </View>
        </View>

        {/* Email Input */}
        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>Email</Text>
          <View style={styles.textInputContainer}>
            <TextInput
              style={styles.textInput}
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              keyboardType="email-address"
              placeholderTextColor="#999"
              autoCapitalize="none"
            />
          </View>
        </View>

        {/* Mobile Number Input */}
        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>Mobile Number</Text>
          <View style={styles.phoneInputContainer}>
            <TouchableOpacity
              style={styles.countrySelector}
              onPress={() => setCountryModal(true)}
            >
              <Text style={styles.flagText}>
                {countryList.find((c) => c.code === countryCode)?.flag}
              </Text>
              <Text style={styles.countryCodeText}>{countryCode}</Text>
              <Text style={styles.dropdownIcon}>⌄</Text>
            </TouchableOpacity>

            <TextInput
              style={styles.phoneInput}
              value={phoneNumber}
              onChangeText={formatPhoneNumber}
              placeholder="00 0000 0000"
              keyboardType="phone-pad"
              placeholderTextColor="#999"
              maxLength={13}
            />
          </View>
        </View>

        {/* Spacer to push content to bottom */}
        <View style={styles.spacer} />

        {/* Bottom Section - Only Sign Up to Login Link */}
        <View style={styles.bottomSection}>
          {/* Sign Up Button */}
          <TouchableOpacity
            style={[
              styles.signUpButton,
              (!fullName || !email || !phoneNumber || phoneNumber.length < 5) &&
                styles.signUpButtonDisabled,
            ]}
            onPress={handleSignUp}
            disabled={
              !fullName || !email || !phoneNumber || phoneNumber.length < 5
            }
          >
            <Text style={styles.signUpButtonText}>Sign Up</Text>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>Or sign up with</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social Login Buttons */}
          <View style={styles.socialButtonsContainer}>
            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => handleSocialLogin("google")}
            >
              <Image
                source={require("../../assets/google.png")}
                style={styles.socialIcon}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => handleSocialLogin("facebook")}
            >
              <Image
                source={require("../../assets/facebook.png")}
                style={styles.socialIcon}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => handleSocialLogin("apple")}
            >
              <Image
                source={require("../../assets/apple.png")}
                style={styles.socialIcon}
              />
            </TouchableOpacity>
          </View>

          {/* Login Link */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>Already have an account? </Text>
            <TouchableOpacity onPress={goToLogin}>
              <Text style={styles.loginLink}>Login</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Country Code Modal */}
        <Modal
          visible={countryModal}
          transparent
          animationType="slide"
          statusBarTranslucent
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContainer}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Select Country</Text>
                <TouchableOpacity
                  style={styles.modalCloseIcon}
                  onPress={() => setCountryModal(false)}
                >
                  <Text style={styles.modalCloseIconText}>×</Text>
                </TouchableOpacity>
              </View>

              <FlatList
                data={countryList}
                keyExtractor={(item) => item.code}
                renderItem={renderCountryItem}
                showsVerticalScrollIndicator={false}
                style={styles.countryList}
              />
            </View>
          </View>
        </Modal>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Registration;
