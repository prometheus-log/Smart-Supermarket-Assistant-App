
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  StatusBar,
} from "react-native";
import { useRouter } from "expo-router";
import { useTheme } from "../../context/ThemeContext";
import { useLanguage } from "../../context/LanguageContext";

const faqs = [
  {
    question: "How do I add products to my shopping list?",
    answer:
      "Open the Products screen, browse or search for an item, and tap Add to List. The product will appear in your Shopping List.",
  },
  {
    question: "How can I remove an item from my shopping list?",
    answer:
      "Open your Shopping List and use the remove option next to the product you want to delete.",
  },
  {
    question: "How is my estimated basket total calculated?",
    answer:
      "The estimated total is calculated by adding the prices of all active items in your shopping list.",
  },
  {
    question: "Can I mark products as completed?",
    answer:
      "Yes. Tap the completion control next to an item when you have finished shopping for it.",
  },
  {
    question: "How do I change the app language?",
    answer:
      "Go to Profile, open Language under Preferences, and choose English or Nepali.",
  },
  {
    question: "How do I change the app appearance?",
    answer:
      "Go to Profile and select Appearance. You can choose Light, Dark, or System mode.",
  },
];

export default function HelpScreen() {
  const router = useRouter();
  const { isDark, colors } = useTheme();
  const [expandedIndex, setExpandedIndex] = useState(null);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={[styles.backButton, { color: colors.text }]}>‹ Back</Text>
        </Pressable>

        <Text style={[styles.headerTitle, { color: colors.text }]}>
          Help & Support
        </Text>
        <Text style={[styles.subtitle, { color: colors.secondaryText }]}>
          Find answers to your questions
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.banner}>
          <Text style={styles.bannerEmoji}>💚</Text>
          <Text style={styles.bannerTitle}>How can we help you?</Text>
          <Text style={styles.bannerSubtitle}>
            Browse our frequently asked questions below.
          </Text>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Frequently Asked Questions
        </Text>

        {faqs.map((faq, index) => {
          const expanded = expandedIndex === index;

          return (
            <View
              key={index}
              style={[
                styles.faqCard,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <Pressable
                style={styles.questionRow}
                onPress={() =>
                  setExpandedIndex(expanded ? null : index)
                }
              >
                <Text style={[styles.question, { color: colors.text }]}>
                  {faq.question}
                </Text>
                <Text style={styles.arrow}>{expanded ? "−" : "+"}</Text>
              </Pressable>

              {expanded && (
                <Text style={[styles.answer, { color: colors.secondaryText }]}>
                  {faq.answer}
                </Text>
              )}
            </View>
          );
        })}

        <View style={styles.footer}>
          <Text style={{ color: colors.secondaryText }}>
            Still need help? Contact our support team.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 18,
  },
  backButton: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 18,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: "800",
  },
  subtitle: {
    fontSize: 13,
    marginTop: 5,
  },
  banner: {
    backgroundColor: "#166534",
    marginHorizontal: 18,
    marginTop: 5,
    padding: 24,
    borderRadius: 22,
  },
  bannerEmoji: {
    fontSize: 30,
  },
  bannerTitle: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "800",
    marginTop: 12,
  },
  bannerSubtitle: {
    color: "#DCFCE7",
    fontSize: 13,
    marginTop: 7,
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    marginHorizontal: 20,
    marginTop: 28,
    marginBottom: 14,
  },
  faqCard: {
    marginHorizontal: 18,
    marginBottom: 11,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 16,
  },
  questionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 17,
  },
  question: {
    fontSize: 14,
    fontWeight: "700",
    flex: 1,
    paddingRight: 12,
  },
  arrow: {
    color: "#16A34A",
    fontSize: 24,
    fontWeight: "600",
  },
  answer: {
    fontSize: 13,
    lineHeight: 21,
    paddingBottom: 17,
  },
  footer: {
    alignItems: "center",
    padding: 25,
  },
});
