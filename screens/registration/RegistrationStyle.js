// import { StyleSheet, Dimensions } from "react-native";

// const { width, height } = Dimensions.get("window");

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#fff",
//   },
//   scrollContainer: {
//     flexGrow: 1,
//     paddingHorizontal: 24,
//     paddingTop: 60,
//     paddingBottom: 40,
//   },
//   header: {
//     alignItems: "center",
//     marginBottom: 40,
//   },
//   title: {
//     fontSize: 32,
//     fontWeight: "bold",
//     textAlign: "center",
//     color: "#1a1a1a",
//     marginBottom: 8,
//   },
//   subtitle: {
//     fontSize: 16,
//     textAlign: "center",
//     color: "#666",
//   },
//   inputSection: {
//     marginBottom: 24,
//   },
//   inputLabel: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#333",
//     marginBottom: 8,
//   },
//   phoneInputContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     borderWidth: 1.5,
//     borderColor: "#e1e1e1",
//     borderRadius: 12,
//     backgroundColor: "#fafafa",
//     overflow: "hidden",
//   },
//   countrySelector: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingHorizontal: 16,
//     paddingVertical: 14,
//     backgroundColor: "#f5f5f5",
//     borderRightWidth: 1.5,
//     borderRightColor: "#e1e1e1",
//   },
//   flagText: {
//     fontSize: 20,
//     marginRight: 8,
//   },
//   countryCodeText: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#333",
//     marginRight: 4,
//   },
//   dropdownIcon: {
//     fontSize: 12,
//     color: "#666",
//     marginLeft: 2,
//   },
//   phoneInput: {
//     flex: 1,
//     paddingHorizontal: 16,
//     paddingVertical: 14,
//     fontSize: 16,
//     color: "#333",
//     fontWeight: "500",
//   },
//   // Password Input Styles
//   passwordInputContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     borderWidth: 1.5,
//     borderColor: "#e1e1e1",
//     borderRadius: 12,
//     backgroundColor: "#fafafa",
//     overflow: "hidden",
//   },
//   passwordInput: {
//     flex: 1,
//     paddingHorizontal: 16,
//     paddingVertical: 14,
//     fontSize: 16,
//     color: "#333",
//     fontWeight: "500",
//   },
//   eyeIcon: {
//     paddingHorizontal: 16,
//     paddingVertical: 14,
//   },
//   eyeIconText: {
//     fontSize: 18,
//   },
//   spacer: {
//     flex: 1,
//   },
//   bottomSection: {
//     marginTop: "auto",
//   },
//   rememberMeContainer: {
//     marginBottom: 30,
//   },
//   checkboxContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   checkbox: {
//     width: 20,
//     height: 20,
//     borderWidth: 2,
//     borderColor: "#ddd",
//     borderRadius: 4,
//     justifyContent: "center",
//     alignItems: "center",
//     marginRight: 12,
//     backgroundColor: "#fff",
//   },
//   checkboxChecked: {
//     backgroundColor: "#FF6243",
//     borderColor: "#FF6243",
//   },
//   checkmark: {
//     color: "#fff",
//     fontSize: 12,
//     fontWeight: "bold",
//   },
//   rememberMeText: {
//     fontSize: 16,
//     color: "#333",
//     fontWeight: "500",
//   },
//   signInButton: {
//     backgroundColor: "#FF6243",
//     paddingVertical: 16,
//     borderRadius: 12,
//     alignItems: "center",
//     marginBottom: 30,
//     shadowColor: "#FF6243",
//     shadowOffset: {
//       width: 0,
//       height: 4,
//     },
//     shadowOpacity: 0.2,
//     shadowRadius: 8,
//     elevation: 4,
//   },
//   signInButtonDisabled: {
//     backgroundColor: "#ff9999",
//     shadowOpacity: 0,
//     elevation: 0,
//   },
//   signInButtonText: {
//     color: "#fff",
//     fontSize: 18,
//     fontWeight: "600",
//   },
//   dividerContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 30,
//   },
//   dividerLine: {
//     flex: 1,
//     height: 1,
//     backgroundColor: "#e1e1e1",
//   },
//   dividerText: {
//     paddingHorizontal: 16,
//     color: "#666",
//     fontSize: 14,
//     fontWeight: "500",
//   },
//   socialButtonsContainer: {
//     flexDirection: "row",
//     justifyContent: "center",
//     marginBottom: 40,
//   },
//   socialButton: {
//     width: 56,
//     height: 56,
//     borderRadius: 28,
//     backgroundColor: "#f8f8f8",
//     justifyContent: "center",
//     alignItems: "center",
//     marginHorizontal: 12,
//     borderWidth: 1,
//     borderColor: "#e8e8e8",
//     shadowColor: "#000",
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.05,
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   socialIcon: {
//     width: 24,
//     height: 24,
//   },
//   registerContainer: {
//     flexDirection: "row",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   registerText: {
//     fontSize: 16,
//     color: "#666",
//   },
//   registerLink: {
//     fontSize: 16,
//     color: "#FF6243",
//     fontWeight: "600",
//   },
//   // Modal Styles
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: "rgba(0,0,0,0.5)",
//     justifyContent: "flex-end",
//   },
//   modalContainer: {
//     backgroundColor: "#fff",
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//     paddingBottom: 30,
//     maxHeight: height * 0.8,
//   },
//   modalHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     paddingHorizontal: 20,
//     paddingVertical: 16,
//     borderBottomWidth: 1,
//     borderBottomColor: "#f0f0f0",
//   },
//   modalTitle: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: "#1a1a1a",
//   },
//   modalCloseIcon: {
//     width: 32,
//     height: 32,
//     borderRadius: 16,
//     backgroundColor: "#f5f5f5",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   modalCloseIconText: {
//     fontSize: 20,
//     color: "#666",
//     fontWeight: "300",
//   },
//   countryList: {
//     paddingHorizontal: 20,
//   },
//   countryItem: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingVertical: 14,
//     borderBottomWidth: 1,
//     borderBottomColor: "#f5f5f5",
//   },
//   selectedCountryItem: {
//     backgroundColor: "#fff5f5",
//   },
//   countryTextContainer: {
//     flex: 1,
//     marginLeft: 12,
//   },
//   countryFlag: {
//     fontSize: 24,
//   },
//   countryName: {
//     fontSize: 16,
//     color: "#333",
//     fontWeight: "500",
//   },
//   countryCode: {
//     fontSize: 14,
//     color: "#666",
//     marginTop: 2,
//   },
// });

// export default styles;

import { StyleSheet, Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    color: "#1a1a1a",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    color: "#666",
  },
  inputSection: {
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  // Text Input Styles (for Full Name and Email)
  textInputContainer: {
    borderWidth: 1.5,
    borderColor: "#e1e1e1",
    borderRadius: 12,
    backgroundColor: "#fafafa",
    overflow: "hidden",
  },
  textInput: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
  // Phone Input Styles
  phoneInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#e1e1e1",
    borderRadius: 12,
    backgroundColor: "#fafafa",
    overflow: "hidden",
  },
  countrySelector: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: "#f5f5f5",
    borderRightWidth: 1.5,
    borderRightColor: "#e1e1e1",
  },
  flagText: {
    fontSize: 20,
    marginRight: 8,
  },
  countryCodeText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginRight: 4,
  },
  dropdownIcon: {
    fontSize: 12,
    color: "#666",
    marginLeft: 2,
  },
  phoneInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
  spacer: {
    flex: 1,
  },
  bottomSection: {
    marginTop: "auto",
  },
  signUpButton: {
    backgroundColor: "#FF6347",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 30,
    shadowColor: "#FF6347",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  signUpButtonDisabled: {
    backgroundColor: "#ff9999",
    shadowOpacity: 0,
    elevation: 0,
  },
  signUpButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#e1e1e1",
  },
  dividerText: {
    paddingHorizontal: 16,
    color: "#666",
    fontSize: 14,
    fontWeight: "500",
  },
  socialButtonsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 40,
  },
  socialButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#f8f8f8",
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 12,
    borderWidth: 1,
    borderColor: "#e8e8e8",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  socialIcon: {
    width: 24,
    height: 24,
  },
  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  loginText: {
    fontSize: 16,
    color: "#666",
  },
  loginLink: {
    fontSize: 16,
    color: "#FF6347",
    fontWeight: "600",
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 30,
    maxHeight: height * 0.8,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1a1a1a",
  },
  modalCloseIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#f5f5f5",
    justifyContent: "center",
    alignItems: "center",
  },
  modalCloseIconText: {
    fontSize: 20,
    color: "#666",
    fontWeight: "300",
  },
  countryList: {
    paddingHorizontal: 20,
  },
  countryItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#f5f5f5",
  },
  selectedCountryItem: {
    backgroundColor: "#fff5f5",
  },
  countryTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
  countryFlag: {
    fontSize: 24,
  },
  countryName: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
  countryCode: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
});

export default styles;
