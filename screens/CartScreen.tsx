import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  useWindowDimensions,
} from "react-native";
import React, { useState } from "react";
import { products } from "../data/product";

const COLORS = {
  primary: "#6366f1",
  primaryDark: "#4f46e5",
  secondary: "#8b5cf6",
  accent: "#f59e0b",
  background: "#f1f5f9",
  surface: "#ffffff",
  text: "#1e293b",
  textLight: "#64748b",
  success: "#10b981",
  danger: "#ef4444",
};

const ShoppingCart = () => {
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;
  const [promoCode, setPromoCode] = useState("");

  const cartItems = products.slice(0, 3);
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price || 0), 0);
  const discount = 0;
  const total = subtotal - discount;

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.background }}>
      {/* Header */}
      <View
        style={{
          backgroundColor: COLORS.primary,
          paddingTop: 60,
          paddingBottom: 30,
          paddingHorizontal: isTablet ? 32 : 20,
          borderBottomLeftRadius: 30,
          borderBottomRightRadius: 30,
        }}
      >
        <Text
          style={{
            fontSize: isTablet ? 32 : 26,
            fontWeight: "bold",
            color: "#fff",
            textAlign: "center",
          }}
        >
          ตะกร้าสินค้า 🛒
        </Text>
        <Text
          style={{
            fontSize: 16,
            color: "rgba(255,255,255,0.8)",
            textAlign: "center",
            marginTop: 8,
          }}
        >
          {cartItems.length} รายการในตะกร้า
        </Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: isTablet ? 32 : 16,
          paddingTop: 20,
          paddingBottom: 180,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Promo Code Section */}
        <View
          style={{
            backgroundColor: COLORS.surface,
            borderRadius: 20,
            padding: 20,
            marginBottom: 20,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 8,
            elevation: 3,
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: COLORS.text,
              marginBottom: 12,
            }}
          >
            🎁 มีโค้ดส่วนลด?
          </Text>
          <View style={{ flexDirection: "row", gap: 12 }}>
            <TextInput
              value={promoCode}
              onChangeText={setPromoCode}
              style={{
                flex: 1,
                borderWidth: 2,
                borderColor: "#e2e8f0",
                borderRadius: 14,
                paddingHorizontal: 16,
                paddingVertical: 14,
                fontSize: 16,
                backgroundColor: "#f8fafc",
              }}
              placeholder="กรอกโค้ด เช่น THANAKIT50"
              placeholderTextColor="#94a3b8"
            />
            <TouchableOpacity
              onPress={() => alert("ใช้โค้ดสำเร็จ!")}
              style={{
                backgroundColor: COLORS.primary,
                paddingHorizontal: 24,
                borderRadius: 14,
                justifyContent: "center",
              }}
            >
              <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 15 }}>
                ใช้โค้ด
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Cart Items */}
        {cartItems.map((p, index) => (
          <View
            key={p.id}
            style={{
              backgroundColor: COLORS.surface,
              borderRadius: 24,
              marginBottom: 16,
              padding: 16,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.06,
              shadowRadius: 10,
              elevation: 4,
              flexDirection: "row",
            }}
          >
            <Image
              source={{ uri: p.image }}
              style={{
                width: isTablet ? 120 : 100,
                height: isTablet ? 120 : 100,
                borderRadius: 16,
                backgroundColor: "#f1f5f9",
              }}
              resizeMode="cover"
            />
            <View style={{ flex: 1, marginLeft: 16, justifyContent: "space-between" }}>
              <View>
                <Text
                  style={{
                    fontSize: isTablet ? 18 : 16,
                    fontWeight: "700",
                    color: COLORS.text,
                    marginBottom: 4,
                  }}
                  numberOfLines={2}
                >
                  {p.name}
                </Text>
                <Text style={{ color: COLORS.textLight, fontSize: 14 }}>
                  หมวดหมู่: {p.category || "ทั่วไป"}
                </Text>
              </View>

              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: 12,
                }}
              >
                <Text
                  style={{
                    fontSize: isTablet ? 22 : 20,
                    fontWeight: "bold",
                    color: COLORS.primary,
                  }}
                >
                  ฿{(p.price || 0).toLocaleString()}
                </Text>

                {/* Quantity Controls */}
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <TouchableOpacity
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 12,
                      backgroundColor: "#f1f5f9",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 20,
                        fontWeight: "bold",
                        color: COLORS.textLight,
                      }}
                    >
                      −
                    </Text>
                  </TouchableOpacity>

                  <Text
                    style={{
                      marginHorizontal: 16,
                      fontSize: 18,
                      fontWeight: "700",
                      color: COLORS.text,
                    }}
                  >
                    1
                  </Text>

                  <TouchableOpacity
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 12,
                      backgroundColor: COLORS.primary,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Text
                      style={{ fontSize: 20, fontWeight: "bold", color: "#fff" }}
                    >
                      +
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* Delete Button */}
            <TouchableOpacity
              style={{
                position: "absolute",
                top: 12,
                right: 12,
                width: 32,
                height: 32,
                borderRadius: 10,
                backgroundColor: "#fef2f2",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ fontSize: 16 }}>🗑️</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      {/* Bottom Summary */}
      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: COLORS.surface,
          paddingHorizontal: isTablet ? 32 : 20,
          paddingTop: 20,
          paddingBottom: 30,
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.1,
          shadowRadius: 20,
          elevation: 20,
        }}
      >
        {/* Price Summary */}
        <View style={{ marginBottom: 16 }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <Text style={{ color: COLORS.textLight, fontSize: 16 }}>
              ยอดรวมสินค้า
            </Text>
            <Text style={{ color: COLORS.text, fontSize: 16, fontWeight: "600" }}>
              ฿{subtotal.toLocaleString()}
            </Text>
          </View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <Text style={{ color: COLORS.textLight, fontSize: 16 }}>
              ส่วนลด
            </Text>
            <Text style={{ color: COLORS.success, fontSize: 16, fontWeight: "600" }}>
              -฿{discount.toLocaleString()}
            </Text>
          </View>
          <View
            style={{
              height: 1,
              backgroundColor: "#e2e8f0",
              marginVertical: 12,
            }}
          />
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Text style={{ color: COLORS.text, fontSize: 18, fontWeight: "700" }}>
              ยอดชำระทั้งหมด
            </Text>
            <Text
              style={{
                color: COLORS.primary,
                fontSize: isTablet ? 28 : 24,
                fontWeight: "bold",
              }}
            >
              ฿{total.toLocaleString()}
            </Text>
          </View>
        </View>

        {/* Checkout Button */}
        <TouchableOpacity
          style={{
            backgroundColor: COLORS.primary,
            paddingVertical: 18,
            borderRadius: 16,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            shadowColor: COLORS.primary,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 6,
          }}
          activeOpacity={0.9}
        >
          <Text
            style={{
              color: "#fff",
              fontSize: isTablet ? 20 : 18,
              fontWeight: "bold",
            }}
          >
            ดำเนินการชำระเงิน
          </Text>
          <Text style={{ marginLeft: 8, fontSize: 18 }}>💳</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ShoppingCart;
