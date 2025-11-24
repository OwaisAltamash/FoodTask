// import { StyleSheet, Dimensions } from "react-native";

// const { width } = Dimensions.get("window");

// const CartStyle = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#FFFFFF",
//   },
//   header: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//     paddingHorizontal: 20,
//     paddingTop: 60,
//     paddingBottom: 20,
//     backgroundColor: "#FFFFFF",
//     borderBottomWidth: 1,
//     borderBottomColor: "#F0F0F0",
//   },
//   backButton: {
//     padding: 5,
//   },
//   headerTitle: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: "#333",
//   },
//   placeholder: {
//     width: 24,
//   },
//   scrollView: {
//     flex: 1,
//     paddingHorizontal: 20,
//   },
//   sectionTitle: {
//     fontSize: 20,
//     fontWeight: "bold",
//     color: "#333",
//     marginTop: 20,
//     marginBottom: 15,
//   },
//   cartItem: {
//     marginBottom: 15,
//   },
//   itemHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 5,
//   },
//   itemName: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#333",
//     flex: 1,
//   },
//   deleteButton: {
//     padding: 5,
//   },
//   priceRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 8,
//   },
//   originalPrice: {
//     fontSize: 14,
//     color: "#999",
//     textDecorationLine: "line-through",
//   },
//   finalPrice: {
//     fontSize: 16,
//     fontWeight: "bold",
//     color: "#333",
//   },
//   addonsContainer: {
//     marginLeft: 10,
//     marginBottom: 10,
//   },
//   addonItem: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 5,
//   },
//   addonName: {
//     fontSize: 14,
//     color: "#666",
//   },
//   addonPrice: {
//     fontSize: 14,
//     color: "#666",
//   },
//   quantityContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "flex-start",
//     marginTop: 10,
//   },
//   quantityButton: {
//     width: 30,
//     height: 30,
//     borderRadius: 15,
//     backgroundColor: "#F5F5F5",
//     justifyContent: "center",
//     alignItems: "center",
//     borderWidth: 1,
//     borderColor: "#E0E0E0",
//   },
//   quantityText: {
//     fontSize: 16,
//     fontWeight: "600",
//     marginHorizontal: 15,
//     color: "#333",
//   },
//   divider: {
//     height: 1,
//     backgroundColor: "#E0E0E0",
//     marginVertical: 15,
//   },
//   addItemsButton: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     paddingVertical: 15,
//     borderWidth: 1,
//     borderColor: "#FF6B6B",
//     borderStyle: "dashed",
//     borderRadius: 8,
//     marginBottom: 20,
//   },
//   addItemsText: {
//     fontSize: 16,
//     color: "#FF6B6B",
//     fontWeight: "600",
//     marginLeft: 8,
//   },
//   sectionContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//     paddingVertical: 10,
//   },
//   sectionLabel: {
//     fontSize: 16,
//     color: "#666",
//     flex: 1,
//   },
//   sectionValue: {
//     flex: 2,
//     alignItems: "flex-end",
//   },
//   addressTitle: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#333",
//   },
//   addressText: {
//     fontSize: 14,
//     color: "#666",
//     marginTop: 2,
//   },
//   paymentText: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#333",
//     flex: 2,
//     textAlign: "right",
//   },
//   promotionText: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#333",
//     flex: 2,
//     textAlign: "right",
//   },
//   priceSection: {
//     backgroundColor: "#F8F8F8",
//     borderRadius: 12,
//     padding: 20,
//     marginVertical: 10,
//   },
//   priceLabel: {
//     fontSize: 16,
//     color: "#666",
//   },
//   priceValue: {
//     fontSize: 16,
//     color: "#333",
//     fontWeight: "500",
//   },
//   freeText: {
//     fontSize: 16,
//     color: "#4CAF50",
//     fontWeight: "500",
//   },
//   discountText: {
//     fontSize: 16,
//     color: "#FF6B6B",
//     fontWeight: "500",
//   },
//   totalRow: {
//     marginTop: 10,
//     paddingTop: 10,
//     borderTopWidth: 1,
//     borderTopColor: "#E0E0E0",
//   },
//   totalLabel: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: "#333",
//   },
//   totalValue: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: "#333",
//   },
//   footer: {
//     paddingHorizontal: 20,
//     paddingVertical: 15,
//     backgroundColor: "#FFFFFF",
//     borderTopWidth: 1,
//     borderTopColor: "#F0F0F0",
//   },
//   placeOrderButton: {
//     backgroundColor: "#FF6B6B",
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//     paddingHorizontal: 20,
//     paddingVertical: 15,
//     borderRadius: 12,
//     shadowColor: "#000",
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.1,
//     shadowRadius: 3.84,
//     elevation: 5,
//   },
//   placeOrderText: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: "#FFFFFF",
//   },
//   totalBadge: {
//     backgroundColor: "#FFFFFF",
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     borderRadius: 20,
//   },
//   totalBadgeText: {
//     fontSize: 16,
//     fontWeight: "bold",
//     color: "#FF6B6B",
//   },
// });

// export default CartStyle;

import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

const CartStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  placeholder: {
    width: 24,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginTop: 20,
    marginBottom: 15,
  },
  cartItem: {
    marginBottom: 15,
  },
  itemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 5,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    flex: 1,
  },
  deleteButton: {
    padding: 5,
  },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  originalPrice: {
    fontSize: 14,
    color: "#999",
    textDecorationLine: "line-through",
  },
  finalPriceContainer: {
    alignItems: "flex-end",
  },
  finalPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  addonsTotal: {
    fontSize: 12,
    color: "#666",
    marginTop: 2,
  },
  itemTotal: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FF6B6B",
    marginTop: 4,
  },
  addonsContainer: {
    marginLeft: 10,
    marginBottom: 10,
  },
  addonItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 5,
  },
  addonName: {
    fontSize: 14,
    color: "#666",
  },
  addonPrice: {
    fontSize: 14,
    color: "#666",
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    marginTop: 10,
  },
  quantityButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  quantityText: {
    fontSize: 16,
    fontWeight: "600",
    marginHorizontal: 15,
    color: "#333",
  },
  divider: {
    height: 1,
    backgroundColor: "#E0E0E0",
    marginVertical: 15,
  },
  addItemsButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 15,
    borderWidth: 1,
    borderColor: "#FF6B6B",
    borderStyle: "dashed",
    borderRadius: 8,
    marginBottom: 20,
  },
  addItemsText: {
    fontSize: 16,
    color: "#FF6B6B",
    fontWeight: "600",
    marginLeft: 8,
  },
  sectionWrapper: {
    marginBottom: 10,
  },
  sectionContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,
  },
  sectionLabel: {
    fontSize: 16,
    color: "#666",
    flex: 1,
  },
  sectionValue: {
    flex: 2,
    alignItems: "flex-end",
  },
  addressTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  addressText: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  paymentText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    flex: 2,
    textAlign: "right",
  },
  promotionText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    flex: 2,
    textAlign: "right",
  },
  optionsContainer: {
    backgroundColor: "#F8F8F8",
    borderRadius: 8,
    padding: 15,
    marginTop: 10,
  },
  optionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 6,
    marginBottom: 8,
  },
  selectedOption: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#FF6B6B",
  },
  optionRadio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#CCCCCC",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  radioSelected: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#FF6B6B",
  },
  optionContent: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 2,
  },
  optionSubtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  discountText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FF6B6B",
  },
  priceSection: {
    backgroundColor: "#F8F8F8",
    borderRadius: 12,
    padding: 20,
    marginVertical: 10,
  },
  priceLabel: {
    fontSize: 16,
    color: "#666",
  },
  priceValue: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
  freeText: {
    fontSize: 16,
    color: "#4CAF50",
    fontWeight: "500",
  },
  discountText: {
    fontSize: 16,
    color: "#FF6B6B",
    fontWeight: "500",
  },
  totalRow: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  totalValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  footer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
  },
  placeOrderButton: {
    backgroundColor: "#FF6B6B",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  placeOrderText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  totalBadge: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  totalBadgeText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FF6B6B",
  },
});

export default CartStyle;
