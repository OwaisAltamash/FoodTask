import React, { useState, useEffect, useRef } from "react";
import { View, Text, Image, TouchableOpacity, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import styles from "./IntroduceStyle";

const Introduce = () => {
  const [page, setPage] = useState(0);
  const navigation = useNavigation();
  const autoSlideRef = useRef(null);

  const images = [
    require("../../assets/introduce1.png"),
    require("../../assets/introduce2.png"),
    require("../../assets/introduce3.png"),
    require("../../assets/introduce4.png"),
  ];

  const titles = [
    "Wide Selection",
    "Fast Delivery",
    "Order Tracking",
    "Special Offers",
  ];

  const descriptions = [
    "More than 400 restaurants nationwide.",
    "Receive goods after 10 minutes.",
    "Track your orders in real-time.",
    "Weekly deals and discounts.",
  ];

  // ⭐ Auto Slide Logic
  useEffect(() => {
    autoSlideRef.current = setInterval(() => {
      setPage((prevPage) => {
        if (prevPage < 3) return prevPage + 1;
        return prevPage; // stop at last screen
      });
    }, 2000);

    // Cleanup on unmount
    return () => clearInterval(autoSlideRef.current);
  }, []);

  // Manual next
  const nextPage = () => {
    clearInterval(autoSlideRef.current);
    if (page < 3) setPage(page + 1);
  };

  // Skip also goes next only
  const skip = () => {
    clearInterval(autoSlideRef.current);
    if (page < 3) setPage(page + 1);
  };

  const goToLogin = () => navigation.navigate("Login");
  const goToSignup = () => navigation.navigate("Registration");

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* IMAGE */}
        <View style={styles.imageContainer}>
          <Image source={images[page]} style={styles.image} />
        </View>

        {/* TEXT */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>{titles[page]}</Text>
          <Text style={styles.description}>{descriptions[page]}</Text>
        </View>

        {/* DOTS */}
        <View style={styles.pagination}>
          {[...Array(4)].map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                page === index ? styles.activeDot : styles.inactiveDot,
              ]}
            />
          ))}
        </View>

        {/* BUTTONS */}
        <View style={styles.buttonsContainer}>
          {page < 3 ? (
            <>
              <TouchableOpacity style={styles.skipButton} onPress={skip}>
                <Text style={styles.skipButtonText}>Skip</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.nextButton} onPress={nextPage}>
                <Text style={styles.nextButtonText}>Next</Text>
              </TouchableOpacity>
            </>
          ) : (
            <View style={styles.finalButtonsContainer}>
              <TouchableOpacity style={styles.startButton} onPress={goToLogin}>
                <Text style={styles.startButtonText}>Login</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.loginButton} onPress={goToSignup}>
                <Text style={styles.loginButtonText}>Registration</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default Introduce;
