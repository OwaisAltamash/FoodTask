// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   ScrollView,
//   TouchableOpacity,
//   Image,
//   Alert,
// } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import { Ionicons } from "@expo/vector-icons";
// import CartStyle from "./CartStyle";

// const Cart = () => {
//   const navigation = useNavigation();

//   // Initial cart state
//   const [cartItems, setCartItems] = useState([
//     {
//       id: 1,
//       name: "Chicken Burger",
//       basePrice: 10.0,
//       finalPrice: 6.0,
//       quantity: 1,
//       addons: [
//         { id: 1, name: "Add Cheese", price: 0.5 },
//         { id: 2, name: "Add Meat (Extra Party)", price: 2.0 },
//       ],
//     },
//     {
//       id: 2,
//       name: "Ramen Noodles",
//       basePrice: 22.0,
//       finalPrice: 15.0,
//       quantity: 1,
//       addons: [],
//     },
//     {
//       id: 3,
//       name: "Cherry Tomato Salad",
//       basePrice: 8.0,
//       finalPrice: 8.0,
//       quantity: 1,
//       addons: [],
//     },
//   ]);

//   const [deliveryAddress, setDeliveryAddress] = useState({
//     title: "Home",
//     address: "221B Baker Street, London, United K...",
//     selected: true,
//   });

//   const [paymentMethod, setPaymentMethod] = useState({
//     method: "Cash",
//     selected: true,
//   });

//   const [promotions, setPromotions] = useState({
//     applied: "GETS SHIPPING PICK",
//     discount: 6.3,
//   });

//   // Calculate totals
//   const subtotal = cartItems.reduce(
//     (sum, item) => sum + item.finalPrice * item.quantity,
//     0
//   );
//   const deliveryFee = promotions.applied ? 0 : 2.99; // Free delivery with promotion
//   const discount = promotions.discount || 0;
//   const total = subtotal + deliveryFee - discount;

//   const handleDeleteItem = (itemId) => {
//     Alert.alert(
//       "Remove Item",
//       "Are you sure you want to remove this item from your cart?",
//       [
//         { text: "Cancel", style: "cancel" },
//         {
//           text: "Remove",
//           style: "destructive",
//           onPress: () => {
//             setCartItems(cartItems.filter((item) => item.id !== itemId));
//           },
//         },
//       ]
//     );
//   };

//   const handleQuantityChange = (itemId, change) => {
//     setCartItems(
//       cartItems.map((item) => {
//         if (item.id === itemId) {
//           const newQuantity = item.quantity + change;
//           if (newQuantity >= 1) {
//             return { ...item, quantity: newQuantity };
//           }
//         }
//         return item;
//       })
//     );
//   };

//   const handleDeliveryPress = () => {
//     // Navigate to delivery address selection screen
//     navigation.navigate("DeliveryAddress");
//   };

//   const handlePaymentPress = () => {
//     // Navigate to payment method selection screen
//     navigation.navigate("PaymentMethod");
//   };

//   const handlePromotionsPress = () => {
//     // Navigate to promotions screen
//     navigation.navigate("Promotions");
//   };

//   const handleAddItems = () => {
//     navigation.navigate("HomeScreen");
//   };

//   const handlePlaceOrder = () => {
//     navigation.navigate("Promotion");
//   };

//   const renderCartItem = (item) => (
//     <View key={item.id} style={CartStyle.cartItem}>
//       <View style={CartStyle.itemHeader}>
//         <Text style={CartStyle.itemName}>{item.name}</Text>
//         <TouchableOpacity
//           onPress={() => handleDeleteItem(item.id)}
//           style={CartStyle.deleteButton}
//         >
//           <Ionicons name="trash-outline" size={20} color="#FF6B6B" />
//         </TouchableOpacity>
//       </View>

//       <View style={CartStyle.priceRow}>
//         <Text style={CartStyle.originalPrice}>
//           £{item.basePrice.toFixed(2)}
//         </Text>
//         <Text style={CartStyle.finalPrice}>£{item.finalPrice.toFixed(2)}</Text>
//       </View>

//       {item.addons && item.addons.length > 0 && (
//         <View style={CartStyle.addonsContainer}>
//           {item.addons.map((addon, index) => (
//             <View key={addon.id} style={CartStyle.addonItem}>
//               <Text style={CartStyle.addonName}>{addon.name}</Text>
//               <Text style={CartStyle.addonPrice}>
//                 £{addon.price.toFixed(2)}
//               </Text>
//             </View>
//           ))}
//         </View>
//       )}

//       <View style={CartStyle.quantityContainer}>
//         <TouchableOpacity
//           style={CartStyle.quantityButton}
//           onPress={() => handleQuantityChange(item.id, -1)}
//         >
//           <Ionicons name="remove" size={16} color="#333" />
//         </TouchableOpacity>

//         <Text style={CartStyle.quantityText}>{item.quantity}</Text>

//         <TouchableOpacity
//           style={CartStyle.quantityButton}
//           onPress={() => handleQuantityChange(item.id, 1)}
//         >
//           <Ionicons name="add" size={16} color="#333" />
//         </TouchableOpacity>
//       </View>

//       <View style={CartStyle.divider} />
//     </View>
//   );

//   return (
//     <View style={CartStyle.container}>
//       {/* Header */}
//       <View style={CartStyle.header}>
//         <TouchableOpacity
//           style={CartStyle.backButton}
//           onPress={() => navigation.goBack()}
//         >
//           <Ionicons name="arrow-back" size={24} color="#333" />
//         </TouchableOpacity>
//         <Text style={CartStyle.headerTitle}>My Basket</Text>
//         <View style={CartStyle.placeholder} />
//       </View>

//       <ScrollView
//         style={CartStyle.scrollView}
//         showsVerticalScrollIndicator={false}
//       >
//         {/* Order Summary */}
//         <Text style={CartStyle.sectionTitle}>Order Summary</Text>

//         {/* Cart Items */}
//         {cartItems.map(renderCartItem)}

//         {/* Add More Items */}
//         <TouchableOpacity
//           style={CartStyle.addItemsButton}
//           onPress={handleAddItems}
//         >
//           <Ionicons name="add-circle-outline" size={20} color="#FF6B6B" />
//           <Text style={CartStyle.addItemsText}>Add Items</Text>
//         </TouchableOpacity>

//         {/* Delivery Address */}
//         <TouchableOpacity
//           style={CartStyle.sectionContainer}
//           onPress={handleDeliveryPress}
//         >
//           <Text style={CartStyle.sectionLabel}>Deliver to</Text>
//           <View style={CartStyle.sectionValue}>
//             <Text style={CartStyle.addressTitle}>{deliveryAddress.title}</Text>
//             <Text style={CartStyle.addressText}>{deliveryAddress.address}</Text>
//           </View>
//           <Ionicons name="chevron-forward" size={20} color="#666" />
//         </TouchableOpacity>

//         <View style={CartStyle.divider} />

//         {/* Payment Method */}
//         <TouchableOpacity
//           style={CartStyle.sectionContainer}
//           onPress={handlePaymentPress}
//         >
//           <Text style={CartStyle.sectionLabel}>Payment method</Text>
//           <Text style={CartStyle.paymentText}>{paymentMethod.method}</Text>
//           <Ionicons name="chevron-forward" size={20} color="#666" />
//         </TouchableOpacity>

//         <View style={CartStyle.divider} />

//         {/* Promotions */}
//         <TouchableOpacity
//           style={CartStyle.sectionContainer}
//           onPress={handlePromotionsPress}
//         >
//           <Text style={CartStyle.sectionLabel}>Promotions</Text>
//           <Text style={CartStyle.promotionText}>
//             {promotions.applied || "Select Your Discounts"}
//           </Text>
//           <Ionicons name="chevron-forward" size={20} color="#666" />
//         </TouchableOpacity>

//         <View style={CartStyle.divider} />

//         {/* Price Breakdown */}
//         <View style={CartStyle.priceSection}>
//           <View style={CartStyle.priceRow}>
//             <Text style={CartStyle.priceLabel}>Subtotal</Text>
//             <Text style={CartStyle.priceValue}>£{subtotal.toFixed(2)}</Text>
//           </View>

//           <View style={CartStyle.priceRow}>
//             <Text style={CartStyle.priceLabel}>Delivery Fee</Text>
//             <Text
//               style={
//                 deliveryFee === 0 ? CartStyle.freeText : CartStyle.priceValue
//               }
//             >
//               {deliveryFee === 0 ? "FREE" : `£${deliveryFee.toFixed(2)}`}
//             </Text>
//           </View>

//           {discount > 0 && (
//             <View style={CartStyle.priceRow}>
//               <Text style={CartStyle.priceLabel}>Discount</Text>
//               <Text style={CartStyle.discountText}>
//                 - £{discount.toFixed(2)}
//               </Text>
//             </View>
//           )}

//           <View style={[CartStyle.priceRow, CartStyle.totalRow]}>
//             <Text style={CartStyle.totalLabel}>Total</Text>
//             <Text style={CartStyle.totalValue}>£{total.toFixed(2)}</Text>
//           </View>
//         </View>
//       </ScrollView>

//       {/* Place Order Button */}
//       <View style={CartStyle.footer}>
//         <TouchableOpacity
//           style={CartStyle.placeOrderButton}
//           onPress={handlePlaceOrder}
//         >
//           <Text style={CartStyle.placeOrderText}>Place Order</Text>
//           <View style={CartStyle.totalBadge}>
//             <Text style={CartStyle.totalBadgeText}>£{total.toFixed(2)}</Text>
//           </View>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// };

// export default Cart;

import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import CartStyle from "./CartStyle";

const Cart = () => {
  const navigation = useNavigation();

  // Initial cart state
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Chicken Burger",
      basePrice: 10.0,
      finalPrice: 6.0,
      quantity: 1,
      addons: [
        { id: 1, name: "Add Cheese", price: 0.5 },
        { id: 2, name: "Add Meat (Extra Party)", price: 2.0 },
      ],
    },
    {
      id: 2,
      name: "Ramen Noodles",
      basePrice: 22.0,
      finalPrice: 15.0,
      quantity: 1,
      addons: [],
    },
    {
      id: 3,
      name: "Cherry Tomato Salad",
      basePrice: 8.0,
      finalPrice: 8.0,
      quantity: 1,
      addons: [],
    },
  ]);

  const [deliveryAddress, setDeliveryAddress] = useState({
    title: "Home",
    address: "221B Baker Street, London, United K...",
    selected: true,
  });

  const [paymentMethod, setPaymentMethod] = useState({
    method: "Cash",
    selected: true,
  });

  const [promotions, setPromotions] = useState({
    applied: "GETS SHIPPING PICK",
    discount: 6.3,
  });

  // State for expanded sections
  const [expandedSections, setExpandedSections] = useState({
    delivery: false,
    payment: false,
    promotions: false,
  });

  // Calculate item total price including addons
  const calculateItemTotal = (item) => {
    const addonsTotal = item.addons.reduce(
      (sum, addon) => sum + addon.price,
      0
    );
    return (item.finalPrice + addonsTotal) * item.quantity;
  };

  // Calculate totals
  const subtotal = cartItems.reduce(
    (sum, item) => sum + calculateItemTotal(item),
    0
  );
  const deliveryFee = promotions.applied ? 0 : 2.99;
  const discount = promotions.discount || 0;
  const total = subtotal + deliveryFee - discount;

  const handleDeleteItem = (itemId) => {
    Alert.alert(
      "Remove Item",
      "Are you sure you want to remove this item from your cart?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Remove",
          style: "destructive",
          onPress: () => {
            setCartItems(cartItems.filter((item) => item.id !== itemId));
          },
        },
      ]
    );
  };

  const handleQuantityChange = (itemId, change) => {
    setCartItems(
      cartItems.map((item) => {
        if (item.id === itemId) {
          const newQuantity = item.quantity + change;
          if (newQuantity >= 1) {
            return { ...item, quantity: newQuantity };
          }
        }
        return item;
      })
    );
  };

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleAddItems = () => {
    navigation.navigate("HomeScreen");
  };

  const handlePlaceOrder = () => {
    navigation.navigate("Promotion");
  };

  // Static options for selection
  const deliveryOptions = [
    {
      id: 1,
      title: "Home",
      address: "221B Baker Street, London, United Kingdom",
      selected: true,
    },
    {
      id: 2,
      title: "Work",
      address: "123 Business Ave, London, United Kingdom",
      selected: false,
    },
    {
      id: 3,
      title: "Other",
      address: "456 Park Lane, London, United Kingdom",
      selected: false,
    },
  ];

  const paymentOptions = [
    { id: 1, method: "Cash", selected: true },
    { id: 2, method: "Credit Card", selected: false },
    { id: 3, method: "Debit Card", selected: false },
    { id: 4, method: "PayPal", selected: false },
  ];

  const promotionOptions = [
    {
      id: 1,
      code: "GETS SHIPPING PICK",
      discount: 6.3,
      description: "Free shipping on orders above £20",
    },
    {
      id: 2,
      code: "WELCOME10",
      discount: 10,
      description: "10% off on your first order",
    },
    {
      id: 3,
      code: "SAVE5",
      discount: 5,
      description: "£5 off on orders above £30",
    },
  ];

  const handleSelectDelivery = (option) => {
    setDeliveryAddress({
      title: option.title,
      address: option.address,
      selected: true,
    });
    setExpandedSections((prev) => ({ ...prev, delivery: false }));
  };

  const handleSelectPayment = (option) => {
    setPaymentMethod({
      method: option.method,
      selected: true,
    });
    setExpandedSections((prev) => ({ ...prev, payment: false }));
  };

  const handleSelectPromotion = (option) => {
    setPromotions({
      applied: option.code,
      discount: option.discount,
    });
    setExpandedSections((prev) => ({ ...prev, promotions: false }));
  };

  const renderCartItem = (item) => {
    const itemTotal = calculateItemTotal(item);
    const addonsTotal = item.addons.reduce(
      (sum, addon) => sum + addon.price,
      0
    );

    return (
      <View key={item.id} style={CartStyle.cartItem}>
        <View style={CartStyle.itemHeader}>
          <Text style={CartStyle.itemName}>{item.name}</Text>
          <TouchableOpacity
            onPress={() => handleDeleteItem(item.id)}
            style={CartStyle.deleteButton}
          >
            <Ionicons name="trash-outline" size={20} color="#FF6B6B" />
          </TouchableOpacity>
        </View>

        <View style={CartStyle.priceRow}>
          <Text style={CartStyle.originalPrice}>
            £{item.basePrice.toFixed(2)}
          </Text>
          <View style={CartStyle.finalPriceContainer}>
            <Text style={CartStyle.finalPrice}>
              £{item.finalPrice.toFixed(2)}
            </Text>
            {addonsTotal > 0 && (
              <Text style={CartStyle.addonsTotal}>
                + £{addonsTotal.toFixed(2)} addons
              </Text>
            )}
            <Text style={CartStyle.itemTotal}>
              Item Total: £{itemTotal.toFixed(2)}
            </Text>
          </View>
        </View>

        {item.addons && item.addons.length > 0 && (
          <View style={CartStyle.addonsContainer}>
            {item.addons.map((addon, index) => (
              <View key={addon.id} style={CartStyle.addonItem}>
                <Text style={CartStyle.addonName}>{addon.name}</Text>
                <Text style={CartStyle.addonPrice}>
                  £{addon.price.toFixed(2)}
                </Text>
              </View>
            ))}
          </View>
        )}

        <View style={CartStyle.quantityContainer}>
          <TouchableOpacity
            style={CartStyle.quantityButton}
            onPress={() => handleQuantityChange(item.id, -1)}
          >
            <Ionicons name="remove" size={16} color="#333" />
          </TouchableOpacity>

          <Text style={CartStyle.quantityText}>{item.quantity}</Text>

          <TouchableOpacity
            style={CartStyle.quantityButton}
            onPress={() => handleQuantityChange(item.id, 1)}
          >
            <Ionicons name="add" size={16} color="#333" />
          </TouchableOpacity>
        </View>

        <View style={CartStyle.divider} />
      </View>
    );
  };

  return (
    <View style={CartStyle.container}>
      {/* Header */}
      <View style={CartStyle.header}>
        <TouchableOpacity
          style={CartStyle.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={CartStyle.headerTitle}>My Basket</Text>
        <View style={CartStyle.placeholder} />
      </View>

      <ScrollView
        style={CartStyle.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Order Summary */}
        <Text style={CartStyle.sectionTitle}>Order Summary</Text>

        {/* Cart Items */}
        {cartItems.map(renderCartItem)}

        {/* Add More Items */}
        <TouchableOpacity
          style={CartStyle.addItemsButton}
          onPress={handleAddItems}
        >
          <Ionicons name="add-circle-outline" size={20} color="#FF6B6B" />
          <Text style={CartStyle.addItemsText}>Add Items</Text>
        </TouchableOpacity>

        {/* Delivery Address */}
        <View style={CartStyle.sectionWrapper}>
          <TouchableOpacity
            style={CartStyle.sectionContainer}
            onPress={() => toggleSection("delivery")}
          >
            <Text style={CartStyle.sectionLabel}>Deliver to</Text>
            <View style={CartStyle.sectionValue}>
              <Text style={CartStyle.addressTitle}>
                {deliveryAddress.title}
              </Text>
              <Text style={CartStyle.addressText}>
                {deliveryAddress.address}
              </Text>
            </View>
            <Ionicons
              name={
                expandedSections.delivery ? "chevron-down" : "chevron-forward"
              }
              size={20}
              color="#666"
            />
          </TouchableOpacity>

          {expandedSections.delivery && (
            <View style={CartStyle.optionsContainer}>
              {deliveryOptions.map((option) => (
                <TouchableOpacity
                  key={option.id}
                  style={[
                    CartStyle.optionItem,
                    deliveryAddress.title === option.title &&
                      CartStyle.selectedOption,
                  ]}
                  onPress={() => handleSelectDelivery(option)}
                >
                  <View style={CartStyle.optionRadio}>
                    {deliveryAddress.title === option.title && (
                      <View style={CartStyle.radioSelected} />
                    )}
                  </View>
                  <View style={CartStyle.optionContent}>
                    <Text style={CartStyle.optionTitle}>{option.title}</Text>
                    <Text style={CartStyle.optionSubtitle}>
                      {option.address}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        <View style={CartStyle.divider} />

        {/* Payment Method */}
        <View style={CartStyle.sectionWrapper}>
          <TouchableOpacity
            style={CartStyle.sectionContainer}
            onPress={() => toggleSection("payment")}
          >
            <Text style={CartStyle.sectionLabel}>Payment method</Text>
            <Text style={CartStyle.paymentText}>{paymentMethod.method}</Text>
            <Ionicons
              name={
                expandedSections.payment ? "chevron-down" : "chevron-forward"
              }
              size={20}
              color="#666"
            />
          </TouchableOpacity>

          {expandedSections.payment && (
            <View style={CartStyle.optionsContainer}>
              {paymentOptions.map((option) => (
                <TouchableOpacity
                  key={option.id}
                  style={[
                    CartStyle.optionItem,
                    paymentMethod.method === option.method &&
                      CartStyle.selectedOption,
                  ]}
                  onPress={() => handleSelectPayment(option)}
                >
                  <View style={CartStyle.optionRadio}>
                    {paymentMethod.method === option.method && (
                      <View style={CartStyle.radioSelected} />
                    )}
                  </View>
                  <Text style={CartStyle.optionTitle}>{option.method}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        <View style={CartStyle.divider} />

        {/* Promotions */}
        <View style={CartStyle.sectionWrapper}>
          <TouchableOpacity
            style={CartStyle.sectionContainer}
            onPress={() => toggleSection("promotions")}
          >
            <Text style={CartStyle.sectionLabel}>Promotions</Text>
            <Text style={CartStyle.promotionText}>
              {promotions.applied || "Select Your Discounts"}
            </Text>
            <Ionicons
              name={
                expandedSections.promotions ? "chevron-down" : "chevron-forward"
              }
              size={20}
              color="#666"
            />
          </TouchableOpacity>

          {expandedSections.promotions && (
            <View style={CartStyle.optionsContainer}>
              {promotionOptions.map((option) => (
                <TouchableOpacity
                  key={option.id}
                  style={[
                    CartStyle.optionItem,
                    promotions.applied === option.code &&
                      CartStyle.selectedOption,
                  ]}
                  onPress={() => handleSelectPromotion(option)}
                >
                  <View style={CartStyle.optionRadio}>
                    {promotions.applied === option.code && (
                      <View style={CartStyle.radioSelected} />
                    )}
                  </View>
                  <View style={CartStyle.optionContent}>
                    <Text style={CartStyle.optionTitle}>{option.code}</Text>
                    <Text style={CartStyle.optionSubtitle}>
                      {option.description}
                    </Text>
                    <Text style={CartStyle.discountText}>
                      - £{option.discount.toFixed(2)}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        <View style={CartStyle.divider} />

        {/* Price Breakdown */}
        <View style={CartStyle.priceSection}>
          <View style={CartStyle.priceRow}>
            <Text style={CartStyle.priceLabel}>Subtotal</Text>
            <Text style={CartStyle.priceValue}>£{subtotal.toFixed(2)}</Text>
          </View>

          <View style={CartStyle.priceRow}>
            <Text style={CartStyle.priceLabel}>Delivery Fee</Text>
            <Text
              style={
                deliveryFee === 0 ? CartStyle.freeText : CartStyle.priceValue
              }
            >
              {deliveryFee === 0 ? "FREE" : `£${deliveryFee.toFixed(2)}`}
            </Text>
          </View>

          {discount > 0 && (
            <View style={CartStyle.priceRow}>
              <Text style={CartStyle.priceLabel}>Discount</Text>
              <Text style={CartStyle.discountText}>
                - £{discount.toFixed(2)}
              </Text>
            </View>
          )}

          <View style={[CartStyle.priceRow, CartStyle.totalRow]}>
            <Text style={CartStyle.totalLabel}>Total</Text>
            <Text style={CartStyle.totalValue}>£{total.toFixed(2)}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Place Order Button */}
      <View style={CartStyle.footer}>
        <TouchableOpacity
          style={CartStyle.placeOrderButton}
          onPress={handlePlaceOrder}
        >
          <Text style={CartStyle.placeOrderText}>Place Order</Text>
          <View style={CartStyle.totalBadge}>
            <Text style={CartStyle.totalBadgeText}>£{total.toFixed(2)}</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Cart;
