import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FF6347",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  logo: {
    width: 140,
    height: 140,
    marginBottom: 20,
    marginTop: -80,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFFFFF",
    letterSpacing: 1,
    marginTop: 10,
  },
  version: {
    fontSize: 14,
    color: "#FFFFFF",
    opacity: 0.9,
    marginTop: 5,
  },
  bottomContainer: {
    position: "absolute",
    bottom: 60,
    width: "100%",
    alignItems: "center",
  },
  tagline: {
    fontSize: 16,
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 5,
    fontWeight: "500",
  },
  nextButton: {
    position: "absolute",
    bottom: 40,
    right: 25,
    backgroundColor: "#FF6347",
    width: 48,
    height: 48,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
});
