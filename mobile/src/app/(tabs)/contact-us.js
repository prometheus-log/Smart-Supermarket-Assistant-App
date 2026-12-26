
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  StyleSheet,
  StatusBar,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { useTheme } from "../../context/ThemeContext";

export default function ContactUsScreen() {
  const router = useRouter();
  const { isDark, colors } = useTheme();
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!subject.trim() || !message.trim()) {
      Alert.alert("Missing information", "Please enter a subject and message.");
      return;
    }

    Alert.alert(
      "Message saved",
      "Your message form is working. Sending messages will be enabled when support integration is connected."
    );

    setSubject("");
    setMessage("");
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={[styles.backButton, { color: colors.text }]}>‹ Back</Text>
        </Pressable>

        <Text style={[styles.headerTitle, { color: colors.text }]}>
          Contact Us
        </Text>
        <Text style={[styles.subtitle, { color: colors.secondaryText }]}>
          We'd love to hear from you
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.banner}>
          <Text style={styles.bannerEmoji}>💬</Text>
          <Text style={styles.bannerTitle}>We're here to help!</Text>
          <Text style={styles.bannerSubtitle}>
            Have a question or facing a problem? Send us a message.
          </Text>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Get in Touch
        </Text>

        <View style={[styles.contactCard, { backgroundColor: colors.surface }]}>
          <Text style={styles.contactIcon}>✉️</Text>
          <View style={styles.contactInfo}>
            <Text style={[styles.contactTitle, { color: colors.text }]}>
              Email Support
            </Text>
            <Text style={[styles.contactSubtitle, { color: colors.secondaryText }]}>
              Official support email coming soon
            </Text>
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Send Us a Message
        </Text>

        <View style={[styles.formCard, { backgroundColor: colors.surface }]}>
          <Text style={[styles.label, { color: colors.text }]}>
            Subject
          </Text>

          <TextInput
            value={subject}
            onChangeText={setSubject}
            placeholder="What do you need help with?"
            placeholderTextColor={colors.secondaryText}
            style={[
              styles.input,
              {
                color: colors.text,
                borderColor: colors.border,
                backgroundColor: colors.background,
              },
            ]}
          />

          <Text style={[styles.label, { color: colors.text }]}>
            Your Message
          </Text>

          <TextInput
            value={message}
            onChangeText={setMessage}
            placeholder="Describe your question or issue..."
            placeholderTextColor={colors.secondaryText}
            multiline
            textAlignVertical="top"
            style={[
              styles.input,
              styles.messageInput,
              {
                color: colors.text,
                borderColor: colors.border,
                backgroundColor: colors.background,
              },
            ]}
          />

          <Pressable style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>Send Message →</Text>
          </Pressable>
        </View>

        <Text style={[styles.footer, { color: colors.secondaryText }]}>
          Thank you for choosing SmartMart 💚
        </Text>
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
    lineHeight: 20,
    marginTop: 7,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    marginHorizontal: 20,
    marginTop: 25,
    marginBottom: 13,
  },
  contactCard: {
    marginHorizontal: 18,
    padding: 17,
    borderRadius: 17,
    flexDirection: "row",
    alignItems: "center",
  },
  contactIcon: {
    fontSize: 25,
    marginRight: 14,
  },
  contactInfo: {
    flex: 1,
  },
  contactTitle: {
    fontSize: 14,
    fontWeight: "700",
  },
  contactSubtitle: {
    fontSize: 12,
    marginTop: 5,
  },
  formCard: {
    marginHorizontal: 18,
    padding: 18,
    borderRadius: 18,
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 9,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 13,
    fontSize: 13,
    marginBottom: 18,
  },
  messageInput: {
    height: 120,
  },
  submitButton: {
    backgroundColor: "#16A34A",
    borderRadius: 13,
    padding: 16,
    alignItems: "center",
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },
  footer: {
    textAlign: "center",
    fontSize: 12,
    marginVertical: 25,
  },
});
