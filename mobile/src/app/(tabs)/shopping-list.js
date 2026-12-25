import React, { useMemo, useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useShopping } from "../../context/ShoppingContext";
import { useLanguage } from "../../context/LanguageContext";

// Product images matching the catalogue IDs
const productImages = {
  "apple-001":
    "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400",
  "banana-001":
    "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400",
  "orange-001":
    "https://images.unsplash.com/photo-1547514701-42782101795e?w=400",
  "broccoli-001":
    "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400",
  "carrot-001":
    "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=400",
  "milk-001": "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400",
  "cheese-001":
    "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400",
  "chips-001":
    "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400",
  "juice-001":
    "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400",
  "bread-001":
    "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400",
};

export default function ShoppingListScreen() {
  const [text, setText] = useState("");
  const { isDark, colors } = useTheme();
  const { t } = useLanguage();

  const getTranslatedProductName = (item) => {
  const productNameKeys = {
    "apple-001": "freshApples",
    "banana-001": "freshBananas",
    "orange-001": "sweetOranges",
    "broccoli-001": "freshBroccoli",
    "carrot-001": "freshCarrots",
    "milk-001": "freshMilk",
    "cheese-001": "cheddarCheese",
    "chips-001": "potatoChips",
    "juice-001": "orangeJuice",
    "bread-001": "freshBread",
  };

  const translationKey = productNameKeys[item.productId];

  return translationKey ? t(translationKey) : item.label;
};

  const {
    shoppingList,
    listLoading,
    fetchShoppingList,
    addToList,
    toggleItem,
    removeItem,
  } = useShopping();

  const activeItems = useMemo(
    () => shoppingList.filter((item) => !item.checked),
    [shoppingList],
  );

  const completedItems = useMemo(
    () => shoppingList.filter((item) => item.checked),
    [shoppingList],
  );

  const estimatedTotal = useMemo(
    () =>
      shoppingList.reduce((total, item) => {
        const price = Number(item.price);
        return total + (Number.isFinite(price) ? price : 0);
      }, 0),
    [shoppingList],
  );

  const handleAdd = () => {
    const trimmed = text.trim();

    if (!trimmed) return;

    addToList({ label: trimmed });
    setText("");
  };

  const renderItem = ({ item }) => {
    const image = productImages[item.productId];

    return (
      <View
        style={[
          styles.itemCard,
          {
            backgroundColor: item.checked
              ? isDark
                ? "#172033"
                : "#F8FAFC"
              : colors.surface,
            borderColor: colors.border,
          },
        ]}
      >
        <Pressable style={styles.itemMain} onPress={() => toggleItem(item.id)}>
          {image ? (
            <Image
              source={{ uri: image }}
              style={styles.itemImage}
              resizeMode="cover"
            />
          ) : (
            <View
              style={[
                styles.placeholderImage,
                { backgroundColor: isDark ? "#334155" : "#DCFCE7" },
              ]}
            >
              <Text style={styles.placeholderIcon}>🛍️</Text>
            </View>
          )}

          <View style={styles.itemDetails}>
            <Text
              style={[
                styles.itemName,
                {
                  color: item.checked ? colors.secondaryText : colors.text,
                },
              ]}
              numberOfLines={2}
            >
              {getTranslatedProductName(item)}
            </Text>

            <Text
              style={[styles.itemCategory, { color: colors.secondaryText }]}
            >
              {item.checked ? t("purchased") : t("onShoppingList")}
            </Text>

            {item.price != null && Number.isFinite(Number(item.price)) && (
              <Text
                style={[
                  styles.itemPrice,
                  { color: isDark ? "#4ADE80" : "#166534" },
                ]}
              >
                Rs. {Number(item.price).toLocaleString("en-IN")}
              </Text>
            )}
          </View>
        </Pressable>

        <View style={styles.itemActions}>
          <Pressable
            style={[
              styles.checkButton,
              {
                borderColor: "#16A34A",
                backgroundColor: item.checked ? "#16A34A" : "transparent",
              },
            ]}
            onPress={() => toggleItem(item.id)}
          >
            <Text
              style={[
                styles.checkButtonText,
                { color: item.checked ? "#FFFFFF" : "#16A34A" },
              ]}
            >
              {item.checked ? "✓" : "○"}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => removeItem(item.id)}
            hitSlop={10}
            style={styles.removeButton}
          >
            <Text style={styles.removeText}>✕</Text>
          </Pressable>
        </View>
      </View>
    );
  };

  const renderSectionTitle = (title, count, color) => (
    <View style={styles.sectionHeader}>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>{title}</Text>

      <View
        style={[
          styles.sectionCount,
          {
            backgroundColor: isDark ? "#334155" : color,
          },
        ]}
      >
        <Text
          style={[
            styles.sectionCountText,
            { color: isDark ? "#86EFAC" : "#166534" },
          ]}
        >
          {count}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <FlatList
        data={[...activeItems, ...completedItems]}
        keyExtractor={(item, index) =>
          String(item.id ?? `${item.label}-${index}`)
        }
        renderItem={renderItem}
        refreshing={listLoading}
        onRefresh={fetchShoppingList}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View>
            {/* Header */}
            <View style={styles.header}>
              <View>
                <Text style={[styles.brand, { color: colors.text }]}>
                  {t("myBasket")}
                </Text>

                <Text
                  style={[styles.subtitle, { color: colors.secondaryText }]}
                >
                  {t("basketSubtitle")}
                </Text>
              </View>

              <View
                style={[
                  styles.headerIcon,
                  { backgroundColor: isDark ? "#334155" : "#DCFCE7" },
                ]}
              >
                <Text style={styles.headerEmoji}>🛒</Text>
              </View>
            </View>

            {/* Basket summary */}
            <View style={styles.summaryCard}>
              <View style={styles.summaryTop}>
                <View>
                  <Text
                    style={[
                      styles.summaryLabel,
                      { color: isDark ? "#86EFAC" : "#BBF7D0" },
                    ]}
                  >
                    {t("estimatedBasketTotal")}
                  </Text>
                  <Text style={styles.totalPrice}>
                    Rs. {estimatedTotal.toLocaleString("en-IN")}
                  </Text>
                </View>

                <View style={styles.summaryIcon}>
                  <Text style={styles.summaryEmoji}>🧺</Text>
                </View>
              </View>

              <View style={styles.summaryDivider} />

              <View style={styles.progressInfo}>
                <Text style={[styles.progressText, { color: colors.text }]}>
                  {completedItems.length} / {shoppingList.length}{" "}
                  {t("itemsCompleted")}
                 
                </Text>

                <Text
                  style={[
                    styles.progressPercentage,
                    { color: isDark ? "#86EFAC" : "#BBF7D0" },
                  ]}
                >
                  {shoppingList.length > 0
                    ? Math.round(
                        (completedItems.length / shoppingList.length) * 100,
                      )
                    : 0}
                  %
                </Text>
              </View>

              <View
                style={[
                  styles.progressTrack,
                  {
                    backgroundColor: isDark
                      ? "#334155"
                      : "rgba(255,255,255,0.2)",
                  },
                ]}
              >
                <View
                  style={[
                    styles.progressFill,
                    {
                      width:
                        shoppingList.length > 0
                          ? `${(completedItems.length / shoppingList.length) * 100}%`
                          : "0%",
                    },
                  ]}
                />
              </View>
            </View>

            {/* Add item */}
            <View style={styles.addSection}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                {t("addSomething")}
              </Text>

              <View style={styles.inputRow}>
                <TextInput
                  value={text}
                  onChangeText={setText}
                  onSubmitEditing={handleAdd}
                  placeholder={t("whatDoYouNeed")}
                  placeholderTextColor="#94A3B8"
                  style={[
                    styles.input,
                    {
                      backgroundColor: colors.surface,
                      borderColor: colors.border,
                      color: colors.text,
                    },
                  ]}
                  returnKeyType="done"
                />

                <Pressable style={styles.addButton} onPress={handleAdd}>
                  <Text style={styles.addButtonText}>+</Text>
                </Pressable>
              </View>
            </View>

            {/* Active items heading */}
            {renderSectionTitle(
              t("yourShoppingItems"),
              activeItems.length,
              "#DCFCE7",
            )}

            {shoppingList.length === 0 && (
              <View
                style={[
                  styles.emptyCard,
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                  },
                ]}
              >
                <View
                  style={[
                    styles.emptyIllustration,
                    { backgroundColor: isDark ? "#334155" : "#DCFCE7" },
                  ]}
                >
                  <Text style={styles.emptyEmoji}>🛍️</Text>
                </View>

                <Text
                  style={[
                    styles.emptyTitle,
                    { color: isDark ? "#86EFAC" : "#166534" },
                  ]}
                >
                  {t("yourBasketWaiting")}
                </Text>

                <Text
                  style={[styles.emptyText, { color: colors.secondaryText }]}
                >
                  {t("emptyBasketMessage")}
                </Text>
              </View>
            )}
          </View>
        }
        ListFooterComponent={
          <View>
            {completedItems.length > 0 && (
              <View style={styles.completedSection}>
                {renderSectionTitle(
                  t("completed"),
                  completedItems.length,
                  "#E2E8F0",
                )}
              </View>
            )}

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
              {t("smartShoppingSimple")}
              </Text>
              <Text
                style={[
                  styles.bottomText,
                  { color: isDark ? "#D1FAE5" : "#4B6352" },
                ]}
              >
                {t("shoppingExperience")}
              </Text>
            </View>
          </View>
        }
      />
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
    paddingBottom: 30,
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

  headerIcon: {
    width: 48,
    height: 48,
    backgroundColor: "#DCFCE7",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },

  headerEmoji: {
    fontSize: 24,
  },

  summaryCard: {
    backgroundColor: "#166534",
    padding: 19,
    borderRadius: 22,
    marginBottom: 25,
  },

  summaryTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  summaryLabel: {
    color: "#BBF7D0",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },

  totalPrice: {
    color: "#FFFFFF",
    fontSize: 29,
    fontWeight: "800",
    marginTop: 7,
  },

  summaryIcon: {
    width: 53,
    height: 53,
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },

  summaryEmoji: {
    fontSize: 27,
  },

  summaryDivider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.2)",
    marginVertical: 17,
  },

  progressInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 9,
  },

  progressText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "600",
  },

  progressPercentage: {
    color: "#BBF7D0",
    fontSize: 11,
    fontWeight: "800",
  },

  progressTrack: {
    height: 7,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 10,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#86EFAC",
    borderRadius: 10,
  },

  addSection: {
    marginBottom: 25,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginBottom: 13,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#172B20",
  },

  sectionCount: {
    minWidth: 25,
    height: 25,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 7,
  },

  sectionCountText: {
    fontSize: 11,
    color: "#166534",
    fontWeight: "800",
  },

  inputRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 12,
  },

  input: {
    flex: 1,
    height: 50,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 14,
    paddingHorizontal: 15,
    fontSize: 13,
    color: "#1E293B",
  },

  addButton: {
    width: 52,
    height: 50,
    backgroundColor: "#16A34A",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  addButtonText: {
    fontSize: 27,
    lineHeight: 30,
    color: "#FFFFFF",
    fontWeight: "600",
  },

  itemCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 11,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "#EDF2ED",
    marginBottom: 11,
  },

  completedCard: {
    backgroundColor: "#F8FAFC",
    opacity: 0.8,
  },

  itemMain: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  itemImage: {
    width: 70,
    height: 70,
    borderRadius: 13,
    backgroundColor: "#F1F5F1",
  },

  placeholderImage: {
    width: 70,
    height: 70,
    borderRadius: 13,
    backgroundColor: "#DCFCE7",
    alignItems: "center",
    justifyContent: "center",
  },

  placeholderIcon: {
    fontSize: 28,
  },

  itemDetails: {
    flex: 1,
  },

  itemName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1E293B",
  },

  itemCategory: {
    fontSize: 10,
    color: "#94A3B8",
    marginTop: 4,
  },

  itemPrice: {
    fontSize: 13,
    color: "#166534",
    fontWeight: "800",
    marginTop: 7,
  },

  doneText: {
    textDecorationLine: "line-through",
    color: "#94A3B8",
  },

  itemActions: {
    alignItems: "center",
    gap: 12,
    marginLeft: 8,
  },

  checkButton: {
    width: 32,
    height: 32,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: "#16A34A",
    alignItems: "center",
    justifyContent: "center",
  },

  checkedButton: {
    backgroundColor: "#16A34A",
  },

  checkButtonText: {
    color: "#16A34A",
    fontSize: 19,
    fontWeight: "800",
  },

  removeButton: {
    padding: 3,
  },

  removeText: {
    fontSize: 15,
    color: "#EF4444",
    fontWeight: "700",
  },

  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EDF2ED",
    marginBottom: 20,
  },

  emptyIllustration: {
    width: 100,
    height: 100,
    borderRadius: 35,
    backgroundColor: "#DCFCE7",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 17,
  },

  emptyEmoji: {
    fontSize: 48,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#166534",
  },

  emptyText: {
    fontSize: 12,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 19,
    marginTop: 8,
  },

  completedSection: {
    marginTop: 15,
  },

  bottomBanner: {
    backgroundColor: "#DCFCE7",
    padding: 17,
    borderRadius: 17,
    marginTop: 22,
  },

  bottomTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#166534",
  },

  bottomText: {
    fontSize: 11,
    color: "#4B6352",
    marginTop: 5,
    lineHeight: 17,
  },
});
