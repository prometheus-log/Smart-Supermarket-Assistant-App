import { useRouter } from "expo-router";
import { useTheme } from "../../context/ThemeContext";
import { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";

import {
  View,
  Text,
  TextInput,
  Alert,
  StyleSheet,
  ScrollView,
  Pressable,
  StatusBar,
  Modal,
} from "react-native";
export default function ProfileScreen() {
  const { appearance, setAppearance, isDark, colors } = useTheme();
  const router = useRouter();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const { language, setLanguage, t } = useLanguage();
  const [selectedAppearance, setSelectedAppearance] = useState("Light");
  const [activePreference, setActivePreference] = useState(null);

  const [rating, setRating] = useState(0);
  const [ratingFeedback, setRatingFeedback] = useState("");

  const menuSections = [
    {
      title: t("myAccount"),
      items: [
        {
          icon: "👤",
          title: t("personalInformation"),
          subtitle: t("manageYourDetails"),
          route: "/(tabs)/personal-info",
        },
        {
          icon: "📍",
          title: t("myAddresses"),
          subtitle: t("manageDeliveryLocations"),
          route: "/(tabs)/addresses",
        },
      ],
    },

    {
      title: t("preferences"),
      items: [
        {
          icon: "🔔",
          title: t("notifications"),
          subtitle: t("manageAlerts"),
          toggle: true,
        },
        {
          key: "language",
          icon: "🌐",
          title: t("language"),
          subtitle: language === "en" ? t("english") : t("nepali"),
        },
        {
          key: "appearance",
          icon: "🎨",
          title: t("appearance"),
          subtitle: `${appearance} ${t("appearanceMode")}`,
        },
      ],
    },
    {
      title: t("support"),
      items: [
        {
          icon: "❓",
          title: t("help"),
          subtitle: t("findAnswers"),
          route: "/(tabs)/help",
        },
        {
          icon: "💬",
          title: t("contactUs"),
          subtitle: t("hereToHelp"),
          route: "/(tabs)/contact-us",
        },
        {
          key: "rate",
          icon: "⭐",
          title: t("rateApp"),
          subtitle: t("shareExperience"),
        },
      ],
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F0FDF4" />

      <ScrollView
        style={{ backgroundColor: colors.background }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.background }]}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            {t("myProfile")}
          </Text>

          <Text
            style={[styles.headerSubtitle, { color: colors.secondaryText }]}
          >
            {t("manageAccount")}
          </Text>
        </View>

        {/* Profile Card */}
        <View style={[styles.profileCard, { backgroundColor: colors.surface }]}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>S</Text>
            <View style={styles.onlineDot} />
          </View>

          <View style={styles.profileInfo}>
            <Text
              style={[
                styles.userEmail,
                {
                  color: isDark ? "#CBD5E1" : "#64748B",
                  fontWeight: "600",
                },
              ]}
            >
              {t("welcomeToSmartMart")}
            </Text>
            <View
              style={[
                styles.memberBadge,
                {
                  backgroundColor: isDark ? "#14532D" : "#DCFCE7",
                  borderColor: isDark ? "#22C55E" : "#BBF7D0",
                },
              ]}
            >
              <Text
                style={[
                  styles.memberText,
                  {
                    color: isDark ? "#FFFFFF" : "#166534",
                    fontWeight: "bold",
                  },
                ]}
              >
                {t("🌿 smartShopper")}
              </Text>
            </View>
          </View>

          <Text style={styles.profileArrow}>›</Text>
        </View>

        {/* Shopping Statistics */}
        <View
          style={[
            styles.statsCard,
            {
              backgroundColor: isDark ? "#1E293B" : "#166534",
              borderWidth: isDark ? 1 : 0,
              borderColor: isDark ? "#334155" : "transparent",
            },
          ]}
        >
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: "#FFFFFF" }]}>🛒</Text>
            <Text style={[styles.statLabel, { color: "#FFFFFF" }]}>
              {t("myBasket")}
            </Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: "#FFFFFF" }]}>✓</Text>
            <Text style={[styles.statLabel, { color: "#FFFFFF" }]}>
              {t("completed")}
            </Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: "#FFFFFF" }]}>🌱</Text>

            <Text style={[styles.statLabel, { color: "#FFFFFF" }]}>
              {t("smartShopping")}
            </Text>
          </View>
        </View>

        {/* Menu Sections */}
        {menuSections.map((section, index) => (
          <View key={section.title} style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              {section.title}
            </Text>
            <View
              style={[styles.menuCard, { backgroundColor: colors.surface }]}
            >
              {section.items.map((item, itemIndex) => (
                <Pressable
                  key={item.title}
                  style={[
                    styles.menuItem,
                    itemIndex !== section.items.length - 1 && styles.menuBorder,
                  ]}
                  onPress={() => {
                    if (item.toggle) {
                      setNotificationsEnabled(!notificationsEnabled);
                    } else if (item.key === "language") {
                      setActivePreference("Language");
                    } else if (item.key === "appearance") {
                      setActivePreference("Appearance");
                    } else if (item.key === "rate") {
                      setActivePreference("Rating");
                    } else if (item.route) {
                      router.push(item.route);
                    }
                  }}
                >
                  <View style={styles.menuIcon}>
                    <Text style={styles.menuEmoji}>{item.icon}</Text>
                  </View>

                  <View style={styles.menuTextContainer}>
                    <Text
                      style={[styles.menuItemTitle, { color: colors.text }]}
                    >
                      {item.title}
                    </Text>
                    <Text
                      style={[
                        styles.menuItemSubtitle,
                        { color: colors.secondaryText },
                      ]}
                    >
                      {item.subtitle}
                    </Text>
                  </View>

                  {item.toggle ? (
                    <View
                      style={[
                        styles.toggle,
                        notificationsEnabled && styles.toggleActive,
                      ]}
                    >
                      <View
                        style={[
                          styles.toggleCircle,
                          notificationsEnabled && styles.toggleCircleActive,
                        ]}
                      />
                    </View>
                  ) : (
                    <Text style={styles.menuArrow}>›</Text>
                  )}
                </Pressable>
              ))}
            </View>
          </View>
        ))}

        {/* App Information */}
        <View style={styles.appInfo}>
          <Text style={styles.appLogo}>{t("🛍️ SmartMart")}</Text>
          <Text style={styles.appTagline}>{t("shopSmarterLiveBetter")}</Text>
          <Text style={styles.version}>Version 1.0.0</Text>
        </View>

        <View style={{ height: 35 }} />

        <Modal
          visible={activePreference !== null}
          transparent
          animationType="fade"
          onRequestClose={() => setActivePreference(null)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.preferenceModal}>
              <Text style={styles.preferenceTitle}>
                {t("choose")}{" "}
                {activePreference === "Language"
                  ? t("language")
                  : t("appearance")}
              </Text>

              {(activePreference === "Language"
                ? ["English", "Nepali"]
                : ["Light", "Dark", "System"]
              ).map((option) => {
                const selected =
                  activePreference === "Language"
                    ? (language === "en" && option === "English") ||
                      (language === "ne" && option === "Nepali")
                    : selectedAppearance === option;
                return (
                  <Pressable
                    key={option}
                    style={styles.preferenceOption}
                    onPress={() => {
                      if (activePreference === "Language") {
                        setLanguage(option === "English" ? "en" : "ne");
                      } else {
                        setSelectedAppearance(option);
                        setAppearance(option);
                      }

                      setActivePreference(null);
                    }}
                  >
                    <Text style={styles.preferenceOptionText}>{option}</Text>

                    <Text style={styles.preferenceCheck}>
                      {selected ? "✓" : ""}
                    </Text>
                  </Pressable>
                );
              })}

              <Pressable
                onPress={() => setActivePreference(null)}
                style={styles.preferenceCancel}
              >
                <Text style={styles.preferenceCancelText}>{t("cancel")}</Text>
              </Pressable>
            </View>
          </View>
        </Modal>

        <Modal
          visible={activePreference === "Rating"}
          transparent
          animationType="fade"
          onRequestClose={() => setActivePreference(null)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.ratingModal}>
              <Text style={styles.ratingEmoji}>💚</Text>

              <Text style={styles.ratingTitle}>Enjoying SmartMart?</Text>

              <Text style={styles.ratingSubtitle}>
                Tell us how we're doing!
              </Text>

              <View style={styles.starsContainer}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Pressable key={star} onPress={() => setRating(star)}>
                    <Text style={styles.star}>
                      {star <= rating ? "★" : "☆"}
                    </Text>
                  </Pressable>
                ))}
              </View>

              <Text style={styles.ratingHint}>
                {rating === 0
                  ? "Tap a star to rate us"
                  : `${rating} out of 5 stars`}
              </Text>

              <TextInput
                value={ratingFeedback}
                onChangeText={setRatingFeedback}
                placeholder="Share your experience (optional)"
                placeholderTextColor="#94A3B8"
                multiline
                style={styles.feedbackInput}
              />

              <Pressable
                style={styles.ratingSubmit}
                onPress={() => {
                  if (rating === 0) {
                    Alert.alert(
                      "Select a rating",
                      "Please select at least one star.",
                    );
                    return;
                  }

                  Alert.alert(
                    "Thank you!",
                    "Thank you for sharing your feedback with SmartMart.",
                  );

                  setRating(0);
                  setRatingFeedback("");
                  setActivePreference(null);
                }}
              >
                <Text style={styles.ratingSubmitText}>Submit Rating</Text>
              </Pressable>

              <Pressable
                onPress={() => setActivePreference(null)}
                style={styles.ratingCancel}
              >
                <Text style={styles.ratingCancelText}>Maybe Later</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0FDF4",
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 18,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#14532D",
  },
  headerSubtitle: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 5,
  },
  profileCard: {
    marginHorizontal: 18,
    padding: 18,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    flexDirection: "row",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#166534",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  avatar: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: "#DCFCE7",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: 28,
    fontWeight: "800",
    color: "#15803D",
  },
  onlineDot: {
    position: "absolute",
    width: 13,
    height: 13,
    borderRadius: 7,
    backgroundColor: "#22C55E",
    borderWidth: 2,
    borderColor: "#FFFFFF",
    bottom: 1,
    right: 1,
  },
  profileInfo: {
    flex: 1,
    marginLeft: 14,
  },
  userName: {
    fontSize: 16,
    fontWeight: "800",
    color: "#1E293B",
  },
  userEmail: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 4,
  },
  memberBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 20,
    marginTop: 8,
  },
  memberText: {
    fontSize: 9,
    fontWeight: "800",
    color: "#15803D",
  },
  profileArrow: {
    fontSize: 27,
    color: "#94A3B8",
  },
  statsCard: {
    flexDirection: "row",
    backgroundColor: "#166534",
    marginHorizontal: 18,
    marginTop: 16,
    paddingVertical: 19,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statNumber: {
    fontSize: 22,
    color: "#FFFFFF",
    fontWeight: "800",
  },
  statLabel: {
    fontSize: 10,
    color: "#DCFCE7",
    marginTop: 7,
    textAlign: "center",
  },
  statDivider: {
    height: 38,
    width: 1,
    backgroundColor: "#4ADE80",
  },
  section: {
    marginTop: 23,
    marginHorizontal: 18,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "800",
    color: "#64748B",
    letterSpacing: 1,
    marginBottom: 10,
    marginLeft: 4,
  },
  menuCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingHorizontal: 14,
    elevation: 2,
    shadowColor: "#166534",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
  },
  menuBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: "#F0FDF4",
    justifyContent: "center",
    alignItems: "center",
  },
  menuEmoji: {
    fontSize: 19,
  },
  menuTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
  menuTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1E293B",
  },
  menuSubtitle: {
    fontSize: 11,
    color: "#94A3B8",
    marginTop: 4,
  },
  menuArrow: {
    fontSize: 24,
    color: "#CBD5E1",
  },
  toggle: {
    width: 43,
    height: 25,
    borderRadius: 15,
    backgroundColor: "#CBD5E1",
    justifyContent: "center",
    padding: 3,
  },
  toggleActive: {
    backgroundColor: "#22C55E",
  },
  toggleCircle: {
    width: 19,
    height: 19,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
  },
  toggleCircleActive: {
    alignSelf: "flex-end",
  },
  appInfo: {
    alignItems: "center",
    marginTop: 30,
  },
  appLogo: {
    fontSize: 19,
    fontWeight: "800",
    color: "#166534",
  },
  appTagline: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 5,
  },
  version: {
    fontSize: 10,
    color: "#94A3B8",
    marginTop: 9,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },

  preferenceModal: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 22,
  },

  preferenceTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#14532D",
    marginBottom: 18,
  },

  preferenceOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },

  preferenceOptionText: {
    fontSize: 16,
    color: "#1F2937",
  },

  preferenceCheck: {
    fontSize: 20,
    color: "#16A34A",
    fontWeight: "800",
  },

  preferenceCancel: {
    alignItems: "center",
    paddingTop: 18,
  },

  preferenceCancelText: {
    color: "#64748B",
    fontWeight: "700",
  },


ratingModal: {
  width: "100%",
  backgroundColor: "#FFFFFF",
  borderRadius: 24,
  padding: 24,
  alignItems: "center",
},

ratingEmoji: {
  fontSize: 38,
  marginBottom: 10,
},

ratingTitle: {
  fontSize: 21,
  fontWeight: "800",
  color: "#14532D",
  textAlign: "center",
},

ratingSubtitle: {
  fontSize: 13,
  color: "#64748B",
  marginTop: 7,
},

starsContainer: {
  flexDirection: "row",
  justifyContent: "center",
  marginTop: 22,
  gap: 9,
},

star: {
  fontSize: 38,
  color: "#F59E0B",
},

ratingHint: {
  fontSize: 12,
  color: "#64748B",
  marginTop: 8,
},

feedbackInput: {
  width: "100%",
  height: 95,
  borderWidth: 1,
  borderColor: "#E2E8F0",
  borderRadius: 13,
  padding: 12,
  marginTop: 20,
  textAlignVertical: "top",
  color: "#1E293B",
  fontSize: 13,
},

ratingSubmit: {
  width: "100%",
  backgroundColor: "#16A34A",
  padding: 15,
  borderRadius: 13,
  alignItems: "center",
  marginTop: 18,
},

ratingSubmitText: {
  color: "#FFFFFF",
  fontSize: 14,
  fontWeight: "800",
},

ratingCancel: {
  padding: 13,
  marginTop: 4,
},

ratingCancelText: {
  color: "#64748B",
  fontSize: 13,
  fontWeight: "700",
},

});
