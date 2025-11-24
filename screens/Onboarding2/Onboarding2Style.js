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
    marginBottom: 120,
  },
  title: {
    fontSize: 18,
    color: "#FFFFFF",
    fontWeight: "600",
    textAlign: "center",
    lineHeight: 26,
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
