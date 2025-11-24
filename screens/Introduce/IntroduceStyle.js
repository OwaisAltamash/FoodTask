import { StyleSheet, Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 30,
  },
  imageContainer: {
    width: width * 0.8,
    height: height * 0.4,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },
  textContainer: {
    alignItems: "center",
    marginBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    color: "#333",
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    color: "#666",
    lineHeight: 22,
    paddingHorizontal: 20,
  },
  pagination: {
    flexDirection: "row",
    marginBottom: 30,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
  activeDot: {
    backgroundColor: "#FF6347",
  },
  inactiveDot: {
    backgroundColor: "#ccc",
  },
  buttonsContainer: {
    width: "100%",
    alignItems: "center",
  },
  skipButton: {
    marginBottom: 15,
    paddingVertical: 8,
    paddingHorizontal: 30,
  },
  skipButtonText: {
    color: "#666",
    fontSize: 16,
    textAlign: "center",
  },
  nextButton: {
    backgroundColor: "#FF6347",
    paddingVertical: 12,
    paddingHorizontal: 50,
    borderRadius: 25,
    width: "80%",
  },
  nextButtonText: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
    fontWeight: "600",
  },
  finalButtonsContainer: {
    width: "100%",
    alignItems: "center",
  },
  startButton: {
    backgroundColor: "#FF6347",
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 25,
    width: "80%",
    marginBottom: 15,
  },
  startButtonText: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
    fontWeight: "600",
  },
  loginButton: {
    paddingVertical: 12,
    paddingHorizontal: 40,
  },
  loginButtonText: {
    color: "#666",
    fontSize: 16,
    textAlign: "center",
  },
});

export default styles;
