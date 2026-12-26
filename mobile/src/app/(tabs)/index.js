import React from "react";
import { useLanguage } from "../../context/LanguageContext";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Pressable,
} from "react-native";
import { useRouter } from "expo-router";
import { useTheme } from "../../context/ThemeContext";

const categories = [
  {
    name: "Fruits",
    image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400",
  },
  {
    name: "Vegetables",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400",
  },
  {
    name: "Dairy",
    image: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=400",
  },
  {
    name: "Snacks",
    image: "https://images.unsplash.com/photo-1621939514649-280e2aa6f8c7?w=400",
  },
];

const products = [
  {
    name: "Fresh Apples",
    detail: "1 kg",
    price: "Rs. 250",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500",
  },
  {
    name: "Fresh Milk",
    detail: "1 litre",
    price: "Rs. 120",
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500",
  },
  {
    name: "Fresh Broccoli",
    detail: "1 piece",
    price: "Rs. 90",
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500",
  },
  {
    name: "Orange Juice",
    detail: "1 bottle",
    price: "Rs. 180",
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500",
  },
];

export default function HomeScreen() {
  const { t } = useLanguage();
  const { isDark, colors } = useTheme();
  const router = useRouter();

  const getTranslatedProductName = (name) => {
    const productNameKeys = {
      "Fresh Apples": "freshApples",
      "Fresh Milk": "freshMilk",
      "Fresh Broccoli": "freshBroccoli",
      "Orange Juice": "orangeJuice",
    };

    const translationKey = productNameKeys[name];
    return translationKey ? t(translationKey) : name;
  };

  const getTranslatedCategoryName = (name) => {
    return t(name.toLowerCase());
  };

  const openProducts = () => {
    router.push("/(tabs)/products");
  };
  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.brand, { color: colors.text }]}>SmartMart</Text>

          <Text style={[styles.tagline, { color: colors.secondaryText }]}>
            {t("welcome")}
          </Text>
        </View>

        <Pressable
          style={[
            styles.cartButton,
            { backgroundColor: isDark ? "#334155" : "#DCFCE7" },
          ]}
          onPress={() => router.push("/(tabs)/shopping-list")}
        >
          <Text style={styles.cartIcon}>🛒</Text>
        </Pressable>
      </View>

      {/* Search bar */}
      <Pressable
        style={[
          styles.searchBar,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
          },
        ]}
        onPress={openProducts}
      >
        <Text style={styles.searchIcon}>⌕</Text>
        <Text style={[styles.searchText, { color: colors.secondaryText }]}>
          {t("searchGroceries")}
        </Text>
      </Pressable>

      {/* Promotional banner */}
      <View style={styles.banner}>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000",
          }}
          style={styles.bannerImage}
        />

        <View style={styles.bannerOverlay} />

        <View style={styles.bannerContent}>
          <Text style={styles.bannerLabel}>{t("freshPicks")}</Text>

          <Text style={styles.bannerTitle}>{t("freshnessTitle")}</Text>

          <Text style={styles.bannerSubtitle}>{t("everythingInOnePlace")}</Text>

          <Pressable style={styles.bannerButton} onPress={openProducts}>
            <Text style={styles.bannerButtonText}>{t("shopNow")} →</Text>
          </Pressable>
        </View>
      </View>

      {/* Categories */}
      <View style={styles.sectionHeader}>
        <View>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            {t("shopByCategory")}
          </Text>
          <Text
            style={[styles.sectionSubtitle, { color: colors.secondaryText }]}
          >
            {t("customerFavourites")}
          </Text>
        </View>

        <Pressable onPress={openProducts}>
          <Text style={styles.seeAll}>{t("seeAll")} →</Text>
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryList}
      >
        {categories.map((category) => (
          <Pressable
            key={category.name}
            style={[
              styles.categoryCard,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}
            onPress={openProducts}
          >
            <Image
              source={{ uri: category.image }}
              style={styles.categoryImage}
            />
            <Text style={[styles.categoryName, { color: colors.text }]}>
              {getTranslatedCategoryName(category.name)}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Featured products */}
      <View style={styles.sectionHeader}>
        <View>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            {t("popularProducts")}
          </Text>
          <Text
            style={[styles.sectionSubtitle, { color: colors.secondaryText }]}
          >
            {t("customerFavourites")}
          </Text>
        </View>

        <Pressable onPress={openProducts}>
          <Text style={styles.seeAll}>{t("viewAll")} →</Text>
        </Pressable>
      </View>

      <View style={styles.productGrid}>
        {products.map((product) => (
          <View
            key={product.name}
            style={[
              styles.productCard,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}
          >
            <Image
              source={{ uri: product.image }}
              style={styles.productImage}
            />

            <View style={styles.productInfo}>
              <View style={styles.rating}>
                <Text style={styles.ratingText}>★ {product.rating}</Text>
              </View>

              <Text style={[styles.productName, { color: colors.text }]}>
               {getTranslatedProductName(product.name)}
              </Text>

              <Text
                style={[styles.productDetail, { color: colors.secondaryText }]}
              >
                {product.detail}
              </Text>

              <View style={styles.productBottom}>
                <Text
                  style={[
                    styles.productPrice,
                    { color: isDark ? "#4ADE80" : "#166534" },
                  ]}
                >
                  {product.price}
                </Text>

                <Pressable style={styles.addButton} onPress={openProducts}>
                  <Text style={styles.addButtonText}>+</Text>
                </Pressable>
              </View>
            </View>
          </View>
        ))}
      </View>

      {/* Bottom message */}
      <View
        style={[
          styles.bottomBanner,
          { backgroundColor: isDark ? "#14532D" : "#DCFCE7" },
        ]}
      >
        <Text
          style={[
            styles.bottomTitle,
            { color: isDark ? "#BBF7D0" : "#166534" },
          ]}
        >
          {t("happyShopping")} 🥬
        </Text>
        <Text
          style={[styles.bottomText, { color: isDark ? "#D1FAE5" : "#4B6352" }]}
        >
          {t("shoppingSmarter")}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7FAF7",
  },

  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 35,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  brand: {
    fontSize: 27,
    fontWeight: "800",
    color: "#166534",
    letterSpacing: -0.7,
  },

  tagline: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 3,
  },

  cartButton: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: "#DCFCE7",
    alignItems: "center",
    justifyContent: "center",
  },

  cartIcon: {
    fontSize: 22,
  },

  searchBar: {
    height: 52,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginBottom: 22,
  },

  searchIcon: {
    fontSize: 27,
    color: "#64748B",
    marginRight: 10,
  },

  searchText: {
    fontSize: 13,
    color: "#94A3B8",
  },

  banner: {
    height: 205,
    borderRadius: 22,
    overflow: "hidden",
    marginBottom: 28,
    backgroundColor: "#166534",
  },

  bannerImage: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
  },

  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(8, 35, 18, 0.62)",
  },

  bannerContent: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },

  bannerLabel: {
    color: "#BBF7D0",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
  },

  bannerTitle: {
    fontSize: 29,
    fontWeight: "800",
    color: "#FFFFFF",
    marginTop: 7,
    lineHeight: 33,
  },

  bannerSubtitle: {
    color: "#F0FDF4",
    fontSize: 11,
    marginTop: 7,
  },

  bannerButton: {
    backgroundColor: "#FFFFFF",
    alignSelf: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 10,
    marginTop: 13,
  },

  bannerButtonText: {
    color: "#166534",
    fontSize: 12,
    fontWeight: "700",
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#172B20",
  },

  sectionSubtitle: {
    fontSize: 12,
    color: "#94A3B8",
    marginTop: 3,
  },

  seeAll: {
    color: "#16A34A",
    fontSize: 12,
    fontWeight: "700",
  },

  categoryList: {
    paddingBottom: 28,
    gap: 12,
  },

  categoryCard: {
    width: 105,
    backgroundColor: "#FFFFFF",
    borderRadius: 17,
    padding: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EDF2ED",
  },

  categoryImage: {
    width: 88,
    height: 78,
    borderRadius: 12,
  },

  categoryName: {
    fontSize: 12,
    fontWeight: "700",
    color: "#334155",
    marginTop: 9,
    marginBottom: 5,
  },

  productGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 14,
  },

  productCard: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#EDF2ED",
  },

  productImage: {
    width: "100%",
    height: 125,
    backgroundColor: "#F1F5F1",
  },

  productInfo: {
    padding: 11,
  },

  rating: {
    alignSelf: "flex-start",
    backgroundColor: "#FEF9C3",
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 3,
    marginBottom: 7,
  },

  ratingText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#854D0E",
  },

  productName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1E293B",
  },

  productDetail: {
    fontSize: 11,
    color: "#94A3B8",
    marginTop: 3,
  },

  productBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
  },

  productPrice: {
    fontSize: 14,
    fontWeight: "800",
    color: "#166534",
  },

  addButton: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: "#16A34A",
    alignItems: "center",
    justifyContent: "center",
  },

  addButtonText: {
    fontSize: 22,
    lineHeight: 25,
    color: "#FFFFFF",
    fontWeight: "600",
  },

  bottomBanner: {
    backgroundColor: "#DCFCE7",
    padding: 18,
    borderRadius: 17,
    marginTop: 25,
  },

  bottomTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#166534",
  },

  bottomText: {
    fontSize: 12,
    color: "#4B6352",
    marginTop: 5,
    lineHeight: 18,
  },
});
