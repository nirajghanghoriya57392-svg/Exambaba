import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "Sarkari Job Search": "Sarkari Job Search",
      "Home": "Home",
      "Swipe Map": "Swipe Match",
      "Admin Panel": "Admin Panel",
      "Search jobs...": "Search jobs...",
      "All Categories": "All Categories",
      "UPSC": "UPSC",
      "SSC": "SSC",
      "Bank PO": "Bank PO",
      "Defence": "Defence",
      "Railway": "Railway",
      "Apply Now": "Apply Now",
      "Application Deadline": "Application Deadline",
      "Job Details": "Job Details",
      "Profile": "Profile",
      "Mission Pulse": "Mission Pulse",
      "Dashboard": "Dashboard",
      "About Us": "About Us",
      "Intel Desk": "Intel Desk",
      "Search for missions...": "Search for missions...",
      "Trending Now": "Trending Now",
      "Latest Intelligence": "Latest Intelligence",
      "Company": "Company",
      "Legal": "Legal",
      "Quick Links": "Quick Links",
      "Join Mission": "Join Mission",
      "Jobs": "Jobs",
      "Results": "Results",
      "Admit Cards": "Admit Cards",
      "Board Results": "Board Results",
      "Terms": "Terms of Service",
      "Editorial Policy": "Editorial Policy",
      "Privacy Policy": "Privacy Policy",
      "Contact Us": "Contact Us",
      "Selection Intelligence Hub": "Selection Intelligence Hub",
      "Mission Intelligence": "Mission Intelligence",
      "Student Success Stories": "Student Success Stories",
      "Trusted by thousands of Mission Aspirants": "Trusted by thousands of Mission Aspirants",
      "Check Eligibility": "Check Eligibility",
      "Engagement Grid": "Engagement Grid",
      "Safe Score": "Safe Score",
      "Center Protocol": "Center Protocol"
    }
  },
  hi: {
    translation: {
      "Sarkari Job Search": "सरकारी नौकरी खोज",
      "Home": "होम",
      "Admin Panel": "एडमिन पैनल",
      "Search jobs...": "नौकरी खोजें...",
      "All Categories": "सभी श्रेणियां",
      "UPSC": "यूपीएससी (UPSC)",
      "SSC": "एसएससी (SSC)",
      "Bank PO": "बैंक पीओ",
      "Defence": "रक्षा (Defence)",
      "Railway": "रेलवे",
      "Apply Now": "अभी आवेदन करें",
      "Application Deadline": "आवेदन की अंतिम तिथि",
      "Job Details": "नौकरी विवरण",
      "Profile": "प्रोफ़ाइल",
      "Mission Pulse": "मिशन पल्स",
      "Dashboard": "डैशबोर्ड",
      "About Us": "हमारे बारे में",
      "Intel Desk": "इंटेल डेस्क",
      "Search for missions...": "मिशन खोजें...",
      "Trending Now": "अभी चर्चा में",
      "Latest Intelligence": "ताज़ा जानकारी",
      "Company": "कंपनी",
      "Legal": "कानूनी",
      "Quick Links": "त्वरित लिंक",
      "Join Mission": "मिशन से जुड़ें",
      "Jobs": "नौकरियां",
      "Results": "परिणाम",
      "Admit Cards": "एडमिट कार्ड",
      "Board Results": "बोर्ड परिणाम",
      "Terms": "नियम और शर्तें",
      "Editorial Policy": "संपादकीय नीति",
      "Privacy Policy": "गोपनीयता नीति",
      "Contact Us": "संपर्क करें",
      "Selection Intelligence Hub": "चयन इंटेलिजेंस हब",
      "Mission Intelligence": "मिशन इंटेलिजेंस",
      "Student Success Stories": "छात्र सफलता की कहानियां",
      "Trusted by thousands of Mission Aspirants": "हजारों मिशन उम्मीदवारों द्वारा भरोसा किया गया",
      "Check Eligibility": "पात्रता जांचें",
      "Engagement Grid": "एंगेजमेंट ग्रिड",
      "Safe Score": "सुरक्षित स्कोर",
      "Center Protocol": "केंद्र प्रोटोकॉल"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
