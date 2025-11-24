// import React, { useState, useRef, useEffect } from "react";
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   ScrollView,
//   Image,
//   TextInput,
//   FlatList,
//   Dimensions,
//   Animated,
//   Modal,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import HomeScreenStyle from "./HomeScreenStyle";

// // Mock data - replace with your actual data
// const CATEGORIES = [
//   { id: "1", name: "Burger", icon: require("../../assets/CheeseBurger.png") },
//   { id: "2", name: "Taco", icon: require("../../assets/Taco.png") },
//   { id: "3", name: "Burrito", icon: require("../../assets/Burrito.png") },
//   { id: "4", name: "Drink", icon: require("../../assets/Drink.png") },
//   { id: "5", name: "Pizza", icon: require("../../assets/Pizza.png") },
//   { id: "6", name: "Donut", icon: require("../../assets/Donut2.png") },
//   { id: "7", name: "Salad", icon: require("../../assets/Salad.png") },
//   { id: "8", name: "Noodles", icon: require("../../assets/Noodle2.png") },
//   { id: "9", name: "Sandwich", icon: require("../../assets/Sandwich.png") },
//   { id: "10", name: "Pasta", icon: require("../../assets/Pasta.png") },
//   { id: "11", name: "Ice Cream", icon: require("../../assets/Icecream.png") },
//   { id: "12", name: "More", icon: require("../../assets/More1.png") },
// ];

// const OFFER_ITEMS = [
//   {
//     id: "1",
//     name: "Chicken Burger",
//     rating: "4.9",
//     originalPrice: "10.00",
//     discountedPrice: "6.00",
//     image: require("../../assets/banner1.jpg"),
//   },
//   {
//     id: "2",
//     name: "Veg Burger",
//     rating: "4.9",
//     originalPrice: "12.00",
//     discountedPrice: "10.00",
//     image: require("../../assets/banner2.jpg"),
//   },
//   {
//     id: "3",
//     name: "Veggie Burger",
//     rating: "4.7",
//     originalPrice: "8.00",
//     discountedPrice: "5.00",
//     image: require("../../assets/banner3.jpg"),
//   },
// ];

// const ALL_OFFERS = [
//   ...OFFER_ITEMS,
//   {
//     id: "4",
//     name: "Fish Burger",
//     rating: "4.8",
//     originalPrice: "11.00",
//     discountedPrice: "8.00",
//     image: require("../../assets/banner1.jpg"),
//   },
//   {
//     id: "5",
//     name: "Cheese Burger",
//     rating: "4.9",
//     originalPrice: "9.00",
//     discountedPrice: "7.00",
//     image: require("../../assets/banner2.jpg"),
//   },
//   {
//     id: "6",
//     name: "Double Burger",
//     rating: "4.9",
//     originalPrice: "15.00",
//     discountedPrice: "12.00",
//     image: require("../../assets/banner3.jpg"),
//   },
// ];

// const { width: screenWidth } = Dimensions.get("window");

// const HomeScreen = () => {
//   const [activeSlide, setActiveSlide] = useState(0);
//   const [showAllOffers, setShowAllOffers] = useState(false);
//   const scrollX = useRef(new Animated.Value(0)).current;
//   const flatListRef = useRef(null);

//   // Auto slide carousel
//   useEffect(() => {
//     const interval = setInterval(() => {
//       const nextSlide = (activeSlide + 1) % OFFER_ITEMS.length;
//       setActiveSlide(nextSlide);
//       flatListRef.current?.scrollToIndex({
//         index: nextSlide,
//         animated: true,
//       });
//     }, 3000); // Change slide every 3 seconds

//     return () => clearInterval(interval);
//   }, [activeSlide]);

//   const onScroll = Animated.event(
//     [{ nativeEvent: { contentOffset: { x: scrollX } } }],
//     { useNativeDriver: false }
//   );

//   const onMomentumScrollEnd = (event) => {
//     const slideSize = screenWidth - 80; // card width + margins
//     const index = Math.round(event.nativeEvent.contentOffset.x / slideSize);
//     setActiveSlide(index);
//   };

//   const renderCategoryItem = ({ item, index }) => (
//     <TouchableOpacity style={HomeScreenStyle.categoryItem} key={item.id}>
//       <View style={HomeScreenStyle.categoryIcon}>
//         <Image source={item.icon} style={HomeScreenStyle.categoryImage} />
//       </View>
//       <Text style={HomeScreenStyle.categoryName}>{item.name}</Text>
//     </TouchableOpacity>
//   );

//   const renderOfferItem = ({ item, index }) => (
//     <View style={HomeScreenStyle.offerCard} key={item.id}>
//       <Image source={item.image} style={HomeScreenStyle.offerImage} />
//       <View style={HomeScreenStyle.offerContent}>
//         <Text style={HomeScreenStyle.offerName}>{item.name}</Text>
//         <View style={HomeScreenStyle.ratingContainer}>
//           <Text style={HomeScreenStyle.rating}>⭐ {item.rating}</Text>
//         </View>
//         <View style={HomeScreenStyle.priceContainer}>
//           <Text style={HomeScreenStyle.originalPrice}>
//             ${item.originalPrice}
//           </Text>
//           <Text style={HomeScreenStyle.discountedPrice}>
//             ${item.discountedPrice}
//           </Text>
//         </View>
//       </View>
//     </View>
//   );

//   const renderAllOfferItem = ({ item }) => (
//     <View style={HomeScreenStyle.allOfferItem} key={item.id}>
//       <Image source={item.image} style={HomeScreenStyle.allOfferImage} />
//       <View style={HomeScreenStyle.allOfferContent}>
//         <Text style={HomeScreenStyle.allOfferName}>{item.name}</Text>
//         <View style={HomeScreenStyle.ratingContainer}>
//           <Text style={HomeScreenStyle.rating}>⭐ {item.rating}</Text>
//         </View>
//         <View style={HomeScreenStyle.priceContainer}>
//           <Text style={HomeScreenStyle.originalPrice}>
//             ${item.originalPrice}
//           </Text>
//           <Text style={HomeScreenStyle.discountedPrice}>
//             ${item.discountedPrice}
//           </Text>
//         </View>
//       </View>
//       <TouchableOpacity style={HomeScreenStyle.addButton}>
//         <Text style={HomeScreenStyle.addButtonText}>+</Text>
//       </TouchableOpacity>
//     </View>
//   );

//   const renderPagination = () => {
//     return (
//       <View style={HomeScreenStyle.pagination}>
//         {OFFER_ITEMS.map((_, index) => (
//           <View
//             key={index}
//             style={[
//               HomeScreenStyle.paginationDot,
//               index === activeSlide && HomeScreenStyle.paginationDotActive,
//             ]}
//           />
//         ))}
//       </View>
//     );
//   };

//   return (
//     <SafeAreaView style={HomeScreenStyle.safeArea}>
//       <ScrollView
//         style={HomeScreenStyle.container}
//         showsVerticalScrollIndicator={false}
//       >
//         {/* Header Section */}
//         <View style={HomeScreenStyle.header}>
//           <View style={HomeScreenStyle.locationSection}>
//             <View style={HomeScreenStyle.locationHeader}>
//               <Text style={HomeScreenStyle.deliverText}>Deliver to</Text>
//               <TouchableOpacity style={HomeScreenStyle.cartIcon}>
//                 <Text style={HomeScreenStyle.cartIconText}>🛒</Text>
//               </TouchableOpacity>
//             </View>
//             <Text style={HomeScreenStyle.locationAddress}>Home</Text>
//             <Text style={HomeScreenStyle.locationDetail}>
//               221B Baker Street
//             </Text>
//           </View>
//         </View>

//         {/* Banner Section - Replaced with Offer Carousel */}
//         <View style={HomeScreenStyle.offersCarouselSection}>
//           <View style={HomeScreenStyle.carouselContainer}>
//             <FlatList
//               ref={flatListRef}
//               data={OFFER_ITEMS}
//               renderItem={renderOfferItem}
//               keyExtractor={(item) => item.id}
//               horizontal
//               showsHorizontalScrollIndicator={false}
//               pagingEnabled
//               snapToInterval={screenWidth - 80}
//               decelerationRate="fast"
//               onScroll={onScroll}
//               onMomentumScrollEnd={onMomentumScrollEnd}
//               contentContainerStyle={HomeScreenStyle.carouselContent}
//             />
//             {renderPagination()}
//           </View>
//         </View>

//         {/* Search Bar with Filter */}
//         <View style={HomeScreenStyle.searchSection}>
//           <View style={HomeScreenStyle.searchContainer}>
//             <TextInput
//               style={HomeScreenStyle.searchInput}
//               placeholder="Search"
//               placeholderTextColor="#999"
//             />
//             <TouchableOpacity style={HomeScreenStyle.filterButton}>
//               <Text style={HomeScreenStyle.filterIcon}>⚡</Text>
//               <Text style={HomeScreenStyle.filterText}>Filter</Text>
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* Categories Grid */}
//         <View style={HomeScreenStyle.categoriesSection}>
//           <Text style={HomeScreenStyle.sectionTitle}>Categories</Text>
//           <View style={HomeScreenStyle.categoriesGrid}>
//             {CATEGORIES.map((item, index) =>
//               renderCategoryItem({ item, index })
//             )}
//           </View>
//         </View>

//         {/* Special Offers Section */}
//         <View style={HomeScreenStyle.offersSection}>
//           <View style={HomeScreenStyle.offersHeader}>
//             <Text style={HomeScreenStyle.sectionTitle}>Special Offers</Text>
//             <TouchableOpacity onPress={() => setShowAllOffers(true)}>
//               <Text style={HomeScreenStyle.viewAllText}>View All</Text>
//             </TouchableOpacity>
//           </View>

//           <View style={HomeScreenStyle.offersGrid}>
//             {OFFER_ITEMS.map((item) => (
//               <View key={item.id} style={HomeScreenStyle.offerGridItem}>
//                 <Image
//                   source={item.image}
//                   style={HomeScreenStyle.offerGridImage}
//                 />
//                 <View style={HomeScreenStyle.offerGridContent}>
//                   <Text style={HomeScreenStyle.offerGridName}>{item.name}</Text>
//                   <View style={HomeScreenStyle.ratingContainer}>
//                     <Text style={HomeScreenStyle.rating}>⭐ {item.rating}</Text>
//                   </View>
//                   <View style={HomeScreenStyle.priceContainer}>
//                     <Text style={HomeScreenStyle.originalPrice}>
//                       ${item.originalPrice}
//                     </Text>
//                     <Text style={HomeScreenStyle.discountedPrice}>
//                       ${item.discountedPrice}
//                     </Text>
//                   </View>
//                 </View>
//               </View>
//             ))}
//           </View>
//         </View>
//       </ScrollView>

//       {/* All Offers Modal */}
//       <Modal
//         visible={showAllOffers}
//         animationType="slide"
//         presentationStyle="pageSheet"
//       >
//         <SafeAreaView style={HomeScreenStyle.modalContainer}>
//           <View style={HomeScreenStyle.modalHeader}>
//             <Text style={HomeScreenStyle.modalTitle}>All Offers</Text>
//             <TouchableOpacity
//               style={HomeScreenStyle.closeButton}
//               onPress={() => setShowAllOffers(false)}
//             >
//               <Text style={HomeScreenStyle.closeButtonText}>✕</Text>
//             </TouchableOpacity>
//           </View>

//           <FlatList
//             data={ALL_OFFERS}
//             renderItem={renderAllOfferItem}
//             keyExtractor={(item) => item.id}
//             showsVerticalScrollIndicator={false}
//             contentContainerStyle={HomeScreenStyle.modalContent}
//           />
//         </SafeAreaView>
//       </Modal>
//     </SafeAreaView>
//   );
// };

// export default HomeScreen;

// import React, { useState, useRef, useEffect } from "react";
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   ScrollView,
//   Image,
//   TextInput,
//   FlatList,
//   Dimensions,
//   Animated,
//   Modal,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import HomeScreenStyle from "./HomeScreenStyle";

// // Mock data - replace with your actual data
// const CATEGORIES = [
//   { id: "1", name: "Burger", icon: require("../../assets/CheeseBurger.png") },
//   { id: "2", name: "Taco", icon: require("../../assets/Taco.png") },
//   { id: "3", name: "Burrito", icon: require("../../assets/Burrito.png") },
//   { id: "4", name: "Drink", icon: require("../../assets/Drink.png") },
//   { id: "5", name: "Pizza", icon: require("../../assets/Pizza.png") },
//   { id: "6", name: "Donut", icon: require("../../assets/Donut2.png") },
//   { id: "7", name: "Salad", icon: require("../../assets/Salad.png") },
//   { id: "8", name: "Noodles", icon: require("../../assets/Noodle2.png") },
//   { id: "9", name: "Sandwich", icon: require("../../assets/Sandwich.png") },
//   { id: "10", name: "Pasta", icon: require("../../assets/Pasta.png") },
//   { id: "11", name: "Ice Cream", icon: require("../../assets/Icecream.png") },
//   { id: "12", name: "More", icon: require("../../assets/More1.png") },
// ];

// const OFFER_ITEMS = [
//   {
//     id: "1",
//     name: "Chicken Burger",
//     rating: "4.9",
//     originalPrice: "10.00",
//     discountedPrice: "6.00",
//     image: require("../../assets/banner1.jpg"),
//   },
//   {
//     id: "2",
//     name: "Veg Burger",
//     rating: "4.9",
//     originalPrice: "12.00",
//     discountedPrice: "10.00",
//     image: require("../../assets/banner2.jpg"),
//   },
//   {
//     id: "3",
//     name: "Veggie Burger",
//     rating: "4.7",
//     originalPrice: "8.00",
//     discountedPrice: "5.00",
//     image: require("../../assets/banner3.jpg"),
//   },
// ];

// const ALL_OFFERS = [
//   ...OFFER_ITEMS,
//   {
//     id: "4",
//     name: "Fish Burger",
//     rating: "4.8",
//     originalPrice: "11.00",
//     discountedPrice: "8.00",
//     image: require("../../assets/banner1.jpg"),
//   },
//   {
//     id: "5",
//     name: "Cheese Burger",
//     rating: "4.9",
//     originalPrice: "9.00",
//     discountedPrice: "7.00",
//     image: require("../../assets/banner2.jpg"),
//   },
//   {
//     id: "6",
//     name: "Double Burger",
//     rating: "4.9",
//     originalPrice: "15.00",
//     discountedPrice: "12.00",
//     image: require("../../assets/banner3.jpg"),
//   },
// ];

// const { width: screenWidth } = Dimensions.get("window");

// const HomeScreen = () => {
//   const [activeSlide, setActiveSlide] = useState(0);
//   const [showAllOffers, setShowAllOffers] = useState(false);
//   const scrollX = useRef(new Animated.Value(0)).current;
//   const flatListRef = useRef(null);

//   // Auto slide carousel
//   useEffect(() => {
//     const interval = setInterval(() => {
//       const nextSlide = (activeSlide + 1) % OFFER_ITEMS.length;
//       setActiveSlide(nextSlide);
//       flatListRef.current?.scrollToIndex({
//         index: nextSlide,
//         animated: true,
//       });
//     }, 3000); // Change slide every 3 seconds

//     return () => clearInterval(interval);
//   }, [activeSlide]);

//   const onScroll = Animated.event(
//     [{ nativeEvent: { contentOffset: { x: scrollX } } }],
//     { useNativeDriver: false }
//   );

//   const onMomentumScrollEnd = (event) => {
//     const slideSize = screenWidth - 60; // Reduced card width + margins
//     const index = Math.round(event.nativeEvent.contentOffset.x / slideSize);
//     setActiveSlide(index);
//   };

//   const renderCategoryItem = ({ item, index }) => (
//     <TouchableOpacity style={HomeScreenStyle.categoryItem} key={item.id}>
//       <View style={HomeScreenStyle.categoryIcon}>
//         <Image source={item.icon} style={HomeScreenStyle.categoryImage} />
//       </View>
//       <Text style={HomeScreenStyle.categoryName}>{item.name}</Text>
//     </TouchableOpacity>
//   );

//   const renderOfferItem = ({ item, index }) => (
//     <View style={HomeScreenStyle.offerCard} key={item.id}>
//       <Image source={item.image} style={HomeScreenStyle.offerImage} />
//       <View style={HomeScreenStyle.offerContent}>
//         <Text style={HomeScreenStyle.offerName}>{item.name}</Text>
//         <View style={HomeScreenStyle.ratingContainer}>
//           <Text style={HomeScreenStyle.rating}>⭐ {item.rating}</Text>
//         </View>
//         <View style={HomeScreenStyle.priceContainer}>
//           <Text style={HomeScreenStyle.originalPrice}>
//             ${item.originalPrice}
//           </Text>
//           <Text style={HomeScreenStyle.discountedPrice}>
//             ${item.discountedPrice}
//           </Text>
//         </View>
//       </View>
//     </View>
//   );

//   const renderAllOfferItem = ({ item }) => (
//     <View style={HomeScreenStyle.allOfferItem} key={item.id}>
//       <Image source={item.image} style={HomeScreenStyle.allOfferImage} />
//       <View style={HomeScreenStyle.allOfferContent}>
//         <Text style={HomeScreenStyle.allOfferName}>{item.name}</Text>
//         <View style={HomeScreenStyle.ratingContainer}>
//           <Text style={HomeScreenStyle.rating}>⭐ {item.rating}</Text>
//         </View>
//         <View style={HomeScreenStyle.priceContainer}>
//           <Text style={HomeScreenStyle.originalPrice}>
//             ${item.originalPrice}
//           </Text>
//           <Text style={HomeScreenStyle.discountedPrice}>
//             ${item.discountedPrice}
//           </Text>
//         </View>
//       </View>
//       <TouchableOpacity style={HomeScreenStyle.addButton}>
//         <Text style={HomeScreenStyle.addButtonText}>+</Text>
//       </TouchableOpacity>
//     </View>
//   );

//   const renderPagination = () => {
//     return (
//       <View style={HomeScreenStyle.pagination}>
//         {OFFER_ITEMS.map((_, index) => (
//           <View
//             key={index}
//             style={[
//               HomeScreenStyle.paginationDot,
//               index === activeSlide && HomeScreenStyle.paginationDotActive,
//             ]}
//           />
//         ))}
//       </View>
//     );
//   };

//   return (
//     <SafeAreaView style={HomeScreenStyle.safeArea}>
//       <ScrollView
//         style={HomeScreenStyle.container}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={HomeScreenStyle.scrollContent}
//       >
//         {/* Header Section */}
//         <View style={HomeScreenStyle.header}>
//           <View style={HomeScreenStyle.locationSection}>
//             <View style={HomeScreenStyle.locationHeader}>
//               <Text style={HomeScreenStyle.deliverText}>Deliver to</Text>
//               <TouchableOpacity style={HomeScreenStyle.cartIcon}>
//                 <Text style={HomeScreenStyle.cartIconText}>🛒</Text>
//               </TouchableOpacity>
//             </View>
//             <Text style={HomeScreenStyle.locationAddress}>Home</Text>
//             <Text style={HomeScreenStyle.locationDetail}>
//               221B Baker Street
//             </Text>
//           </View>
//         </View>

//         {/* Banner Section - Replaced with Offer Carousel */}
//         <View style={HomeScreenStyle.offersCarouselSection}>
//           <View style={HomeScreenStyle.carouselContainer}>
//             <FlatList
//               ref={flatListRef}
//               data={OFFER_ITEMS}
//               renderItem={renderOfferItem}
//               keyExtractor={(item) => item.id}
//               horizontal
//               showsHorizontalScrollIndicator={false}
//               pagingEnabled
//               snapToInterval={screenWidth - 60}
//               decelerationRate="fast"
//               onScroll={onScroll}
//               onMomentumScrollEnd={onMomentumScrollEnd}
//               contentContainerStyle={HomeScreenStyle.carouselContent}
//             />
//             {renderPagination()}
//           </View>
//         </View>

//         {/* Search Bar with Filter */}
//         <View style={HomeScreenStyle.searchSection}>
//           <View style={HomeScreenStyle.searchContainer}>
//             <TextInput
//               style={HomeScreenStyle.searchInput}
//               placeholder="Search"
//               placeholderTextColor="#999"
//             />
//             <TouchableOpacity style={HomeScreenStyle.filterButton}>
//               <Text style={HomeScreenStyle.filterIcon}>⚡</Text>
//               <Text style={HomeScreenStyle.filterText}>Filter</Text>
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* Categories Grid */}
//         <View style={HomeScreenStyle.categoriesSection}>
//           <Text style={HomeScreenStyle.sectionTitle}>Categories</Text>
//           <View style={HomeScreenStyle.categoriesGrid}>
//             {CATEGORIES.map((item, index) =>
//               renderCategoryItem({ item, index })
//             )}
//           </View>
//         </View>

//         {/* Special Offers Section */}
//         <View style={HomeScreenStyle.offersSection}>
//           <View style={HomeScreenStyle.offersHeader}>
//             <Text style={HomeScreenStyle.sectionTitle}>Special Offers</Text>
//             <TouchableOpacity onPress={() => setShowAllOffers(true)}>
//               <Text style={HomeScreenStyle.viewAllText}>View All</Text>
//             </TouchableOpacity>
//           </View>

//           <View style={HomeScreenStyle.offersGrid}>
//             {OFFER_ITEMS.map((item) => (
//               <View key={item.id} style={HomeScreenStyle.offerGridItem}>
//                 <Image
//                   source={item.image}
//                   style={HomeScreenStyle.offerGridImage}
//                 />
//                 <View style={HomeScreenStyle.offerGridContent}>
//                   <Text style={HomeScreenStyle.offerGridName}>{item.name}</Text>
//                   <View style={HomeScreenStyle.ratingContainer}>
//                     <Text style={HomeScreenStyle.rating}>⭐ {item.rating}</Text>
//                   </View>
//                   <View style={HomeScreenStyle.priceContainer}>
//                     <Text style={HomeScreenStyle.originalPrice}>
//                       ${item.originalPrice}
//                     </Text>
//                     <Text style={HomeScreenStyle.discountedPrice}>
//                       ${item.discountedPrice}
//                     </Text>
//                   </View>
//                 </View>
//               </View>
//             ))}
//           </View>
//         </View>
//       </ScrollView>

//       {/* All Offers Modal */}
//       <Modal
//         visible={showAllOffers}
//         animationType="slide"
//         presentationStyle="pageSheet"
//       >
//         <SafeAreaView style={HomeScreenStyle.modalContainer}>
//           <View style={HomeScreenStyle.modalHeader}>
//             <Text style={HomeScreenStyle.modalTitle}>All Offers</Text>
//             <TouchableOpacity
//               style={HomeScreenStyle.closeButton}
//               onPress={() => setShowAllOffers(false)}
//             >
//               <Text style={HomeScreenStyle.closeButtonText}>✕</Text>
//             </TouchableOpacity>
//           </View>

//           <FlatList
//             data={ALL_OFFERS}
//             renderItem={renderAllOfferItem}
//             keyExtractor={(item) => item.id}
//             showsVerticalScrollIndicator={false}
//             contentContainerStyle={HomeScreenStyle.modalContent}
//           />
//         </SafeAreaView>
//       </Modal>
//     </SafeAreaView>
//   );
// };

// export default HomeScreen;

import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  TextInput,
  FlatList,
  Dimensions,
  Animated,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import HomeScreenStyle from "./HomeScreenStyle";
import { useNavigation } from "@react-navigation/native";

// Mock data - replace with your actual data
const CATEGORIES = [
  { id: "1", name: "Burger", icon: require("../../assets/CheeseBurger.png") },
  { id: "2", name: "Taco", icon: require("../../assets/Taco.png") },
  { id: "3", name: "Burrito", icon: require("../../assets/Burrito.png") },
  { id: "4", name: "Drink", icon: require("../../assets/Drink.png") },
  { id: "5", name: "Pizza", icon: require("../../assets/Pizza.png") },
  { id: "6", name: "Donut", icon: require("../../assets/Donut2.png") },
  { id: "7", name: "Salad", icon: require("../../assets/Salad.png") },
  { id: "8", name: "Noodles", icon: require("../../assets/Noodle2.png") },
  { id: "9", name: "Sandwich", icon: require("../../assets/Sandwich.png") },
  { id: "10", name: "Pasta", icon: require("../../assets/Pasta.png") },
  { id: "11", name: "Ice Cream", icon: require("../../assets/Icecream.png") },
  { id: "12", name: "More", icon: require("../../assets/More1.png") },
];

const OFFER_ITEMS = [
  {
    id: "1",
    name: "Chicken Burger",
    rating: "4.9",
    originalPrice: "10.00",
    discountedPrice: "6.00",
    image: require("../../assets/banner1.jpg"),
  },
  {
    id: "2",
    name: "Beef Burger",
    rating: "4.9",
    originalPrice: "12.00",
    discountedPrice: "10.00",
    image: require("../../assets/banner2.jpg"),
  },
  {
    id: "3",
    name: "Veggie Burger",
    rating: "4.7",
    originalPrice: "8.00",
    discountedPrice: "5.00",
    image: require("../../assets/banner3.jpg"),
  },
];

const ALL_OFFERS = [
  ...OFFER_ITEMS,
  {
    id: "4",
    name: "Fish Burger",
    rating: "4.8",
    originalPrice: "11.00",
    discountedPrice: "8.00",
    image: require("../../assets/banner1.jpg"),
  },
  {
    id: "5",
    name: "Cheese Burger",
    rating: "4.9",
    originalPrice: "9.00",
    discountedPrice: "7.00",
    image: require("../../assets/banner2.jpg"),
  },
  {
    id: "6",
    name: "Double Burger",
    rating: "4.9",
    originalPrice: "15.00",
    discountedPrice: "12.00",
    image: require("../../assets/banner3.jpg"),
  },
];

const { width: screenWidth } = Dimensions.get("window");

const HomeScreen = () => {
    const navigation = useNavigation();
  const [activeSlide, setActiveSlide] = useState(0);
  const [showAllOffers, setShowAllOffers] = useState(false);
  const scrollX = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef(null);

  // Auto slide carousel
  useEffect(() => {
    const interval = setInterval(() => {
      const nextSlide = (activeSlide + 1) % OFFER_ITEMS.length;
      setActiveSlide(nextSlide);
      flatListRef.current?.scrollToIndex({
        index: nextSlide,
        animated: true,
      });
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval);
  }, [activeSlide]);

  const onScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { x: scrollX } } }],
    { useNativeDriver: false }
  );

  const onMomentumScrollEnd = (event) => {
    const slideSize = screenWidth - 60;
    const index = Math.round(event.nativeEvent.contentOffset.x / slideSize);
    setActiveSlide(index);
  };

  const renderCategoryItem = ({ item, index }) => (
    <TouchableOpacity style={HomeScreenStyle.categoryItem} key={item.id}>
      <View style={HomeScreenStyle.categoryIcon}>
        <Image source={item.icon} style={HomeScreenStyle.categoryImage} />
      </View>
      <Text style={HomeScreenStyle.categoryName}>{item.name}</Text>
    </TouchableOpacity>
  );

  // Carousel render - Only image
  const renderOfferItem = ({ item, index }) => (
    <View style={HomeScreenStyle.offerCard} key={item.id}>
      <Image source={item.image} style={HomeScreenStyle.offerImage} />
    </View>
  );

  const renderAllOfferItem = ({ item }) => (
    <View style={HomeScreenStyle.allOfferItem} key={item.id}>
      <Image source={item.image} style={HomeScreenStyle.allOfferImage} />
      <View style={HomeScreenStyle.allOfferContent}>
        <Text style={HomeScreenStyle.allOfferName}>{item.name}</Text>
        <View style={HomeScreenStyle.ratingContainer}>
          <Text style={HomeScreenStyle.rating}>⭐ {item.rating}</Text>
        </View>
        <View style={HomeScreenStyle.priceContainer}>
          <Text style={HomeScreenStyle.originalPrice}>
            ${item.originalPrice}
          </Text>
          <Text style={HomeScreenStyle.discountedPrice}>
            ${item.discountedPrice}
          </Text>
        </View>
      </View>
      <TouchableOpacity style={HomeScreenStyle.addButton}>
        <Text style={HomeScreenStyle.addButtonText}>+</Text>
      </TouchableOpacity>
    </View>
  );

  const renderPagination = () => {
    return (
      <View style={HomeScreenStyle.pagination}>
        {OFFER_ITEMS.map((_, index) => (
          <View
            key={index}
            style={[
              HomeScreenStyle.paginationDot,
              index === activeSlide && HomeScreenStyle.paginationDotActive,
            ]}
          />
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={HomeScreenStyle.safeArea}>
      <ScrollView
        style={HomeScreenStyle.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={HomeScreenStyle.scrollContent}
      >
        {/* Header Section */}
        <View style={HomeScreenStyle.header}>
          <View style={HomeScreenStyle.locationSection}>
            <View style={HomeScreenStyle.locationHeader}>
              <Text style={HomeScreenStyle.deliverText}>Deliver to</Text>
              <TouchableOpacity style={HomeScreenStyle.cartIcon} onPress={() => navigation.navigate("Cart")}>
                <Text style={HomeScreenStyle.cartIconText}>🛒</Text>
              </TouchableOpacity>
            </View>
            <Text style={HomeScreenStyle.locationAddress}>Home</Text>
            <Text style={HomeScreenStyle.locationDetail}>
              221B Baker Street
            </Text>
          </View>
        </View>

        {/* Banner Section - Replaced with Offer Carousel (Image Only) */}
        <View style={HomeScreenStyle.offersCarouselSection}>
          <View style={HomeScreenStyle.carouselContainer}>
            <FlatList
              ref={flatListRef}
              data={OFFER_ITEMS}
              renderItem={renderOfferItem}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              pagingEnabled
              snapToInterval={screenWidth - 60}
              decelerationRate="fast"
              onScroll={onScroll}
              onMomentumScrollEnd={onMomentumScrollEnd}
              contentContainerStyle={HomeScreenStyle.carouselContent}
            />
            {renderPagination()}
          </View>
        </View>

        {/* Search Bar with Filter */}
        <View style={HomeScreenStyle.searchSection}>
          <View style={HomeScreenStyle.searchContainer}>
            <TextInput
              style={HomeScreenStyle.searchInput}
              placeholder="Search"
              placeholderTextColor="#999"
            />
            <TouchableOpacity style={HomeScreenStyle.filterButton}>
              <Text style={HomeScreenStyle.filterIcon}>⚡</Text>
              <Text style={HomeScreenStyle.filterText}>Filter</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Categories Grid */}
        <View style={HomeScreenStyle.categoriesSection}>
          <Text style={HomeScreenStyle.sectionTitle}>Categories</Text>
          <View style={HomeScreenStyle.categoriesGrid}>
            {CATEGORIES.map((item, index) =>
              renderCategoryItem({ item, index })
            )}
          </View>
        </View>

        {/* Special Offers Section (With Text) */}
        <View style={HomeScreenStyle.offersSection}>
          <View style={HomeScreenStyle.offersHeader}>
            <Text style={HomeScreenStyle.sectionTitle}>Special Offers</Text>
            <TouchableOpacity onPress={() => setShowAllOffers(true)}>
              <Text style={HomeScreenStyle.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          <View style={HomeScreenStyle.offersGrid}>
            {OFFER_ITEMS.map((item) => (
              <View key={item.id} style={HomeScreenStyle.offerGridItem}>
                <Image
                  source={item.image}
                  style={HomeScreenStyle.offerGridImage}
                />
                <View style={HomeScreenStyle.offerGridContent}>
                  <Text style={HomeScreenStyle.offerGridName}>{item.name}</Text>
                  <View style={HomeScreenStyle.ratingContainer}>
                    <Text style={HomeScreenStyle.rating}>⭐ {item.rating}</Text>
                  </View>
                  <View style={HomeScreenStyle.priceContainer}>
                    <Text style={HomeScreenStyle.originalPrice}>
                      ${item.originalPrice}
                    </Text>
                    <Text style={HomeScreenStyle.discountedPrice}>
                      ${item.discountedPrice}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* All Offers Modal */}
      <Modal
        visible={showAllOffers}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView style={HomeScreenStyle.modalContainer}>
          <View style={HomeScreenStyle.modalHeader}>
            <Text style={HomeScreenStyle.modalTitle}>All Offers</Text>
            <TouchableOpacity
              style={HomeScreenStyle.closeButton}
              onPress={() => setShowAllOffers(false)}
            >
              <Text style={HomeScreenStyle.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={ALL_OFFERS}
            renderItem={renderAllOfferItem}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={HomeScreenStyle.modalContent}
          />
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
};

export default HomeScreen;
