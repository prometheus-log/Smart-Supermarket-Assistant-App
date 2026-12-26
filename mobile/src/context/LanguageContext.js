import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const LanguageContext = createContext(null);

const translations = {
  en: {
    // Navigation
    home: "Home",
    products: "Products",
    shoppingList: "My Shopping List",
    profile: "Profile",

    // Home
    welcome: "Your everyday grocery partner",
    shopByCategory: "Shop by category",
    findWhatYouNeed: "Find what you need",
    popularProducts: "Popular products",
    customerFavourites: "Customer favourites",
    searchGroceries: "Search groceries, fruits, snacks...",
    freshPicks: "FRESH PICKS FOR YOU",
    freshnessTitle: "Freshness\nyou can trust.",
    everythingInOnePlace: "Everything you need, all in one place.",
    shopNow: "Shop now",
    seeAll: "See all",
    viewAll: "View all",
    happyShopping: "Happy shopping!",
    shoppingSmarter: "Making your everyday shopping smarter and easier.",
    fruits: "Fruits",
    vegetables: "Vegetables",
    dairy: "Dairy",
    snacks: "Snacks",
    freshApples: "Fresh Apples",
    freshMilk: "Fresh Milk",
    freshBroccoli: "Fresh Broccoli",
    orangeJuice: "Orange Juice",

    // Additional Profile translations
    manageAccount: "Manage your account and preferences",
    welcomeToSmartMart: "Welcome to SmartMart!",
    smartShopper: "SMART SHOPPER",
    myAccount: "MY ACCOUNT",
    preferences: "PREFERENCES",
    support: "SUPPORT",
    manageDetails: "Manage your details",
    manageLocations: "Manage delivery locations",
    manageAlerts: "Manage your alerts",
    appearanceMode: "mode",
    findAnswers: "Find answers to your questions",
    hereToHelp: "We are here to help",
    shareExperience: "Share your experience",
    choose: "Choose",
    shopSmarterLiveBetter: "Shop smarter. Live better.",

    // Products
    allProducts: "All Products",
    searchProducts: "Search products...",
    add: "Add",

    // Products screen
    ourStore: "Our Store",
    findEverydayEssentials: "Find your everyday essentials",
    products: "Products",
    searchGroceries: "Search for groceries...",
    smartShopping: "SMART SHOPPING",
    everythingFresh: "Everything fresh,\nall in one place.",
    exploreCollection: "Explore our grocery collection.",
    categories: "Categories",
    chooseCategory: "Choose a category",
    all: "All",
    fruits: "Fruits",
    vegetables: "Vegetables",
    dairy: "Dairy",
    snacks: "Snacks",
    beverages: "Beverages",
    allProducts: "All Products",
    freshPicksShopping: "Fresh picks for your shopping list",
    inStock: "In Stock",
    addedToList: "Added to your list!",
    addedProductMessage: "has been added to your shopping list.",
    noProductsFound: "No products found",
    tryAnotherSearch: "Try another search or choose a different category.",
    showAllProducts: "Show all products",
    freshChoices: "Fresh choices, smarter shopping.",
    addFavouriteProducts: "Add your favourite products to your shopping list.",
    freshApples: "Fresh Apples",
    freshBananas: "Fresh Bananas",
    sweetOranges: "Sweet Oranges",
    freshBroccoli: "Fresh Broccoli",
    freshCarrots: "Fresh Carrots",
    freshMilk: "Fresh Milk",
    cheddarCheese: "Cheddar Cheese",
    potatoChips: "Potato Chips",
    orangeJuice: "Orange Juice",
    freshBread: "Fresh Bread",

    // Shopping List
    myBasket: "My Basket",
    basketSubtitle: "Everything you need, in one place.",
    estimatedBasketTotal: "ESTIMATED BASKET TOTAL",
    itemsCompleted: "items completed",
    addSomething: "Add something",
    whatDoYouNeed: "What do you need today?",
    yourShoppingItems: "Your shopping items",
    completed: "Completed",
    purchased: "Purchased",
    onShoppingList: "On your shopping list",
    yourBasketWaiting: "Your basket is waiting!",
    emptyBasketMessage:
      "You haven't added anything yet. Explore our products and start building your shopping list.",
    smartShoppingSimple: "Smart shopping, made simple 🌿",
    shoppingExperience:
      "Keep track of your groceries and enjoy a smarter shopping experience.",

    // Profile and settings
    myProfile: "My Profile",
    personalInformation: "Personal Information",
    myAddresses: "My Addresses",
    notifications: "Notifications",
    language: "Language",
    appearance: "Appearance",
    help: "Help & FAQs",
    contactUs: "Contact Us",
    rateApp: "Rate SmartMart",
    chooseLanguage: "Choose Language",
    english: "English",
    nepali: "Nepali",
    cancel: "Cancel",
    light: "Light",
    dark: "Dark",
    system: "System",
  },

  ne: {
    // Navigation
    home: "गृहपृष्ठ",
    products: "सामानहरू",
    shoppingList: "मेरो किनमेल सूची",
    profile: "प्रोफाइल",

    // Home
    welcome: "तपाईंको दैनिक किराना साथी",
    shopByCategory: "श्रेणीअनुसार सामान छान्नुहोस्",
    findWhatYouNeed: "आवश्यक सामान खोज्नुहोस्",
    popularProducts: "लोकप्रिय सामानहरू",
    customerFavourites: "ग्राहकका मनपर्ने सामानहरू",
    searchGroceries: "किराना, फलफूल र खाजा खोज्नुहोस्...",
    freshPicks: "तपाईंका लागि ताजा सामान",
    freshnessTitle: "ताजापन,\nजसमा तपाईं भरोसा गर्न सक्नुहुन्छ।",
    everythingInOnePlace: "तपाईंलाई चाहिने सबै सामान एकै ठाउँमा।",
    shopNow: "अहिले किनमेल गर्नुहोस्",
    seeAll: "सबै हेर्नुहोस्",
    viewAll: "सबै हेर्नुहोस्",
    happyShopping: "शुभ किनमेल!",
    shoppingSmarter: "तपाईंको दैनिक किनमेललाई अझ स्मार्ट र सजिलो बनाउँदै।",
    fruits: "फलफूल",
    vegetables: "तरकारी",
    dairy: "दुग्ध पदार्थ",
    snacks: "खाजा",
    freshApples: "ताजा स्याउ",
    freshMilk: "ताजा दूध",
    freshBroccoli: "ताजा ब्रोकाउली",
    orangeJuice: "सुन्तलाको जुस",

    // Additional Profile translations
    manageAccount: "आफ्नो खाता र प्राथमिकताहरू व्यवस्थापन गर्नुहोस्",
    welcomeToSmartMart: "SmartMart मा स्वागत छ!",
    smartShopper: "स्मार्ट ग्राहक",
    myAccount: "मेरो खाता",
    preferences: "प्राथमिकताहरू",
    support: "सहयोग",
    manageDetails: "आफ्नो विवरण व्यवस्थापन गर्नुहोस्",
    manageLocations: "डेलिभरी ठेगानाहरू व्यवस्थापन गर्नुहोस्",
    manageAlerts: "आफ्ना सूचनाहरू व्यवस्थापन गर्नुहोस्",
    appearanceMode: "मोड",
    findAnswers: "तपाईंका प्रश्नहरूको उत्तर खोज्नुहोस्",
    hereToHelp: "हामी सहयोग गर्न यहाँ छौँ",
    shareExperience: "आफ्नो अनुभव साझा गर्नुहोस्",
    choose: "छान्नुहोस्",
    shopSmarterLiveBetter: "स्मार्ट किनमेल गर्नुहोस्, राम्रो जीवन जिउनुहोस्।",

    // Products
    allProducts: "सबै सामानहरू",
    searchProducts: "सामान खोज्नुहोस्...",
    add: "थप्नुहोस्",

    // Products screen
    ourStore: "हाम्रो पसल",
    findEverydayEssentials: "तपाईंलाई चाहिने दैनिक सामान खोज्नुहोस्",
    products: "सामानहरू",
    searchGroceries: "किराना सामान खोज्नुहोस्...",
    smartShopping: "स्मार्ट किनमेल",
    everythingFresh: "सबै ताजा सामान,\nएकै ठाउँमा।",
    exploreCollection: "हाम्रा किराना सामानहरू हेर्नुहोस्।",
    categories: "श्रेणीहरू",
    chooseCategory: "श्रेणी छान्नुहोस्",
    all: "सबै",
    fruits: "फलफूल",
    vegetables: "तरकारी",
    dairy: "दुग्ध पदार्थ",
    snacks: "खाजा",
    beverages: "पेय पदार्थ",
    allProducts: "सबै सामानहरू",
    freshPicksShopping: "तपाईंको किनमेल सूचीका लागि ताजा सामान",
    inStock: "स्टकमा उपलब्ध",
    addedToList: "तपाईंको सूचीमा थपियो!",
    addedProductMessage: " तपाईंको किनमेल सूचीमा थपिएको छ।",
    noProductsFound: "कुनै सामान भेटिएन",
    tryAnotherSearch: "अर्को शब्द खोज्नुहोस् वा फरक श्रेणी छान्नुहोस्।",
    showAllProducts: "सबै सामानहरू देखाउनुहोस्",
    freshChoices: "ताजा सामान, स्मार्ट किनमेल।",
    addFavouriteProducts: "आफ्ना मनपर्ने सामानहरू किनमेल सूचीमा थप्नुहोस्।",
    freshApples: "ताजा स्याउ",
    freshBananas: "ताजा केरा",
    sweetOranges: "मिठा सुन्तला",
    freshBroccoli: "ताजा ब्रोकाउली",
    freshCarrots: "ताजा गाजर",
    freshMilk: "ताजा दूध",
    cheddarCheese: "चेडर चीज",
    potatoChips: "आलुका चिप्स",
    orangeJuice: "सुन्तलाको जुस",
    freshBread: "ताजा पाउरोटी",

    // Shopping List
    myBasket: "मेरो किनमेल टोकरी",
    basketSubtitle: "तपाईंलाई चाहिने सबै सामान एकै ठाउँमा।",
    estimatedBasketTotal: "अनुमानित किनमेल कुल रकम",
    itemsCompleted: "सामान पूरा भयो",
    addSomething: "केही सामान थप्नुहोस्",
    whatDoYouNeed: "आज तपाईंलाई के चाहिन्छ?",
    yourShoppingItems: "तपाईंको किनमेलका सामानहरू",
    completed: "पूरा भएका सामानहरू",
    purchased: "किनिसकिएको",
    onShoppingList: "तपाईंको किनमेल सूचीमा",
    yourBasketWaiting: "तपाईंको टोकरी खाली छ!",
    emptyBasketMessage:
      "तपाईंले अहिलेसम्म कुनै सामान थप्नुभएको छैन। हाम्रा सामानहरू हेर्नुहोस् र आफ्नो किनमेल सूची बनाउन सुरु गर्नुहोस्।",
    smartShoppingSimple: "सजिलो स्मार्ट किनमेल 🌿",
    shoppingExperience:
      "आफ्ना किराना सामानहरूको हिसाब राख्नुहोस् र स्मार्ट किनमेलको अनुभव लिनुहोस्।",

    // Profile and settings
    myProfile: "मेरो प्रोफाइल",
    personalInformation: "व्यक्तिगत जानकारी",
    myAddresses: "मेरा ठेगानाहरू",
    notifications: "सूचनाहरू",
    language: "भाषा",
    appearance: "देखावट",
    help: "सहयोग र सोधिने प्रश्नहरू",
    contactUs: "हामीलाई सम्पर्क गर्नुहोस्",
    rateApp: "SmartMart लाई मूल्याङ्कन गर्नुहोस्",
    chooseLanguage: "भाषा छान्नुहोस्",
    english: "अङ्ग्रेजी",
    nepali: "नेपाली",
    cancel: "रद्द गर्नुहोस्",
    light: "लाइट",
    dark: "डार्क",
    system: "सिस्टमअनुसार",
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState("en");

  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const savedLanguage = await AsyncStorage.getItem("appLanguage");

        if (savedLanguage === "en" || savedLanguage === "ne") {
          setLanguageState(savedLanguage);
        }
      } catch (error) {
        console.log("Could not load language:", error);
      }
    };

    loadLanguage();
  }, []);

  const setLanguage = async (newLanguage) => {
    if (newLanguage !== "en" && newLanguage !== "ne") return;

    setLanguageState(newLanguage);

    try {
      await AsyncStorage.setItem("appLanguage", newLanguage);
    } catch (error) {
      console.log("Could not save language:", error);
    }
  };

  const t = (key) => {
    return translations[language][key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
}
