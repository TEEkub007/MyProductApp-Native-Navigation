import "./global.css";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text, View, useWindowDimensions } from "react-native";

import HomeScreen from "./screens/HomeScreen";
import DetailScreen from "./screens/DetailScreen";
import CartScreen from "./screens/CartScreen";
import Profile from "./screens/Profile";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Theme Colors
const COLORS = {
  primary: "#6366f1",
  primaryDark: "#4f46e5",
  secondary: "#8b5cf6",
  accent: "#f59e0b",
  background: "#f8fafc",
  surface: "#ffffff",
  text: "#1e293b",
  textLight: "#64748b",
  success: "#10b981",
  danger: "#ef4444",
  gradientStart: "#6366f1",
  gradientEnd: "#8b5cf6",
};

function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.primary,
        },
        headerTintColor: "#fff",
        headerTitleStyle: {
          fontWeight: "bold",
          fontSize: 18,
        },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="HomeMain"
        component={HomeScreen}
        options={{
          title: "Thanakorn Shop",
          headerTitleAlign: "center",
        }}
      />
      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={{
          title: "รายละเอียดสินค้า",
          headerTitleAlign: "center",
        }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarStyle: {
            backgroundColor: COLORS.surface,
            borderTopWidth: 0,
            elevation: 20,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: -4 },
            shadowOpacity: 0.1,
            shadowRadius: 12,
            height: isTablet ? 80 : 70,
            paddingBottom: isTablet ? 16 : 10,
            paddingTop: 10,
          },
          tabBarActiveTintColor: COLORS.primary,
          tabBarInactiveTintColor: COLORS.textLight,
          tabBarLabelStyle: {
            fontSize: isTablet ? 14 : 12,
            fontWeight: "600",
          },
          headerStyle: {
            backgroundColor: COLORS.primary,
            elevation: 0,
            shadowOpacity: 0,
          },
          headerTintColor: "#fff",
          headerTitleStyle: {
            fontWeight: "bold",
            fontSize: isTablet ? 22 : 18,
          },
          headerTitleAlign: "center",
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeStack}
          options={{
            title: "หน้าแรก",
            headerShown: false,
            tabBarIcon: ({ color, focused }) => (
              <View style={{
                backgroundColor: focused ? `${COLORS.primary}15` : 'transparent',
                padding: 8,
                borderRadius: 12,
              }}>
                <Text style={{ fontSize: isTablet ? 28 : 24, color }}>🏠</Text>
              </View>
            ),
            tabBarBadge: 3,
            tabBarBadgeStyle: {
              backgroundColor: COLORS.danger,
              fontSize: 10,
            },
          }}
        />
        <Tab.Screen
          name="Cart"
          component={CartScreen}
          options={{
            title: "ตะกร้า",
            headerShown: false,
            tabBarIcon: ({ color, focused }) => (
              <View style={{
                backgroundColor: focused ? `${COLORS.primary}15` : 'transparent',
                padding: 8,
                borderRadius: 12,
              }}>
                <Text style={{ fontSize: isTablet ? 28 : 24, color }}>🛒</Text>
              </View>
            ),
            tabBarBadge: 3,
            tabBarBadgeStyle: {
              backgroundColor: COLORS.danger,
              fontSize: 10,
            },
          }}
        />
        <Tab.Screen
          name="Profile"
          component={Profile}
          options={{
            title: "โปรไฟล์",
            headerShown: false,
            tabBarIcon: ({ color, focused }) => (
              <View style={{
                backgroundColor: focused ? `${COLORS.primary}15` : 'transparent',
                padding: 8,
                borderRadius: 12,
              }}>
                <Text style={{ fontSize: isTablet ? 28 : 24, color }}>👤</Text>
              </View>
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
