import { StyleSheet, Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
    alignItems: "center",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 40,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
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
    fontSize: 24,
    color: "#333333",
    fontWeight: "300",
    marginTop: -2,
  },
  placeholder: {
    width: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1a1a1a",
    textAlign: "center",
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#FFF5F5",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  icon: {
    fontSize: 32,
  },
  subtitle: {
    textAlign: "center",
    fontSize: 16,
    color: "#666666",
    lineHeight: 24,
    marginBottom: 40,
  },
  phoneNumber: {
    fontWeight: "600",
    color: "#333333",
  },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: width * 0.7,
    marginBottom: 40,
  },
  otpInput: {
    width: 60,
    height: 60,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#E8E8E8",
    backgroundColor: "#FAFAFA",
    fontSize: 24,
    fontWeight: "600",
    color: "#333333",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  otpInputFilled: {
    borderColor: "#FF6347",
    backgroundColor: "#FFFFFF",
    shadowColor: "#FF6243",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  otpInputFocused: {
    borderColor: "#FF6347",
    backgroundColor: "#FFFFFF",
  },
  timerSection: {
    alignItems: "center",
    marginBottom: 40,
  },
  timerLabel: {
    fontSize: 15,
    color: "#666666",
    marginBottom: 12,
    fontWeight: "500",
  },
  timerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#F8F8F8",
    borderRadius: 20,
  },
  clockIcon: {
    fontSize: 14,
    marginRight: 8,
    color: "#666666",
  },
  timerText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333333",
  },
  resendText: {
    fontSize: 15,
    fontWeight: "600",
  },
  resendDisabled: {
    color: "#CCCCCC",
  },
  resendActive: {
    color: "#FF6347",
  },
  // New spacer to push content to bottom
  spacer: {
    flex: 1,
  },
  // Bottom section container
  bottomSection: {
    width: "100%",
    alignItems: "center",
    marginBottom: 30,
  },
  verifyButton: {
    width: "100%",
    height: 56,
    backgroundColor: "#FF6347",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#FF6347",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
    marginBottom: 20,
  },
  verifyButtonDisabled: {
    backgroundColor: "#FFB5A7",
    shadowOpacity: 0.1,
    elevation: 2,
  },
  verifyText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  backText: {
    fontSize: 15,
    color: "#666666",
  },
  signInText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#FF6347",
  },
});

export default styles;
