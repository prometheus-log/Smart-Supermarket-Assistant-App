import React, { useMemo, useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { useLanguage } from "../../context/LanguageContext";
import {
  Alert,
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useShopping } from "../../context/ShoppingContext";

// Temporary catalogue for UI development
const mockProducts = [
  {
    id: "apple-001",
    name: "Fresh Apples",
    category: "Fruits",
    price: 250,
    unit: "1 kg",
    rating: "4.8",
    stock: "In Stock",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500",
  },
  {
    id: "banana-001",
    name: "Fresh Bananas",
    category: "Fruits",
    price: 160,
    unit: "1 dozen",
    rating: "4.7",
    stock: "In Stock",
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500",
  },
  {
    id: "orange-001",
    name: "Sweet Oranges",
    category: "Fruits",
    price: 220,
    unit: "1 kg",
    rating: "4.6",
    stock: "In Stock",
    image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=500",
  },
  {
    id: "broccoli-001",
    name: "Fresh Broccoli",
    category: "Vegetables",
    price: 90,
    unit: "1 piece",
    rating: "4.6",
    stock: "In Stock",
    image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500",
  },
  {
    id: "carrot-001",
    name: "Fresh Carrots",
    category: "Vegetables",
    price: 100,
    unit: "1 kg",
    rating: "4.5",
    stock: "In Stock",
    image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500",
  },
  {
    id: "milk-001",
    name: "Fresh Milk",
    category: "Dairy",
    price: 120,
    unit: "1 litre",
    rating: "4.7",
    stock: "In Stock",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500",
  },
  {
    id: "cheese-001",
    name: "Cheddar Cheese",
    category: "Dairy",
    price: 350,
    unit: "200 g",
    rating: "4.8",
    stock: "In Stock",
    image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=500",
  },
  {
    id: "chips-001",
    name: "Potato Chips",
    category: "Snacks",
    price: 60,
    unit: "1 pack",
    rating: "4.5",
    stock: "In Stock",
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500",
  },
  {
    id: "juice-001",
    name: "Orange Juice",
    category: "Beverages",
    price: 180,
    unit: "1 bottle",
    rating: "4.9",
    stock: "In Stock",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500",
  },
  {
    id: "bread-001",
    name: "Fresh Bread",
    category: "Snacks",
    price: 80,
    unit: "1 loaf",
    rating: "4.6",
    stock: "In Stock",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500",
  },
];

const categories = [
  "All",
  "Fruits",
  "Vegetables",
  "Dairy",
  "Snacks",
  "Beverages",
];

export default function ProductsScreen() {
  const { language, t } = useLanguage();

  console.log("CURRENT LANGUAGE:", language);
  console.log("CATEGORY TEST:", t("fruits"));

  const { isDark, colors } = useTheme();

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const { addToList } = useShopping();

  const filteredProducts = useMemo(() => {
    return mockProducts.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      const matchesSearch = product.name
        .toLowerCase()
        .includes(query.trim().toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [query, selectedCategory]);

  const handleAdd = (product) => {
    addToList({
      label: product.name,
      productId: product.id,
      price: product.price,
    });

    Alert.alert(
      t("addedToList"),
      `${t(
        product.id === "apple-001"
          ? "freshApples"
          : product.id === "banana-001"
            ? "freshBananas"
            : product.id === "orange-001"
              ? "sweetOranges"
              : product.id === "broccoli-001"
                ? "freshBroccoli"
                : product.id === "carrot-001"
                  ? "freshCarrots"
                  : product.id === "milk-001"
                    ? "freshMilk"
                    : product.id === "cheese-001"
                      ? "cheddarCheese"
                      : product.id === "chips-001"
                        ? "potatoChips"
                        : product.id === "juice-001"
                          ? "orangeJuice"
                          : "freshBread",
      )} ${t("addedProductMessage")}`,
    );
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.brand, { color: colors.text }]}>
              {t("ourStore")}
            </Text>

            <Text style={[styles.subtitle, { color: colors.secondaryText }]}>
              {t("findEverydayEssentials")}
            </Text>
          </View>

          <View style={styles.productCount}>
            <Text
              style={[
                styles.countNumber,
                { color: isDark ? "#86EFAC" : "#166534" },
              ]}
            >
              {filteredProducts.length}
            </Text>

            <Text
              style={[
                styles.countLabel,
                { color: isDark ? "#86EFAC" : "#166534" },
              ]}
            >
              {t("products")}
            </Text>
          </View>
        </View>

        {/* Search */}
        <View
          style={[
            styles.searchContainer,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
            },
          ]}
        >
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder={t("searchGroceries")}
            placeholderTextColor="#94A3B8"
            style={[styles.searchInput, { color: colors.text }]}
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery("")}>
              <Text style={styles.clearSearch}>✕</Text>
            </Pressable>
          )}
        </View>

        {/* Promotional banner */}
        <View style={styles.promoBanner}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=900",
            }}
            style={styles.promoImage}
          />
          <View style={styles.promoOverlay} />

          <View style={styles.promoContent}>
            <Text style={styles.promoLabel}>{t("smartShopping")}</Text>
            <Text style={styles.promoTitle}>{t("everythingFresh")}</Text>
            <Text style={styles.promoSubtitle}>{t("exploreCollection")}</Text>
          </View>
        </View>

        {/* Categories */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            {t("categories")}
          </Text>

          <Text style={[styles.sectionHint, { color: colors.secondaryText }]}>
            {t("chooseCategory")}
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {categories.map((category) => {
            const active = selectedCategory === category;

            return (
              <Pressable
                key={category}
                onPress={() => setSelectedCategory(category)}
                style={[
                  styles.categoryButton,
                  {
                    backgroundColor: active ? "#16A34A" : colors.surface,
                    borderColor: active ? "#16A34A" : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.categoryText,
                    {
                      color: active ? "#FFFFFF" : colors.text,
                    },
                  ]}
                >
                  {t(category.toLowerCase())}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Product section */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              {selectedCategory === "All"
                ? t("allProducts")
                : t(selectedCategory.toLowerCase())}
            </Text>

            <Text style={[styles.sectionHint, { color: colors.secondaryText }]}>
              {t("findEverydayEssentials")}
            </Text>
          </View>
        </View>

        {/* Product grid */}
        <View style={styles.productGrid}>
          {filteredProducts.map((product) => (
            <View
              key={product.id}
              style={[
                styles.productCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
              ]}
            >
              <View
                style={[
                  styles.imageContainer,
                  { backgroundColor: isDark ? "#334155" : "#F1F5F1" },
                ]}
              >
                <Image
                  source={{ uri: product.image }}
                  style={styles.productImage}
                  resizeMode="cover"
                />

                <View
                  style={[
                    styles.stockBadge,
                    { backgroundColor: isDark ? "#14532D" : "#DCFCE7" },
                  ]}
                >
                  <Text
                    style={[
                      styles.stockText,
                      { color: isDark ? "#BBF7D0" : "#166534" },
                    ]}
                  >
                    {t("inStock")}
                  </Text>
                </View>
              </View>

              <View style={styles.productInfo}>
                <View style={styles.ratingBadge}>
                  <Text style={styles.ratingText}>★ {product.rating}</Text>
                </View>

                <Text
                  style={[styles.productName, { color: colors.text }]}
                  numberOfLines={1}
                >
                  {t(
                    product.id === "apple-001"
                      ? "freshApples"
                      : product.id === "banana-001"
                        ? "freshBananas"
                        : product.id === "orange-001"
                          ? "sweetOranges"
                          : product.id === "broccoli-001"
                            ? "freshBroccoli"
                            : product.id === "carrot-001"
                              ? "freshCarrots"
                              : product.id === "milk-001"
                                ? "freshMilk"
                                : product.id === "cheese-001"
                                  ? "cheddarCheese"
                                  : product.id === "chips-001"
                                    ? "potatoChips"
                                    : product.id === "juice-001"
                                      ? "orangeJuice"
                                      : "freshBread",
                  )}
                </Text>

                <Text
                  style={[
                    styles.productCategory,
                    { color: colors.secondaryText },
                  ]}
                >
                  {t(product.category.toLowerCase())} · {product.unit}
                </Text>

                <View style={styles.productBottom}>
                  <Text
                    style={[
                      styles.productPrice,
                      { color: isDark ? "#4ADE80" : "#166534" },
                    ]}
                  >
                    Rs. {product.price}
                  </Text>

                  <Pressable
                    style={styles.addButton}
                    onPress={() => handleAdd(product)}
                  >
                    <Text style={styles.addButtonText}>+</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Empty search result */}
        {filteredProducts.length === 0 && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🛒</Text>
            <Text style={styles.emptyTitle}>{t("noProductsFound")}</Text>

            <Text style={styles.emptyText}>{t("tryAnotherSearch")}</Text>

            <Pressable
              style={styles.resetButton}
              onPress={() => {
                setQuery("");
                setSelectedCategory("All");
              }}
            >
              <Text style={styles.resetText}>{t("showAllProducts")}</Text>
            </Pressable>
          </View>
        )}

        {/* Bottom message */}
        <View style={styles.bottomBanner}>
          <Text style={styles.bottomTitle}>{t("freshChoices")}</Text>
          <Text style={styles.bottomText}>{t("addFavouriteProducts")}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#F7FAF7",
  },

  content: {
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
    fontSize: 26,
    fontWeight: "800",
    color: "#166534",
  },

  subtitle: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 4,
  },

  productCount: {
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 13,
    alignItems: "center",
  },

  countNumber: {
    fontSize: 17,
    fontWeight: "800",
    color: "#166534",
  },

  countLabel: {
    fontSize: 10,
    color: "#166534",
  },

  searchContainer: {
    height: 52,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    marginBottom: 20,
  },

  searchIcon: {
    fontSize: 27,
    color: "#64748B",
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#1E293B",
  },

  clearSearch: {
    fontSize: 18,
    color: "#64748B",
    padding: 5,
  },

  promoBanner: {
    height: 165,
    borderRadius: 21,
    overflow: "hidden",
    backgroundColor: "#166534",
    marginBottom: 26,
  },

  promoImage: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
  },

  promoOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(8, 35, 18, 0.60)",
  },

  promoContent: {
    flex: 1,
    justifyContent: "center",
    padding: 18,
  },

  promoLabel: {
    color: "#BBF7D0",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.3,
  },

  promoTitle: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "800",
    lineHeight: 28,
    marginTop: 6,
  },

  promoSubtitle: {
    color: "#F0FDF4",
    fontSize: 11,
    marginTop: 6,
  },

  sectionHeader: {
    marginBottom: 13,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#172B20",
  },

  sectionHint: {
    fontSize: 11,
    color: "#94A3B8",
    marginTop: 3,
  },

  categoryList: {
    gap: 9,
    paddingBottom: 25,
  },

  categoryButton: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  categoryActive: {
    backgroundColor: "#16A34A",
    borderColor: "#16A34A",
  },

  categoryText: {
    color: "#475569",
    fontSize: 12,
    fontWeight: "700",
  },

  categoryTextActive: {
    color: "#FFFFFF",
  },

  productGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 15,
  },

  productCard: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#EDF2ED",
  },

  imageContainer: {
    height: 125,
    backgroundColor: "#F1F5F1",
  },

  productImage: {
    width: "100%",
    height: "100%",
  },

  stockBadge: {
    position: "absolute",
    top: 9,
    left: 8,
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 7,
  },

  stockText: {
    color: "#166534",
    fontSize: 9,
    fontWeight: "800",
  },

  productInfo: {
    padding: 11,
  },

  ratingBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#FEF9C3",
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 7,
  },

  ratingText: {
    color: "#854D0E",
    fontSize: 10,
    fontWeight: "700",
  },

  productName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1E293B",
  },

  productCategory: {
    fontSize: 10,
    color: "#94A3B8",
    marginTop: 4,
  },

  productBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 12,
  },

  productPrice: {
    fontSize: 14,
    fontWeight: "800",
    color: "#166534",
  },

  addButton: {
    width: 31,
    height: 31,
    borderRadius: 10,
    backgroundColor: "#16A34A",
    justifyContent: "center",
    alignItems: "center",
  },

  addButtonText: {
    color: "#FFFFFF",
    fontSize: 22,
    lineHeight: 25,
    fontWeight: "600",
  },

  emptyContainer: {
    alignItems: "center",
    paddingVertical: 35,
  },

  emptyIcon: {
    fontSize: 40,
    marginBottom: 12,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#1E293B",
  },

  emptyText: {
    fontSize: 12,
    color: "#64748B",
    textAlign: "center",
    marginTop: 7,
  },

  resetButton: {
    backgroundColor: "#16A34A",
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 10,
    marginTop: 15,
  },

  resetText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 12,
  },

  bottomBanner: {
    backgroundColor: "#DCFCE7",
    borderRadius: 17,
    padding: 17,
    marginTop: 25,
  },

  bottomTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#166534",
  },

  bottomText: {
    fontSize: 11,
    color: "#4B6352",
    marginTop: 5,
  },
});
