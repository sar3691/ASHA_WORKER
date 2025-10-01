export type LanguageCode = 'en' | 'hi' | 'ta' | 'kn' | 'te';

export const translations = {
  // Onboarding - Language Select
  'onboarding.language.title': {
    en: 'Choose Language',
    hi: 'भाषा चुनें',
    ta: 'மொழியைத் தேர்ந்தெடுக்கவும்',
    kn: 'ಭಾಷೆಯನ್ನು ಆರಿಸಿ',
    te: 'భాషను ఎంచుకోండి',
  },
  'onboarding.language.prompt': {
    en: 'Select your preferred language.',
    hi: 'अपनी पसंदीदा भाषा चुनें।',
    ta: 'உங்களுக்கு விருப்பமான மொழியைத் தேர்ந்தெடுக்கவும்.',
    kn: 'ನಿಮ್ಮ ಆದ್ಯತೆಯ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    te: 'మీకు ఇష్టమైన భాషను ఎంచుకోండి.',
  },
  'onboarding.continue': {
    en: 'Continue',
    hi: 'जारी रखें',
    ta: 'தொடரவும்',
    kn: 'ಮುಂದುವರಿಸಿ',
    te: 'కొనసాగించు',
  },

  // Onboarding - Role Select
  'onboarding.role.title': {
    en: 'Select Your Role',
    hi: 'अपनी भूमिका चुनें',
    ta: 'உங்கள் பங்கைத் தேர்ந்தெடுக்கவும்',
    kn: 'ನಿಮ್ಮ ಪಾತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    te: 'మీ పాత్రను ఎంచుకోండి',
  },
  'onboarding.role.prompt': {
    en: 'You can change this later in settings.',
    hi: 'आप इसे बाद में सेटिंग्स में बदल सकते हैं।',
    ta: 'இதை நீங்கள் பின்னர் அமைப்புகளில் மாற்றலாம்.',
    kn: 'ನೀವು ಇದನ್ನು ನಂತರ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಬದಲಾಯಿಸಬಹುದು.',
    te: 'మీరు దీన్ని తర్వాత సెట్టింగ్‌లలో మార్చవచ్చు.',
  },
  'onboarding.role.asha.title': {
    en: 'ASHA Worker',
    hi: 'आशा कार्यकर्ता',
    ta: 'ஆஷா பணியாளர்',
    kn: 'ಆಶಾ ಕಾರ್ಯಕರ್ತೆ',
    te: 'ఆశా కార్యకర్త',
  },
  'onboarding.role.asha.desc': {
    en: 'Manage patients and tasks.',
    hi: 'रोगियों और कार्यों का प्रबंधन करें।',
    ta: 'நோயாளிகள் மற்றும் பணிகளை நிர்வகிக்கவும்.',
    kn: 'ರೋಗಿಗಳು ಮತ್ತು ಕಾರ್ಯಗಳನ್ನು ನಿರ್ವಹಿಸಿ.',
    te: 'రోగులు మరియు పనులను నిర్వహించండి.',
  },
  'onboarding.role.mother.title': {
    en: 'Mother',
    hi: 'माँ',
    ta: 'தாய்',
    kn: 'ತಾಯಿ',
    te: 'తల్లి',
  },
  'onboarding.role.mother.desc': {
    en: 'Track your pregnancy and health.',
    hi: 'अपनी गर्भावस्था और स्वास्थ्य को ट्रैक करें।',
    ta: 'உங்கள் கர்ப்பம் மற்றும் ஆரோக்கியத்தைக் கண்காணிக்கவும்.',
    kn: 'ನಿಮ್ಮ ಗರ್ಭಧಾರಣೆ ಮತ್ತು ಆರೋಗ್ಯವನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ.',
    te: 'మీ గర్భం మరియు ఆరోగ్యాన్ని ట్రాక్ చేయండి.',
  },
  'onboarding.role.caregiver.title': {
    en: 'Caregiver',
    hi: 'देखभाल करने वाला',
    ta: 'பராமரிப்பாளர்',
    kn: 'ಆರೈಕೆ ಮಾಡುವವರು',
    te: 'సంరక్షకుడు',
  },
  'onboarding.role.caregiver.desc': {
    en: "Manage a child's health records.",
    hi: 'एक बच्चे के स्वास्थ्य रिकॉर्ड का प्रबंधन करें।',
    ta: 'குழந்தையின் சுகாதார பதிவுகளை நிர்வகிக்கவும்.',
    kn: 'ಮಗುವಿನ ಆರೋಗ್ಯ ದಾಖಲೆಗಳನ್ನು ನಿರ್ವಹಿಸಿ.',
    te: 'పిల్లల ఆరోగ్య రికార్డులను నిర్వహించండి.',
  },

  // Onboarding - Consent
  'onboarding.consent.title': {
    en: 'Consent',
    hi: 'सहमति',
    ta: 'ஒப்புதல்',
    kn: 'ಒಪ್ಪಿಗೆ',
    te: 'సమ్మతి',
  },
  'onboarding.consent.text': {
    en: 'ASHA Care collects and stores health information to provide better care for mothers and children. Your data is stored securely and used only for healthcare purposes.',
    hi: 'आशा केयर माताओं और बच्चों की बेहतर देखभाल प्रदान करने के लिए स्वास्थ्य जानकारी एकत्र और संग्रहीत करता है। आपका डेटा सुरक्षित रूप से संग्रहीत किया जाता है और केवल स्वास्थ्य देखभाल उद्देश्यों के लिए उपयोग किया जाता है।',
    ta: 'ஆஷா கேர் தாய்மார்கள் மற்றும் குழந்தைகளுக்கான சிறந்த பராமரிப்பை வழங்க சுகாதார தகவல்களை சேகரித்து சேமிக்கிறது. உங்கள் தரவு பாதுகாப்பாக சேமிக்கப்பட்டு சுகாதார நோக்கங்களுக்காக மட்டுமே பயன்படுத்தப்படுகிறது.',
    kn: 'ಆಶಾ ಕೇರ್ ತಾಯಂದಿರು ಮತ್ತು ಮಕ್ಕಳಿಗೆ ಉತ್ತಮ ಆರೈಕೆ ನೀಡಲು ಆರೋಗ್ಯ ಮಾಹಿತಿಯನ್ನು ಸಂಗ್ರಹಿಸುತ್ತದೆ ಮತ್ತು ಸಂಗ್ರಹಿಸುತ್ತದೆ. ನಿಮ್ಮ ಡೇಟಾವನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ ಮತ್ತು ಆರೋಗ್ಯ ಉದ್ದೇಶಗಳಿಗಾಗಿ ಮಾತ್ರ ಬಳಸಲಾಗುತ್ತದೆ.',
    te: 'ఆశా కేర్ తల్లులు మరియు పిల్లలకు మెరుగైన సంరక్షణను అందించడానికి ఆరోగ్య సమాచారాన్ని సేకరించి నిల్వ చేస్తుంది. మీ డేటా సురక్షితంగా నిల్వ చేయబడుతుంది మరియు ఆరోగ్య సంరక్షణ ప్రయోజనాల కోసం మాత్రమే ఉపయోగించబడుతుంది.',
  },
  'onboarding.consent.checkbox': {
    en: 'I have consent to collect and store health data.',
    hi: 'मुझे स्वास्थ्य डेटा एकत्र करने और संग्रहीत करने की सहमति है।',
    ta: 'சுகாதாரத் தரவைச் சேகரித்துச் சேமிக்க எனக்கு ஒப்புதல் உள்ளது.',
    kn: 'ಆರೋಗ್ಯ ಡೇಟಾವನ್ನು ಸಂಗ್ರಹಿಸಲು ಮತ್ತು ಸಂಗ್ರಹಿಸಲು ನನಗೆ ಒಪ್ಪಿಗೆ ಇದೆ.',
    te: 'ఆరోగ్య డేటాను సేకరించి నిల్వ చేయడానికి నాకు సమ్మతి ఉంది.',
  },
  'onboarding.consent.policy': {
    en: 'View Privacy Policy',
    hi: 'गोपनीयता नीति देखें',
    ta: 'தனியுரிமைக் கொள்கையைப் பார்க்கவும்',
    kn: 'ಗೌಪ್ಯತೆ ನೀತಿಯನ್ನು ವೀಕ್ಷಿಸಿ',
    te: 'గోప్యతా విధానాన్ని వీక్షించండి',
  },
  'onboarding.consent.agree': {
    en: 'Agree & Continue',
    hi: 'सहमत हों और जारी रखें',
    ta: 'ஏற்றுக்கொண்டு தொடரவும்',
    kn: 'ಒಪ್ಪಿಗೆ ಮತ್ತು ಮುಂದುವರಿಸಿ',
    te: 'అంగీకరించి కొనసాగించండి',
  },
  
  // Onboarding - Login
  'onboarding.login.welcome': {
    en: 'Welcome!',
    hi: 'आपका स्वागत है!',
    ta: 'வருக!',
    kn: 'ಸ್ವಾಗತ!',
    te: 'స్వాగతం!',
  },
  'onboarding.login.prompt': {
    en: 'Enter your details to log in.',
    hi: 'लॉग इन करने के लिए अपना विवरण दर्ज करें।',
    ta: 'உள்நுழைய உங்கள் விவரங்களை உள்ளிடவும்.',
    kn: 'ಲಾಗಿನ್ ಮಾಡಲು ನಿಮ್ಮ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.',
    te: 'లాగిన్ చేయడానికి మీ వివరాలను నమోదు చేయండి.',
  },
  'onboarding.login.name_label': {
    en: 'Full Name',
    hi: 'पूरा नाम',
    ta: 'முழு பெயர்',
    kn: 'ಪೂರ್ಣ ಹೆಸರು',
    te: 'పూర్తి పేరు',
  },
  'onboarding.login.name_placeholder': {
    en: 'e.g. Meena Kumari',
    hi: 'उदा. मीना कुमारी',
    ta: 'எ.கா. மீனா குமாரி',
    kn: 'ಉದಾ. ಮೀನಾ ಕುಮಾರಿ',
    te: 'ఉదా. మీనా కుమారి',
  },
  'onboarding.login.phone_label': {
    en: 'Phone Number',
    hi: 'फ़ोन नंबर',
    ta: 'தொலைபேசி எண்',
    kn: 'ಫೋನ್ ಸಂಖ್ಯೆ',
    te: 'ఫోను నంబరు',
  },
  'onboarding.login.phone_placeholder': {
    en: '10-digit mobile number',
    hi: '10 अंकों का मोबाइल नंबर',
    ta: '10 இலக்க மொபைல் எண்',
    kn: '10-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
    te: '10-అంకెల మొబైల్ నంబర్',
  },
  'onboarding.login.button': {
    en: 'Login',
    hi: 'लॉग इन करें',
    ta: 'உள்நுழை',
    kn: 'ಲಾಗಿನ್',
    te: 'ప్రవేశించండి',
  },
};

export type TranslationKey = keyof typeof translations;
