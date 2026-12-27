import { useEffect, useRef, useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Modal,
  Animated,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SymbolView } from "expo-symbols";
import { useRouter, usePathname } from "expo-router";

const menuItems = [
  { title: "home", icon: "house", route: "/(tabs)" },
  { title: "products", icon: "bag", route: "/(tabs)/products" },
  {
    title: "shoppingList",
    icon: "checklist",
    route: "/(tabs)/shopping-list",
  },
  { title: "profile", icon: "person", route: "/(tabs)/profile" },
];

const symbolNames = {
  house: { ios: "house", android: "home", web: "home" },
  bag: { ios: "bag", android: "shopping_bag", web: "shopping_bag" },
  checklist: { ios: "checklist", android: "checklist", web: "checklist" },
  person: { ios: "person", android: "person", web: "person" },
  "chevron.down": {
    ios: "chevron.down",
    android: "expand_more",
    web: "expand_more",
  },
  "line.3.horizontal": {
    ios: "line.3.horizontal",
    android: "menu",
    web: "menu",
  },
  basket: { ios: "basket", android: "shopping_basket", web: "shopping_basket" },
  "person.fill": { ios: "person.fill", android: "person", web: "person" },
  xmark: { ios: "xmark", android: "close", web: "close" },
  gearshape: { ios: "gearshape", android: "settings", web: "settings" },
};

function MenuIcon({ name, color = "#334155", size = 22 }) {
  return (
    <SymbolView
      name={symbolNames[name]}
      size={size}
      tintColor={color}
      style={{ width: size, height: size }}
    />
  );
}

export default function NavigationMenu() {
  const { isDark, colors } = useTheme();
  const { language, t } = useLanguage();

  const router = useRouter();
  const pathname = usePathname();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const drawerAnimation = useRef(new Animated.Value(-300)).current;

  useEffect(() => {
    if (drawerOpen) {
      Animated.timing(drawerAnimation, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }).start();
    } else {
      drawerAnimation.setValue(-300);
    }
  }, [drawerOpen, drawerAnimation]);

  const navigateTo = (route) => {
    setDropdownOpen(false);
    setDrawerOpen(false);
    router.navigate(route);
  };

  const currentPage =
    menuItems.find((item) => item.route === pathname)?.title || "Home";

  const renderMenuItems = () =>
    menuItems.map((item) => {
      const active = pathname === item.route;

      return (
        <Pressable
          key={item.route}
          style={[styles.menuItem, active && styles.activeMenuItem]}
          onPress={() => navigateTo(item.route)}
        >
          <MenuIcon name={item.icon} color={active ? "#15803D" : "#475569"} />
          <Text style={[styles.menuText, active && styles.activeMenuText]}>
            {t(item.title)}
          </Text>
        </Pressable>
      );
    });

  return (
    <>
      <SafeAreaView
        edges={["top"]}
        style={[styles.safeArea, { backgroundColor: colors.surface }]}
      >
        <View style={[styles.header, { borderBottomColor: colors.border }]}>
          <Pressable style={styles.brand} onPress={() => navigateTo("/(tabs)")}>
            <View style={styles.logo}>
              <MenuIcon name="basket" color="#FFFFFF" size={24} />
            </View>

            <View>
              <Text style={[styles.brandName, { color: colors.text }]}>
                SmartMart
              </Text>

              <Text
                style={[styles.brandSubtitle, { color: colors.secondaryText }]}
              >
                SMARTER SHOPPING
              </Text>
            </View>
          </Pressable>

          <View style={styles.headerActions}>
            <Pressable
              style={[
                styles.headerButton,
                { backgroundColor: isDark ? "#334155" : "#F1F5F9" },
              ]}
              onPress={() => {
                setDropdownOpen(!dropdownOpen);
                setDrawerOpen(false);
              }}
            >
              <MenuIcon name="chevron.down" size={23} color={colors.text} />
            </Pressable>

            <Pressable
              style={[
                styles.headerButton,
                { backgroundColor: isDark ? "#334155" : "#F1F5F9" },
              ]}
              onPress={() => {
                setDrawerOpen(true);
                setDropdownOpen(false);
              }}
            >
              <MenuIcon
                name="line.3.horizontal"
                size={24}
                color={colors.text}
              />
            </Pressable>
          </View>
        </View>

        {dropdownOpen && (
          <View style={styles.dropdown}>
            <Text style={styles.dropdownHeading}>
              {language === "ne" ? "छिटो नेभिगेसन" : "QUICK NAVIGATION"}
            </Text>
            {renderMenuItems()}
          </View>
        )}
      </SafeAreaView>

      <Modal
        visible={drawerOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setDrawerOpen(false)}
      >
        <View style={styles.drawerOverlay}>
          <Pressable
            style={styles.drawerBackdrop}
            onPress={() => setDrawerOpen(false)}
          />

          <Animated.View
            style={[
              styles.drawer,
              { transform: [{ translateX: drawerAnimation }] },
            ]}
          >
            <SafeAreaView style={styles.drawerContent}>
              <View style={styles.drawerHeader}>
                <View style={styles.drawerProfile}>
                  <View style={styles.profileAvatar}>
                    <MenuIcon name="person.fill" color="#15803D" size={28} />
                  </View>

                  <View>
                    <Text style={styles.drawerWelcome}>
                      {language === "ne"
                        ? "स्वागत छ, ग्राहक"
                        : "Welcome, Shopper"}
                    </Text>
                    <Text style={styles.drawerSubtitle}>
                      {language === "ne"
                        ? "SmartMart खाता"
                        : "SmartMart account"}
                    </Text>
                  </View>
                </View>

                <Pressable onPress={() => setDrawerOpen(false)}>
                  <MenuIcon name="xmark" size={24} />
                </Pressable>
              </View>

              <Text style={styles.drawerSection}>
                {language === "ne" ? "मेनु" : "मेनु"}
              </Text>
              {renderMenuItems()}

              <View style={styles.drawerDivider} />

              <Text style={styles.drawerSection}>
                {language === "ne" ? "प्राथमिकताहरू" : "PREFERENCES"}
              </Text>

              <View style={styles.menuItem}>
                <MenuIcon name="gearshape" />
                <Text style={styles.menuText}>
                  {language === "ne" ? "सेटिङहरू" : "Settings"}
                </Text>
              </View>

              <View style={styles.drawerFooter}>
                <Text style={styles.drawerFooterText}>
                  {language === "ne"
                    ? "SmartMart • अझ स्मार्ट किनमेल"
                    : "SmartMart • Shop smarter"}
                </Text>
              </View>
            </SafeAreaView>
          </Animated.View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#FFFFFF",
    zIndex: 10,
    elevation: 5,
  },
  header: {
    height: 68,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  logo: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#16A34A",
    alignItems: "center",
    justifyContent: "center",
  },
  brandName: {
    fontSize: 19,
    fontWeight: "800",
    color: "#0F172A",
  },
  brandSubtitle: {
    fontSize: 9,
    letterSpacing: 1.2,
    color: "#64748B",
    marginTop: 2,
  },
  headerActions: {
    flexDirection: "row",
    gap: 8,
  },
  headerButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
  },
  dropdown: {
    position: "absolute",
    top: 68,
    right: 16,
    width: 235,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 12,
    elevation: 12,
    shadowColor: "#000000",
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    zIndex: 20,
  },
  dropdownHeading: {
    fontSize: 10,
    fontWeight: "700",
    color: "#94A3B8",
    letterSpacing: 1,
    marginHorizontal: 10,
    marginBottom: 8,
  },
  menuItem: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 4,
  },
  activeMenuItem: {
    backgroundColor: "#DCFCE7",
  },
  menuText: {
    fontSize: 14,
    color: "#334155",
    fontWeight: "500",
  },
  activeMenuText: {
    color: "#15803D",
    fontWeight: "700",
  },
  drawerOverlay: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "rgba(15, 23, 42, 0.45)",
  },
  drawerBackdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  drawer: {
    width: 300,
    maxWidth: "85%",
    height: "100%",
    backgroundColor: "#FFFFFF",
  },
  drawerContent: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 12,
  },
  drawerHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
    marginBottom: 24,
  },
  drawerProfile: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  profileAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#DCFCE7",
    alignItems: "center",
    justifyContent: "center",
  },
  drawerWelcome: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0F172A",
  },
  drawerSubtitle: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 3,
  },
  drawerSection: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.2,
    color: "#94A3B8",
    marginBottom: 10,
    marginTop: 8,
    marginLeft: 10,
  },
  drawerDivider: {
    height: 1,
    backgroundColor: "#E2E8F0",
    marginVertical: 18,
  },
  drawerFooter: {
    marginTop: "auto",
    paddingVertical: 24,
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
  },
  drawerFooterText: {
    color: "#94A3B8",
    fontSize: 12,
    textAlign: "center",
  },
});
