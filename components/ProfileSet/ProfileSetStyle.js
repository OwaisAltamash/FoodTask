import { StyleSheet, Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20, // Increased from 10 to 20
    justifyContent: "space-between",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 25, // Increased from 20 to 25
    marginTop: 10, // Added marginTop to push header down
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#F8F8F8",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  backArrow: {
    fontSize: 20,
    color: "#333333",
    fontWeight: "300",
    marginTop: -2,
  },
  placeholder: {
    width: 36,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1a1a1a",
    textAlign: "center",
  },
  imageSection: {
    alignItems: "center",
    marginBottom: 20, // Reduced from 25 to 20
  },
  imageContainer: {
    position: "relative",
    marginBottom: 8,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: "#FF6347",
  },
  defaultImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#F8F8F8",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#E8E8E8",
  },
  defaultImageText: {
    fontSize: 32,
  },
  cameraIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#FF6347",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  cameraIconText: {
    fontSize: 14,
    color: "#FFFFFF",
  },
  imageLabel: {
    fontSize: 13,
    color: "#666666",
    fontWeight: "500",
  },
  formSection: {
    flex: 1,
    marginBottom: 15, // Reduced from 20 to 15
  },
  inputGroup: {
    marginBottom: 12, // Reduced from 15 to 12
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333333",
    marginBottom: 6,
  },
  phoneInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#E8E8E8",
    borderRadius: 10,
    backgroundColor: "#FAFAFA",
    overflow: "hidden",
  },
  countryCode: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: "#F5F5F5",
    borderRightWidth: 1.5,
    borderRightColor: "#E8E8E8",
  },
  countryCodeText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333333",
  },
  phoneInput: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: "#333333",
    fontWeight: "500",
  },
  textInput: {
    borderWidth: 1.5,
    borderColor: "#E8E8E8",
    borderRadius: 10,
    backgroundColor: "#FAFAFA",
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: "#333333",
    fontWeight: "500",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  inputText: {
    fontSize: 14,
    color: "#333333",
    fontWeight: "500",
  },
  placeholderText: {
    fontSize: 14,
    color: "#999999",
    fontWeight: "500",
  },
  dropdownIcon: {
    fontSize: 14,
    color: "#666666",
  },
  addressInput: {
    height: 60,
    textAlignVertical: "top",
  },
  buttonSection: {
    marginBottom: 30, // Increased from 20 to 30 to prevent cutting
  },
  continueButton: {
    width: "100%",
    height: 48,
    backgroundColor: "#FF6347",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    shadowColor: "#FF6347",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  continueButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  skipButton: {
    width: "100%", // Added full width
    height: 48, // Added fixed height
    backgroundColor: "transparent",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E8E8E8",
    marginBottom: 10, // Added margin bottom for safe area
  },
  skipButtonText: {
    color: "#666666",
    fontSize: 16, // Increased from 14 to 16
    fontWeight: "500",
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 30,
    maxHeight: height * 0.4,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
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
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    alignItems: "center",
  },
  modalCloseIconText: {
    fontSize: 20,
    color: "#666666",
    fontWeight: "300",
  },
  modalContent: {
    paddingHorizontal: 20,
  },
  genderOption: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F5F5F5",
  },
  genderOptionSelected: {
    backgroundColor: "#FFF5F5",
  },
  genderOptionText: {
    fontSize: 15,
    color: "#333333",
    fontWeight: "500",
  },
  genderOptionTextSelected: {
    color: "#FF6347",
    fontWeight: "600",
  },
  checkmark: {
    color: "#FF6243",
    fontSize: 15,
    fontWeight: "bold",
  },
});

export default styles;
