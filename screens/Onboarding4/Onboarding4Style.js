import { StyleSheet } from "react-native";

export default StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    height: "100%",
  },
  bottomContainer: {
    position: "absolute",
    bottom: 70,
    alignItems: "center",
    width: "100%",
  },
  tagline: {
    fontSize: 22,
    color: "#FFFFFF",
    fontWeight: "500",
    textAlign: "center",
    marginBottom: 5,
  },
  taglines: {
    fontSize: 38,
    color: "#FFFFFF",
    fontWeight: "500",
    textAlign: "center",
    marginBottom: 5,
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
