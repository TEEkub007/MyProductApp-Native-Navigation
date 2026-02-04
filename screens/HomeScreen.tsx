import { View, Text, ScrollView, TouchableOpacity, Image, useWindowDimensions } from "react-native";
import React from "react";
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
};

const HomeScreen = ({ navigation }: any) => {
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;
  const numColumns = isTablet ? 2 : 1;
  const cardWidth = isTablet ? (width - 48) / 2 : width - 32;

  return (
    <ScrollView
      className="flex-1"
      style={{ backgroundColor: COLORS.background }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header Section */}
      <View
        style={{
          backgroundColor: COLORS.primary,
          paddingHorizontal: isTablet ? 32 : 20,
          paddingTop: 20,
          paddingBottom: 40,
          borderBottomLeftRadius: 30,
          borderBottomRightRadius: 30,
        }}
      >
        <Text
          style={{
            fontSize: isTablet ? 36 : 28,
            fontWeight: 'bold',
            color: '#fff',
            marginBottom: 8,
          }}
        >
          Thanakorn Shop ✨
        </Text>
        <Text
          style={{
            fontSize: isTablet ? 18 : 16,
            color: 'rgba(255,255,255,0.85)',
          }}
        >
          ยินดีต้อนรับ! เลือกสินค้าที่คุณชอบได้เลย
        </Text>

        {/* Search Bar Placeholder */}
        <View
          style={{
            backgroundColor: 'rgba(255,255,255,0.2)',
            borderRadius: 16,
            paddingVertical: 14,
            paddingHorizontal: 20,
            marginTop: 20,
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16 }}>
            🔍  ค้นหาสินค้า...
          </Text>
        </View>
      </View>

      {/* Products Section */}
      <View style={{ paddingHorizontal: isTablet ? 24 : 16, marginTop: -20 }}>
        {/* Stats Card */}
        <View
          style={{
            backgroundColor: COLORS.surface,
            borderRadius: 20,
            padding: 20,
            marginBottom: 20,
            shadowColor: '#6366f1',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 12,
            elevation: 8,
            flexDirection: 'row',
            justifyContent: 'space-around',
          }}
        >
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 24, fontWeight: 'bold', color: COLORS.primary }}>
              {products.length}
            </Text>
            <Text style={{ color: COLORS.textLight, fontSize: 14 }}>สินค้าทั้งหมด</Text>
          </View>
          <View style={{ width: 1, backgroundColor: '#e2e8f0' }} />
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 24, fontWeight: 'bold', color: COLORS.success }}>
              🔥
            </Text>
            <Text style={{ color: COLORS.textLight, fontSize: 14 }}>สินค้ายอดนิยม</Text>
          </View>
          <View style={{ width: 1, backgroundColor: '#e2e8f0' }} />
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 24, fontWeight: 'bold', color: COLORS.accent }}>
              ⭐
            </Text>
            <Text style={{ color: COLORS.textLight, fontSize: 14 }}>คะแนนดีเยี่ยม</Text>
          </View>
        </View>

        {/* Section Title */}
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 16,
        }}>
          <Text style={{
            fontSize: isTablet ? 24 : 20,
            fontWeight: 'bold',
            color: COLORS.text
          }}>
            สินค้าแนะนำ 🛍️
          </Text>
          <TouchableOpacity>
            <Text style={{ color: COLORS.primary, fontWeight: '600' }}>ดูทั้งหมด</Text>
          </TouchableOpacity>
        </View>

        {/* Products Grid */}
        <View style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: isTablet ? 'space-between' : 'center',
        }}>
          {products.map((p) => (
            <TouchableOpacity
              key={p.id}
              onPress={() => navigation.navigate("Detail", { product: p })}
              activeOpacity={0.9}
              style={{
                width: cardWidth,
                marginBottom: 20,
              }}
            >
              <View
                style={{
                  backgroundColor: COLORS.surface,
                  borderRadius: 24,
                  overflow: 'hidden',
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.08,
                  shadowRadius: 12,
                  elevation: 5,
                }}
              >
                <View style={{ position: 'relative' }}>
                  <Image
                    source={{ uri: p.image }}
                    style={{
                      width: '100%',
                      height: isTablet ? 180 : 200,
                    }}
                    resizeMode="cover"
                  />
                  {/* Badge */}
                  <View
                    style={{
                      position: 'absolute',
                      top: 12,
                      right: 12,
                      backgroundColor: COLORS.accent,
                      paddingHorizontal: 12,
                      paddingVertical: 6,
                      borderRadius: 20,
                    }}
                  >
                    <Text style={{ color: '#fff', fontSize: 12, fontWeight: 'bold' }}>
                      ใหม่
                    </Text>
                  </View>
                </View>
                <View style={{ padding: 16 }}>
                  <Text
                    style={{
                      fontSize: isTablet ? 18 : 16,
                      fontWeight: '700',
                      color: COLORS.text,
                      marginBottom: 6,
                    }}
                    numberOfLines={1}
                  >
                    {p.name}
                  </Text>
                  <Text
                    style={{
                      fontSize: 14,
                      color: COLORS.textLight,
                      marginBottom: 12,
                    }}
                    numberOfLines={2}
                  >
                    {p.description}
                  </Text>
                  <View style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <Text style={{
                      fontSize: isTablet ? 20 : 18,
                      fontWeight: 'bold',
                      color: COLORS.primary
                    }}>
                      ฿{p.price?.toLocaleString() || '0'}
                    </Text>
                    <View
                      style={{
                        backgroundColor: COLORS.primary,
                        paddingHorizontal: 16,
                        paddingVertical: 8,
                        borderRadius: 12,
                      }}
                    >
                      <Text style={{ color: '#fff', fontWeight: '600', fontSize: 13 }}>
                        ดูเพิ่มเติม
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 40 }} />
      </View>
    </ScrollView>
  );
};

export default HomeScreen;
