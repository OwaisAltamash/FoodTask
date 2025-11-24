// import { StyleSheet, Dimensions, Platform } from "react-native";

// const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

// const HomeScreenStyle = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: "#FFFFFF",
//   },
//   container: {
//     flex: 1,
//     backgroundColor: "#F8F9FA",
//   },

//   // Header Styles
//   header: {
//     backgroundColor: "#FFFFFF",
//     paddingHorizontal: 20,
//     paddingTop: 10,
//     paddingBottom: 20,
//     borderBottomWidth: 1,
//     borderBottomColor: "#E5E5E5",
//   },
//   locationSection: {
//     marginTop: 10,
//   },
//   locationHeader: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//   },
//   deliverText: {
//     fontSize: 14,
//     color: "#666666",
//     fontWeight: "500",
//   },
//   cartIcon: {
//     padding: 8,
//   },
//   cartIconText: {
//     fontSize: 20,
//   },
//   locationAddress: {
//     fontSize: 18,
//     fontWeight: "700",
//     color: "#000000",
//     marginTop: 4,
//   },
//   locationDetail: {
//     fontSize: 14,
//     color: "#666666",
//     marginTop: 2,
//   },

//   // Offers Carousel Section
//   offersCarouselSection: {
//     paddingVertical: 20,
//     backgroundColor: "#FFFFFF",
//   },
//   carouselContainer: {
//     alignItems: "center",
//   },
//   carouselContent: {
//     paddingHorizontal: 10,
//   },
//   offerCard: {
//     width: screenWidth - 80,
//     height: 200,
//     borderRadius: 16,
//     marginHorizontal: 10,
//     backgroundColor: "#FFFFFF",
//     shadowColor: "#000",
//     shadowOffset: {
//       width: 0,
//       height: 4,
//     },
//     shadowOpacity: 0.1,
//     shadowRadius: 8,
//     elevation: 6,
//     overflow: "hidden",
//   },
//   offerImage: {
//     width: "100%",
//     height: 120,
//     resizeMode: "cover",
//   },
//   offerContent: {
//     padding: 12,
//   },
//   offerName: {
//     fontSize: 16,
//     fontWeight: "700",
//     color: "#000000",
//     marginBottom: 4,
//   },
//   ratingContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 8,
//   },
//   rating: {
//     fontSize: 12,
//     color: "#666666",
//     fontWeight: "500",
//   },
//   priceContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   originalPrice: {
//     fontSize: 14,
//     color: "#999999",
//     textDecorationLine: "line-through",
//     marginRight: 8,
//   },
//   discountedPrice: {
//     fontSize: 16,
//     fontWeight: "700",
//     color: "#2E7D32",
//   },

//   // Search Styles
//   searchSection: {
//     paddingHorizontal: 20,
//     marginVertical: 20,
//   },
//   searchContainer: {
//     backgroundColor: "#FFFFFF",
//     borderRadius: 12,
//     paddingHorizontal: 16,
//     paddingVertical: 8,
//     shadowColor: "#000",
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//     elevation: 3,
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//   },
//   searchInput: {
//     fontSize: 16,
//     color: "#000000",
//     flex: 1,
//   },
//   filterButton: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#2E7D32",
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     borderRadius: 8,
//   },
//   filterIcon: {
//     fontSize: 14,
//     color: "#FFFFFF",
//     marginRight: 4,
//   },
//   filterText: {
//     fontSize: 12,
//     color: "#FFFFFF",
//     fontWeight: "600",
//   },

//   // Categories Styles
//   categoriesSection: {
//     paddingHorizontal: 20,
//     marginBottom: 30,
//     backgroundColor: "#FFFFFF",
//     paddingVertical: 20,
//   },
//   sectionTitle: {
//     fontSize: 20,
//     fontWeight: "700",
//     color: "#000000",
//     marginBottom: 16,
//   },
//   categoriesGrid: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "space-between",
//   },
//   categoryItem: {
//     width: "23%",
//     alignItems: "center",
//     marginBottom: 20,
//   },
//   categoryIcon: {
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     backgroundColor: "#FFFFFF",
//     justifyContent: "center",
//     alignItems: "center",
//     marginBottom: 8,
//     shadowColor: "#000",
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//     elevation: 3,
//   },
//   categoryImage: {
//     width: 32,
//     height: 32,
//     resizeMode: "contain",
//   },
//   categoryName: {
//     fontSize: 12,
//     fontWeight: "500",
//     color: "#000000",
//     textAlign: "center",
//   },

//   // Offers Section Styles
//   offersSection: {
//     paddingHorizontal: 20,
//     marginBottom: 30,
//     backgroundColor: "#FFFFFF",
//     paddingVertical: 20,
//   },
//   offersHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 16,
//   },
//   viewAllText: {
//     fontSize: 14,
//     color: "#2E7D32",
//     fontWeight: "600",
//   },
//   offersGrid: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "space-between",
//   },
//   offerGridItem: {
//     width: "48%",
//     backgroundColor: "#F8F9FA",
//     borderRadius: 12,
//     marginBottom: 16,
//     padding: 12,
//     shadowColor: "#000",
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   offerGridImage: {
//     width: "100%",
//     height: 100,
//     resizeMode: "cover",
//     borderRadius: 8,
//     marginBottom: 8,
//   },
//   offerGridContent: {
//     paddingHorizontal: 4,
//   },
//   offerGridName: {
//     fontSize: 14,
//     fontWeight: "600",
//     color: "#000000",
//     marginBottom: 4,
//   },

//   // Pagination Styles
//   pagination: {
//     flexDirection: "row",
//     justifyContent: "center",
//     alignItems: "center",
//     marginTop: 12,
//   },
//   paginationDot: {
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//     backgroundColor: "#CCCCCC",
//     marginHorizontal: 4,
//   },
//   paginationDotActive: {
//     backgroundColor: "#2E7D32",
//     width: 20,
//   },

//   // Modal Styles
//   modalContainer: {
//     flex: 1,
//     backgroundColor: "#FFFFFF",
//   },
//   modalHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     paddingHorizontal: 20,
//     paddingVertical: 16,
//     borderBottomWidth: 1,
//     borderBottomColor: "#E5E5E5",
//   },
//   modalTitle: {
//     fontSize: 20,
//     fontWeight: "700",
//     color: "#000000",
//   },
//   closeButton: {
//     padding: 8,
//   },
//   closeButtonText: {
//     fontSize: 20,
//     color: "#666666",
//     fontWeight: "300",
//   },
//   modalContent: {
//     padding: 20,
//   },
//   allOfferItem: {
//     flexDirection: "row",
//     backgroundColor: "#F8F9FA",
//     borderRadius: 12,
//     padding: 16,
//     marginBottom: 12,
//     alignItems: "center",
//   },
//   allOfferImage: {
//     width: 80,
//     height: 80,
//     borderRadius: 8,
//     marginRight: 12,
//   },
//   allOfferContent: {
//     flex: 1,
//   },
//   allOfferName: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#000000",
//     marginBottom: 4,
//   },
//   addButton: {
//     backgroundColor: "#2E7D32",
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   addButtonText: {
//     fontSize: 18,
//     color: "#FFFFFF",
//     fontWeight: "600",
//   },
// });

// export default HomeScreenStyle;

// import { StyleSheet, Dimensions, Platform } from "react-native";

// const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

// const HomeScreenStyle = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: "#FFFFFF",
//   },
//   container: {
//     flex: 1,
//     backgroundColor: "#F8F9FA",
//   },
//   scrollContent: {
//     paddingBottom: 10,
//   },

//   // Header Styles - Made more compact
//   header: {
//     backgroundColor: "#FFFFFF",
//     paddingHorizontal: 16,
//     paddingTop: 8,
//     paddingBottom: 12,
//     borderBottomWidth: 1,
//     borderBottomColor: "#E5E5E5",
//   },
//   locationSection: {
//     marginTop: 4,
//   },
//   locationHeader: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//   },
//   deliverText: {
//     fontSize: 12,
//     color: "#666666",
//     fontWeight: "500",
//   },
//   cartIcon: {
//     padding: 6,
//   },
//   cartIconText: {
//     fontSize: 16,
//   },
//   locationAddress: {
//     fontSize: 16,
//     fontWeight: "700",
//     color: "#000000",
//     marginTop: 2,
//   },
//   locationDetail: {
//     fontSize: 12,
//     color: "#666666",
//     marginTop: 1,
//   },

//   // Offers Carousel Section - Made more compact
//   offersCarouselSection: {
//     paddingVertical: 12,
//     backgroundColor: "#FFFFFF",
//   },
//   carouselContainer: {
//     alignItems: "center",
//   },
//   carouselContent: {
//     paddingHorizontal: 8,
//   },
//   offerCard: {
//     width: screenWidth - 60,
//     height: 150, // Reduced height
//     borderRadius: 12,
//     marginHorizontal: 6,
//     backgroundColor: "#FFFFFF",
//     shadowColor: "#000",
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//     overflow: "hidden",
//   },
//   offerImage: {
//     width: "100%",
//     height: 90, // Reduced height
//     resizeMode: "cover",
//   },
//   offerContent: {
//     padding: 8,
//   },
//   offerName: {
//     fontSize: 14,
//     fontWeight: "700",
//     color: "#000000",
//     marginBottom: 2,
//   },
//   ratingContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 4,
//   },
//   rating: {
//     fontSize: 10,
//     color: "#666666",
//     fontWeight: "500",
//   },
//   priceContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   originalPrice: {
//     fontSize: 12,
//     color: "#999999",
//     textDecorationLine: "line-through",
//     marginRight: 6,
//   },
//   discountedPrice: {
//     fontSize: 14,
//     fontWeight: "700",
//     color: "#2E7D32",
//   },

//   // Search Styles - Made more compact
//   searchSection: {
//     paddingHorizontal: 16,
//     marginVertical: 12,
//   },
//   searchContainer: {
//     backgroundColor: "#FFFFFF",
//     borderRadius: 10,
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     shadowColor: "#000",
//     shadowOffset: {
//       width: 0,
//       height: 1,
//     },
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//     elevation: 2,
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//   },
//   searchInput: {
//     fontSize: 14,
//     color: "#000000",
//     flex: 1,
//   },
//   filterButton: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#2E7D32",
//     paddingHorizontal: 10,
//     paddingVertical: 4,
//     borderRadius: 6,
//   },
//   filterIcon: {
//     fontSize: 12,
//     color: "#FFFFFF",
//     marginRight: 4,
//   },
//   filterText: {
//     fontSize: 11,
//     color: "#FFFFFF",
//     fontWeight: "600",
//   },

//   // Categories Styles - Made more compact
//   categoriesSection: {
//     paddingHorizontal: 16,
//     marginBottom: 20,
//     backgroundColor: "#FFFFFF",
//     paddingVertical: 16,
//   },
//   sectionTitle: {
//     fontSize: 18,
//     fontWeight: "700",
//     color: "#000000",
//     marginBottom: 12,
//   },
//   categoriesGrid: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "space-between",
//   },
//   categoryItem: {
//     width: "23%",
//     alignItems: "center",
//     marginBottom: 16,
//   },
//   categoryIcon: {
//     width: 50, // Reduced size
//     height: 50, // Reduced size
//     borderRadius: 25,
//     backgroundColor: "#FFFFFF",
//     justifyContent: "center",
//     alignItems: "center",
//     marginBottom: 6,
//     shadowColor: "#000",
//     shadowOffset: {
//       width: 0,
//       height: 1,
//     },
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//     elevation: 2,
//   },
//   categoryImage: {
//     width: 24, // Reduced size
//     height: 24, // Reduced size
//     resizeMode: "contain",
//   },
//   categoryName: {
//     fontSize: 10,
//     fontWeight: "500",
//     color: "#000000",
//     textAlign: "center",
//   },

//   // Offers Section Styles - Made more compact
//   offersSection: {
//     paddingHorizontal: 16,
//     marginBottom: 20,
//     backgroundColor: "#FFFFFF",
//     paddingVertical: 16,
//   },
//   offersHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 12,
//   },
//   viewAllText: {
//     fontSize: 12,
//     color: "#2E7D32",
//     fontWeight: "600",
//   },
//   offersGrid: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "space-between",
//   },
//   offerGridItem: {
//     width: "48%",
//     backgroundColor: "#F8F9FA",
//     borderRadius: 10,
//     marginBottom: 12,
//     padding: 8,
//     shadowColor: "#000",
//     shadowOffset: {
//       width: 0,
//       height: 1,
//     },
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//     elevation: 2,
//   },
//   offerGridImage: {
//     width: "100%",
//     height: 80, // Reduced height
//     resizeMode: "cover",
//     borderRadius: 6,
//     marginBottom: 6,
//   },
//   offerGridContent: {
//     paddingHorizontal: 2,
//   },
//   offerGridName: {
//     fontSize: 12,
//     fontWeight: "600",
//     color: "#000000",
//     marginBottom: 2,
//   },

//   // Pagination Styles - Made smaller
//   pagination: {
//     flexDirection: "row",
//     justifyContent: "center",
//     alignItems: "center",
//     marginTop: 8,
//   },
//   paginationDot: {
//     width: 6,
//     height: 6,
//     borderRadius: 3,
//     backgroundColor: "#CCCCCC",
//     marginHorizontal: 3,
//   },
//   paginationDotActive: {
//     backgroundColor: "#2E7D32",
//     width: 16,
//   },

//   // Modal Styles - Made more compact
//   modalContainer: {
//     flex: 1,
//     backgroundColor: "#FFFFFF",
//   },
//   modalHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//     borderBottomWidth: 1,
//     borderBottomColor: "#E5E5E5",
//   },
//   modalTitle: {
//     fontSize: 18,
//     fontWeight: "700",
//     color: "#000000",
//   },
//   closeButton: {
//     padding: 6,
//   },
//   closeButtonText: {
//     fontSize: 18,
//     color: "#666666",
//     fontWeight: "300",
//   },
//   modalContent: {
//     padding: 16,
//   },
//   allOfferItem: {
//     flexDirection: "row",
//     backgroundColor: "#F8F9FA",
//     borderRadius: 10,
//     padding: 12,
//     marginBottom: 8,
//     alignItems: "center",
//   },
//   allOfferImage: {
//     width: 60, // Reduced size
//     height: 60, // Reduced size
//     borderRadius: 6,
//     marginRight: 10,
//   },
//   allOfferContent: {
//     flex: 1,
//   },
//   allOfferName: {
//     fontSize: 14,
//     fontWeight: "600",
//     color: "#000000",
//     marginBottom: 2,
//   },
//   addButton: {
//     backgroundColor: "#2E7D32",
//     width: 32, // Reduced size
//     height: 32, // Reduced size
//     borderRadius: 16,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   addButtonText: {
//     fontSize: 16,
//     color: "#FFFFFF",
//     fontWeight: "600",
//   },
// });

// export default HomeScreenStyle;

import { StyleSheet, Dimensions, Platform } from "react-native";

const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

const HomeScreenStyle = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  scrollContent: {
    paddingBottom: 10,
  },

  // Header Styles
  header: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5E5",
  },
  locationSection: {
    marginTop: 4,
  },
  locationHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  deliverText: {
    fontSize: 12,
    color: "#666666",
    fontWeight: "500",
  },
  cartIcon: {
    padding: 6,
  },
  cartIconText: {
    fontSize: 16,
  },
  locationAddress: {
    fontSize: 16,
    fontWeight: "700",
    color: "#000000",
    marginTop: 2,
  },
  locationDetail: {
    fontSize: 12,
    color: "#666666",
    marginTop: 1,
  },

  // Offers Carousel Section - Only images
  offersCarouselSection: {
    paddingVertical: 12,
    backgroundColor: "#FFFFFF",
  },
  carouselContainer: {
    alignItems: "center",
  },
  carouselContent: {
    paddingHorizontal: 8,
  },
  offerCard: {
    width: screenWidth - 60,
    height: 150,
    borderRadius: 12,
    marginHorizontal: 6,
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: "hidden",
  },
  offerImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  // Search Styles
  searchSection: {
    paddingHorizontal: 16,
    marginVertical: 12,
  },
  searchContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  searchInput: {
    fontSize: 14,
    color: "#000000",
    flex: 1,
  },
  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2E7D32",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  filterIcon: {
    fontSize: 12,
    color: "#FFFFFF",
    marginRight: 4,
  },
  filterText: {
    fontSize: 11,
    color: "#FFFFFF",
    fontWeight: "600",
  },

  // Categories Styles
  categoriesSection: {
    paddingHorizontal: 16,
    marginBottom: 20,
    backgroundColor: "#FFFFFF",
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#000000",
    marginBottom: 12,
  },
  categoriesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  categoryItem: {
    width: "23%",
    alignItems: "center",
    marginBottom: 16,
  },
  categoryIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 6,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  categoryImage: {
    width: 24,
    height: 24,
    resizeMode: "contain",
  },
  categoryName: {
    fontSize: 10,
    fontWeight: "500",
    color: "#000000",
    textAlign: "center",
  },

  // Offers Section Styles - With text
  offersSection: {
    paddingHorizontal: 16,
    marginBottom: 20,
    backgroundColor: "#FFFFFF",
    paddingVertical: 16,
  },
  offersHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  viewAllText: {
    fontSize: 12,
    color: "#2E7D32",
    fontWeight: "600",
  },
  offersGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  offerGridItem: {
    width: "48%",
    backgroundColor: "#F8F9FA",
    borderRadius: 10,
    marginBottom: 16,
    padding: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  offerGridImage: {
    width: "100%",
    height: 80,
    resizeMode: "cover",
    borderRadius: 6,
    marginBottom: 8,
  },
  offerGridContent: {
    paddingHorizontal: 2,
  },
  offerGridName: {
    fontSize: 12,
    fontWeight: "600",
    color: "#000000",
    marginBottom: 2,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  rating: {
    fontSize: 10,
    color: "#666666",
    fontWeight: "500",
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  originalPrice: {
    fontSize: 12,
    color: "#999999",
    textDecorationLine: "line-through",
    marginRight: 6,
  },
  discountedPrice: {
    fontSize: 14,
    fontWeight: "700",
    color: "#2E7D32",
  },

  // Pagination Styles
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
  },
  paginationDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#CCCCCC",
    marginHorizontal: 3,
  },
  paginationDotActive: {
    backgroundColor: "#2E7D32",
    width: 16,
  },

  // Modal Styles - With text
  modalContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5E5",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#000000",
  },
  closeButton: {
    padding: 6,
  },
  closeButtonText: {
    fontSize: 18,
    color: "#666666",
    fontWeight: "300",
  },
  modalContent: {
    padding: 16,
  },
  allOfferItem: {
    flexDirection: "row",
    backgroundColor: "#F8F9FA",
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    alignItems: "center",
  },
  allOfferImage: {
    width: 60,
    height: 60,
    borderRadius: 6,
    marginRight: 10,
  },
  allOfferContent: {
    flex: 1,
  },
  allOfferName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000000",
    marginBottom: 2,
  },
  addButton: {
    backgroundColor: "#2E7D32",
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  addButtonText: {
    fontSize: 16,
    color: "#FFFFFF",
    fontWeight: "600",
  },
});

export default HomeScreenStyle;
