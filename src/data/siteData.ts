import type { LocalizedText } from '../i18n/types';
import { MEDIA_LIBRARY, type MediaAsset } from './mediaLibrary';

export const VERIFIED_ORG = {
  englishName: 'Janiv Beghar Nivara Kendra',
  marathiName: 'जाणीव बेघर निवारा केंद्र',
  hindiName: 'जाणीव बेघर निवारा केंद्र',
  operatingOrgEnglish: 'Janabandhilki Bahuuddeshiya Sevabhavi Sanstha',
  operatingOrgDevanagari: 'जनबांधिलकी बहुउद्देशीय सेवाभावी संस्था',
  addressLine1: 'Amardham Road, Multanpura,',
  addressLine2: 'Nashik, Maharashtra – 422001, India',
  fullAddress: 'Amardham Road, Multanpura, Nashik, Maharashtra – 422001, India',
  phoneDisplay: '+91 9420904335',
  phoneTelHref: 'tel:+919420904335',
  secondaryPhoneDisplay: '+91 8421112489',
  secondaryPhoneTelHref: 'tel:+918421112489',
  phonesDisplayJoined: '+91 9420904335 / +91 8421112489',
  phoneContacts: [
    { display: '+91 9420904335', telHref: 'tel:+919420904335' },
    { display: '+91 8421112489', telHref: 'tel:+918421112489' },
  ],
  whatsappHref:
    'https://wa.me/919420904335?text=Namaskar%2C%20I%20would%20like%20to%20connect%20with%20Janiv%20Beghar%20Nivara%20Kendra.',
  googleMapsHref:
    'https://www.google.com/maps/search/?api=1&query=Amardham+Road,+Multanpura,+Nashik,+Maharashtra+422001,+India',
  instagramUrl: 'https://www.instagram.com/janiv_nivara_kendra/',
  instagramHandle: '@janiv_nivara_kendra',
  upiId: 'janbandhilakisanstha@sbi',
  upiQrAssetPath: 'assets/aistudio/official-upi-qr.jpg',
  city: 'Nashik',
  state: 'Maharashtra',
  postalCode: '422001',
  country: 'IN',
} as const;

export interface ProgramItem {
  slug: string;
  categoryKey: 'shelter' | 'essentials' | 'health' | 'rehabilitation';
  categoryLabel: LocalizedText;
  title: LocalizedText;
  shortDescription: LocalizedText;
  overview: LocalizedText;
  whoItHelps: LocalizedText;
  supportIncludes: LocalizedText[];
  media: MediaAsset;
  suggestedAmountInr: number;
}

export const PROGRAMS: ProgramItem[] = [
  {
    slug: 'safe-shelter',
    categoryKey: 'shelter',
    categoryLabel: { en: 'Shelter', hi: 'आश्रय', mr: 'निवारा' },
    title: {
      en: 'Safe Shelter',
      hi: 'सुरक्षित आश्रय',
      mr: 'सुरक्षित निवारा',
    },
    shortDescription: {
      en: 'Providing a safe and supportive place to stay for homeless and abandoned individuals.',
      hi: 'बेघर और परित्यक्त व्यक्तियों को रहने के लिए सुरक्षित और सहयोगात्मक स्थान प्रदान करना।',
      mr: 'बेघर आणि निराधार व्यक्तींना राहण्यासाठी सुरक्षित आणि आधार देणारे स्थान उपलब्ध करून देणे.',
    },
    overview: {
      en: 'A safe roof is the first step away from distress and vulnerability. At Janiv Beghar Nivara Kendra, we offer protected residential accommodation with particular attention to homeless, destitute, and abandoned women who have no safe place to stay.',
      hi: 'सुरक्षित छत किसी भी असहाय व्यक्ति के लिए सम्मानजनक जीवन की पहली सीढ़ी है। जाणीव बेघर निवारा केंद्र में बेघर, निराश्रित और परित्यक्त व्यक्तियों—विशेषकर उन महिलाओं के लिए जिनके पास कोई सुरक्षित ठिकाना नहीं है—सुरक्षित आवास की व्यवस्था की जाती है।',
      mr: 'सुरक्षित छत ही कोणत्याही निराधार व्यक्तीसाठी सन्मानजनक जीवनाची पहिली पायरी आहे. जाणीव बेघर निवारा केंद्रात बेघर, निराधार आणि परित्यक्त व्यक्तींसाठी—विशेषतः ज्या महिलांना राहण्यासाठी सुरक्षित जागा नाही—सुरक्षित निवासाची व्यवस्था केली जाते.',
    },
    whoItHelps: {
      en: 'Homeless, abandoned, elderly, and vulnerable individuals—especially women—seeking immediate protection and a respectful place to stay.',
      hi: 'बेघर, परित्यक्त, बुजुर्ग और असहाय व्यक्ति—विशेषकर महिलाएँ—जिन्हें तत्काल सुरक्षित आश्रय की आवश्यकता है।',
      mr: 'बेघर, परित्यक्त, ज्येष्ठ व असुरक्षित व्यक्ती—विशेषतः महिला—ज्यांना तात्काळ सुरक्षित निवाऱ्याची गरज आहे.',
    },
    supportIncludes: [
      {
        en: 'Clean, protected resting space with bedding and basic hygiene access.',
        hi: 'बिस्तर और स्वच्छता सुविधाओं के साथ साफ व सुरक्षित आवास।',
        mr: 'स्वच्छ व सुरक्षित निवास, अंथरूण-पांघरूण व स्वच्छतेच्या मूलभूत सुविधा.',
      },
      {
        en: 'Compassionate day-to-day supervision by shelter caregivers.',
        hi: 'आश्रय सेवकों द्वारा संवेदनशील दैनिक देखरेख।',
        mr: 'निवारा सेवकांकडून संवेदनशील दैनंदिन देखभाल.',
      },
      {
        en: 'A respectful, calm environment prioritizing personal safety and privacy.',
        hi: 'व्यक्तिगत सुरक्षा और गोपनीयता को प्राथमिकता देने वाला शांत वातावरण।',
        mr: 'वैयक्तिक सुरक्षितता आणि गोपनीयतेला प्राधान्य देणारे शांत वातावरण.',
      },
    ],
    media: MEDIA_LIBRARY.safeShelter,
    suggestedAmountInr: 501,
  },
  {
    slug: 'food-and-nutrition',
    categoryKey: 'essentials',
    categoryLabel: { en: 'Nutrition', hi: 'पोषण', mr: 'पोषण' },
    title: {
      en: 'Food and Nutrition',
      hi: 'भोजन और पोषण',
      mr: 'अन्न आणि पोषण',
    },
    shortDescription: {
      en: 'Providing free meals and essential nutritional support.',
      hi: 'निःशुल्क भोजन और आवश्यक पोषण सहायता प्रदान करना।',
      mr: 'मोफत जेवण आणि आवश्यक पौष्टिक आहार उपलब्ध करून देणे.',
    },
    overview: {
      en: 'Regular, hygienic, and freshly prepared meals are vital for physical recovery and strength. Our shelter provides free daily meals and clean drinking water so residents do not have to worry about hunger.',
      hi: 'शारीरिक स्वास्थ्य और शक्ति के लिए नियमित, स्वच्छ और ताज़ा भोजन अत्यंत आवश्यक है। हमारे आश्रय केंद्र में निःशुल्क दैनिक भोजन और स्वच्छ पेयजल की व्यवस्था की जाती है।',
      mr: 'शारीरिक आरोग्य आणि शक्तीसाठी नियमित, स्वच्छ व ताजे जेवण अत्यंत महत्त्वाचे आहे. आमच्या निवारा केंद्रात मोफत दैनंदिन जेवण व स्वच्छ पिण्याचे पाणी दिले जाते.',
    },
    whoItHelps: {
      en: 'Shelter residents and destitute individuals in need of regular, balanced Indian meals and nutritional care.',
      hi: 'आश्रय केंद्र में रहने वाले व्यक्ति और ज़रूरतमंद निराश्रित जिन्हें नियमित व संतुलित भोजन की आवश्यकता है।',
      mr: 'निवारा केंद्रातील रहिवासी आणि नियमित, संतुलित भारतीय आहाराची गरज असलेल्या गरजू व्यक्ती.',
    },
    supportIncludes: [
      {
        en: 'Freshly prepared, wholesome vegetarian meals served daily.',
        hi: 'प्रतिदिन ताज़ा और पौष्टिक शाकाहारी भोजन।',
        mr: 'दररोज ताजे व सकस शाकाहारी जेवण.',
      },
      {
        en: 'Clean drinking water and simple dietary attention for elderly or recovering residents.',
        hi: 'स्वच्छ पेयजल तथा बुजुर्गों और स्वास्थ्य लाभ ले रहे व्यक्तियों के लिए उपयुक्त आहार।',
        mr: 'स्वच्छ पिण्याचे पाणी तसेच ज्येष्ठ व आजारातून बऱ्या होणाऱ्या व्यक्तींसाठी योग्य आहार.',
      },
      {
        en: 'Community grain and ration donation coordination.',
        hi: 'अनाज और राशन सहयोग का सुव्यवस्थित समन्वय।',
        mr: 'अन्नधान्य आणि शिधा दानाचे सुयोग्य समन्वय.',
      },
    ],
    media: MEDIA_LIBRARY.foodNutrition,
    suggestedAmountInr: 251,
  },
  {
    slug: 'clothing-and-essentials',
    categoryKey: 'essentials',
    categoryLabel: { en: 'Essentials', hi: 'आवश्यकताएँ', mr: 'जीवनावश्यक' },
    title: {
      en: 'Clothing and Essentials',
      hi: 'वस्त्र और आवश्यक सामग्री',
      mr: 'वस्त्रे आणि जीवनावश्यक वस्तू',
    },
    shortDescription: {
      en: 'Helping people access clean clothing and daily necessities.',
      hi: 'लोगों को स्वच्छ वस्त्र और दैनिक आवश्यक वस्तुएँ उपलब्ध कराने में सहायता।',
      mr: 'गरजू व्यक्तींना स्वच्छ कपडे आणि दैनंदिन जीवनावश्यक वस्तू मिळवून देण्यासाठी मदत.',
    },
    overview: {
      en: 'Clean garments, seasonal blankets, footwear, and personal hygiene items help restore everyday comfort and self-respect. We organize and distribute dignified, practical clothing and daily necessities year-round.',
      hi: 'स्वच्छ कपड़े, मौसम के अनुसार कंबल, चप्पल और व्यक्तिगत स्वच्छता सामग्री दैनिक जीवन में आराम और आत्मसम्मान लौटाती है। हम वर्ष भर वस्त्र और आवश्यक सामग्री उपलब्ध कराते हैं।',
      mr: 'स्वच्छ कपडे, ऋतूनुसार चादरी-घोंगड्या, चप्पल आणि वैयक्तिक स्वच्छतेच्या वस्तू दैनंदिन सन्मान परत देतात. आम्ही वर्षभर आवश्यक वस्त्रे व साहित्य उपलब्ध करून देतो.',
    },
    whoItHelps: {
      en: 'Newly arrived homeless women and vulnerable residents lacking seasonal clothing, bedding, or basic hygiene kits.',
      hi: 'नव-आगंतुक बेघर महिलाएँ और असहाय व्यक्ति जिनके पास उपयुक्त वस्त्र, कंबल या स्वच्छता सामग्री नहीं है।',
      mr: 'केंद्रात नव्याने आलेल्या बेघर महिला आणि ज्यांच्याकडे ऋतूनुसार कपडे किंवा स्वच्छता साहित्य नाही अशा व्यक्ती.',
    },
    supportIncludes: [
      {
        en: 'Clean cotton sarees, kurtis, everyday garments, and footwear.',
        hi: 'स्वच्छ सूती साड़ियाँ, कुर्तियाँ, दैनिक वस्त्र और जूते-चप्पल।',
        mr: 'स्वच्छ सुती साड्या, कपडे आणि चप्पल.',
      },
      {
        en: 'Winter shawls, warm blankets, and monsoon essentials.',
        hi: 'सर्दियों के लिए शॉल, गर्म कंबल और वर्षा ऋतु की आवश्यक सामग्री।',
        mr: 'हिवाळ्यासाठी शाल, उबदार चादरी आणि पावसाळ्यातील आवश्यक साहित्य.',
      },
      {
        en: 'Personal hygiene and dignity supplies provided regularly.',
        hi: 'नियमित व्यक्तिगत स्वच्छता एवं आवश्यक देखभाल सामग्री।',
        mr: 'नियमित वैयक्तिक स्वच्छता व आवश्यक दैनंदिन साहित्य.',
      },
    ],
    media: MEDIA_LIBRARY.clothingEssentials,
    suggestedAmountInr: 501,
  },
  {
    slug: 'medical-assistance',
    categoryKey: 'health',
    categoryLabel: { en: 'Healthcare', hi: 'स्वास्थ्य सेवा', mr: 'आरोग्य सेवा' },
    title: {
      en: 'Medical Assistance',
      hi: 'चिकित्सा सहायता',
      mr: 'वैद्यकीय मदत',
    },
    shortDescription: {
      en: 'Supporting access to medical examinations, treatment and healthcare.',
      hi: 'चिकित्सा जाँच, उपचार और स्वास्थ्य सेवाओं तक पहुँच में सहयोग।',
      mr: 'वैद्यकीय तपासणी, उपचार आणि आरोग्य सेवांपर्यंत पोहोचण्यासाठी मदत.',
    },
    overview: {
      en: 'Many people who arrive from the streets suffer from untreated illness, exhaustion, or lack of regular medical care. We help coordinate health checkups, essential medicines, and hospital referrals so vulnerable individuals receive timely care.',
      hi: 'सड़कों से आने वाले कई व्यक्ति अनुपचारित बीमारियों, कमज़ोरी या नियमित देखभाल के अभाव से जूझ रहे होते हैं। हम स्वास्थ्य जाँच, आवश्यक दवाओं और अस्पताल उपचार में समन्वय सहायता करते हैं।',
      mr: 'रस्त्यावरून येणाऱ्या अनेक व्यक्ती आजारपण, अशक्तपणा किंवा वेळेवर उपचाराअभावी त्रस्त असतात. आम्ही आरोग्य तपासणी, आवश्यक औषधे आणि रुग्णालयातील उपचारांसाठी समन्वय व मदत करतो.',
    },
    whoItHelps: {
      en: 'Homeless, elderly, and vulnerable residents requiring primary health examinations, prescribed medicines, or hospital coordination.',
      hi: 'बेघर, बुजुर्ग और असहाय व्यक्ति जिन्हें प्राथमिक स्वास्थ्य जाँच, दवाओं या अस्पताल सहायता की आवश्यकता है।',
      mr: 'प्राथमिक आरोग्य तपासणी, आवश्यक औषधे किंवा रुग्णालयीन मदतीची गरज असलेले बेघर, ज्येष्ठ व निराधार रहिवासी.',
    },
    supportIncludes: [
      {
        en: 'Coordination of primary medical checkups and follow-up care.',
        hi: 'प्राथमिक स्वास्थ्य जाँच और नियमित फॉलो-अप देखभाल में समन्वय।',
        mr: 'प्राथमिक वैद्यकीय तपासणी आणि नियमित पाठपुरावा देखभाल.',
      },
      {
        en: 'Support for prescribed medicines and hospital visits.',
        hi: 'निर्धारित दवाओं और अस्पताल उपचार हेतु सहयोग।',
        mr: 'डॉक्टरांनी दिलेली औषधे आणि रुग्णालय उपचारांसाठी मदत.',
      },
      {
        en: 'Compassionate attention to emotional wellbeing and rest.',
        hi: 'मानसिक सुकून, विश्राम और संवेदनशील देखभाल।',
        mr: 'मानसिक स्थैर्य, विश्रांती आणि संवेदनशील काळजी.',
      },
    ],
    media: MEDIA_LIBRARY.medicalCare,
    suggestedAmountInr: 1001,
  },
  {
    slug: 'women-rehabilitation',
    categoryKey: 'rehabilitation',
    categoryLabel: { en: 'Rehabilitation', hi: 'पुनर्वास', mr: 'पुनर्वसन' },
    title: {
      en: 'Women Rehabilitation',
      hi: 'महिला पुनर्वास',
      mr: 'महिला पुनर्वसन',
    },
    shortDescription: {
      en: 'Providing support and opportunities for vulnerable and homeless women to rebuild their lives.',
      hi: 'असहाय और बेघर महिलाओं को नया जीवन शुरू करने हेतु संबल और अवसर प्रदान करना।',
      mr: 'निराधार आणि बेघर महिलांना स्वतःचे आयुष्य नव्याने उभारण्यासाठी आधार आणि संधी देणे.',
    },
    overview: {
      en: 'Safety is only the beginning. Through patient emotional support, daily routines, counseling referrals, and constructive engagement, we help vulnerable women regain confidence and stability at their own pace.',
      hi: 'सुरक्षा केवल शुरुआत है। धैर्यपूर्ण भावनात्मक संबल, सकारात्मक दिनचर्या और रचनात्मक गतिविधियों के माध्यम से हम असहाय महिलाओं को आत्मविश्वास और स्थिरता प्राप्त करने में मदद करते हैं।',
      mr: 'सुरक्षितता ही केवळ सुरुवात आहे. संयमी भावनिक आधार, सकारात्मक दैनंदिन दिनचर्या आणि उपयुक्त उपक्रमांद्वारे आम्ही निराधार महिलांना आत्मविश्वास व स्थैर्य परत मिळवून देण्यास मदत करतो.',
    },
    whoItHelps: {
      en: 'Abandoned, destitute, and vulnerable women rebuilding emotional strength, daily confidence, and social belonging.',
      hi: 'परित्यक्त, निराश्रित और असहाय महिलाएँ जो भावनात्मक संबल और स्थिर जीवन की ओर बढ़ रही हैं।',
      mr: 'भावनिक बळ, आत्मविश्वास आणि सामाजिक स्थैर्य मिळवू पाहणाऱ्या परित्यक्त व निराधार महिला.',
    },
    supportIncludes: [
      {
        en: 'Respectful emotional support and supportive community routines.',
        hi: 'सम्मानजनक भावनात्मक संबल और सकारात्मक सामूहिक दिनचर्या।',
        mr: 'सन्मानजनक भावनिक आधार आणि सकारात्मक सामूहिक दिनचर्या.',
      },
      {
        en: 'Guidance toward practical skills and constructive daily activities.',
        hi: 'व्यावहारिक कौशल और उपयोगी दैनिक गतिविधियों की ओर मार्गदर्शन।',
        mr: 'व्यावहारिक कौशल्ये आणि रचनात्मक दैनंदिन उपक्रमांसाठी मार्गदर्शन.',
      },
      {
        en: 'Dignified protection of identity, voice, and personal choice.',
        hi: 'व्यक्तिगत पहचान, सम्मान और सहमति की पूर्ण सुरक्षा।',
        mr: 'वैयक्तिक ओळख, सन्मान आणि संमतीचे पूर्ण संरक्षण.',
      },
    ],
    media: MEDIA_LIBRARY.womenRehab,
    suggestedAmountInr: 1001,
  },
  {
    slug: 'family-reunification-support',
    categoryKey: 'rehabilitation',
    categoryLabel: { en: 'Reunification', hi: 'परिवार पुनर्मिलन', mr: 'कौटुंबिक पुनर्मिलन' },
    title: {
      en: 'Family Reunification Support',
      hi: 'परिवार पुनर्मिलन सहायता',
      mr: 'कौटुंबिक पुनर्मिलन मदत',
    },
    shortDescription: {
      en: 'Assisting with family identification and reconnection where appropriate, with due attention to safety and consent.',
      hi: 'सुरक्षा और सहमति को ध्यान में रखते हुए उचित स्थिति में परिवार की पहचान और पुनर्मिलन में सहायता।',
      mr: 'सुरक्षितता व संमतीला प्राधान्य देऊन योग्य परिस्थितीत कुटुंबाचा शोध आणि पुनर्मिलनासाठी मदत.',
    },
    overview: {
      en: 'Some individuals who end up on the streets were separated from loved ones due to distress, health episodes, or displacement. Wherever safe, appropriate, and aligned with the person’s consent, we coordinate carefully to identify and reconnect them with family members.',
      hi: 'कई बार स्वास्थ्य समस्या, संकट या भटकने के कारण व्यक्ति अपने परिवार से बिछड़ जाते हैं। जहाँ सुरक्षित, उचित और व्यक्ति की सहमति हो, वहाँ हम सावधानीपूर्वक परिवार की पहचान और पुनर्मिलन में सहायता करते हैं।',
      mr: 'कधीकधी आजारपण, संकट किंवा मार्ग चुकल्यामुळे व्यक्ती आपल्या कुटुंबापासून दुरावतात. जिथे सुरक्षित, योग्य आणि संबंधित व्यक्तीची संमती असेल, तिथे आम्ही काळजीपूर्वक कुटुंबीयांचा शोध व पुनर्मिलनासाठी मदत करतो.',
    },
    whoItHelps: {
      en: 'Separated or lost individuals whose families can be safely located and verified with appropriate authorities and consent.',
      hi: 'परिवार से बिछड़े हुए व्यक्ति जिनके परिजनों की सुरक्षित पहचान और समन्वय संभव हो।',
      mr: 'कुटुंबापासून दुरावलेल्या व्यक्ती ज्यांच्या कुटुंबीयांचा सुरक्षित शोध आणि संपर्क साधणे शक्य आहे.',
    },
    supportIncludes: [
      {
        en: 'Careful listening and gentle gathering of safe identifying leads.',
        hi: 'संवेदनशील संवाद द्वारा परिवार से संबंधित जानकारी का सुरक्षित संकलन।',
        mr: 'संवेदनशील संवादातून कुटुंबीयांविषयी माहितीचे काळजीपूर्वक संकलन.',
      },
      {
        en: 'Coordination with local social networks and relevant authorities.',
        hi: 'स्थानीय सामाजिक नेटवर्क और संबंधित अधिकारियों के साथ समन्वय।',
        mr: 'स्थानिक सामाजिक यंत्रणा आणि संबंधित अधिकाऱ्यांशी समन्वय.',
      },
      {
        en: 'Strict attention to personal safety, wellbeing, and informed consent before any reconnection.',
        hi: 'पुनर्मिलन से पूर्व सुरक्षा, कल्याण और स्पष्ट सहमति को सर्वोच्च प्राथमिकता।',
        mr: 'पुनर्मिलनापूर्वी सुरक्षितता, कल्याण आणि स्पष्ट संमतीला सर्वोच्च प्राधान्य.',
      },
    ],
    media: MEDIA_LIBRARY.heroShelter,
    suggestedAmountInr: 1001,
  },
  {
    slug: 'independent-living-support',
    categoryKey: 'rehabilitation',
    categoryLabel: { en: 'Self-Reliance', hi: 'आत्मनिर्भरता', mr: 'स्वावलंबन' },
    title: {
      en: 'Independent Living Support',
      hi: 'आत्मनिर्भर जीवन सहायता',
      mr: 'स्वावलंबी जीवन मदत',
    },
    shortDescription: {
      en: 'Encouraging rehabilitation, dignity and self-reliance.',
      hi: 'पुनर्वास, आत्मसम्मान और आत्मनिर्भरता को प्रोत्साहित करना।',
      mr: 'पुनर्वसन, आत्मसन्मान आणि स्वावलंबनास प्रोत्साहन देणे.',
    },
    overview: {
      en: 'Our vision is a society where every person can live safely and independently with dignity. As residents stabilize, we encourage practical life skills, awareness of public welfare entitlements, and gradual transition toward self-reliant living.',
      hi: 'हमारा दृष्टिकोण एक ऐसे समाज का है जहाँ प्रत्येक व्यक्ति सुरक्षा, सम्मान और आत्मनिर्भरता के साथ जी सके। जैसे-जैसे व्यक्ति स्थिर होते हैं, हम व्यावहारिक कौशल और स्वावलंबी जीवन की दिशा में उनका मार्गदर्शन करते हैं।',
      mr: 'प्रत्येक व्यक्तीला सुरक्षितता, सन्मान आणि स्वावलंबनाने जगता यावे हे आमचे ध्येय आहे. रहिवासी स्थिर झाल्यानंतर आम्ही व्यावहारिक कौशल्ये, शासकीय योजनांची माहिती आणि स्वावलंबी जीवनाकडे वाटचाल करण्यासाठी प्रोत्साहन देतो.',
    },
    whoItHelps: {
      en: 'Residents ready to take positive steps toward personal autonomy, livelihood skills, and dignified community reintegration.',
      hi: 'वे व्यक्ति जो आत्मनिर्भरता, आजीविका कौशल और समाज में सम्मानजनक पुनर्स्थापना की ओर बढ़ने के लिए तैयार हैं।',
      mr: 'आत्मनिर्भरता, उपजीविका कौशल्ये आणि सन्मानजनक सामाजिक पुनर्वसनाकडे पाऊल टाकण्यास सज्ज असलेल्या व्यक्ती.',
    },
    supportIncludes: [
      {
        en: 'Encouragement of everyday self-reliance and practical skill-building.',
        hi: 'दैनिक आत्मनिर्भरता और उपयोगी कौशल विकास को प्रोत्साहन।',
        mr: 'दैनंदिन स्वावलंबन आणि उपयुक्त कौशल्य विकासाला प्रोत्साहन.',
      },
      {
        en: 'Guidance for essential identity and public welfare documentation where needed.',
        hi: 'आवश्यक पहचान और सरकारी कल्याणकारी योजनाओं हेतु मार्गदर्शन।',
        mr: 'आवश्यक ओळखपत्रे व लोककल्याणकारी योजनांसाठी मार्गदर्शन.',
      },
      {
        en: 'Supportive community mentoring for respectful long-term stability.',
        hi: 'दीर्घकालिक स्थिरता के लिए संवेदनशील सामुदायिक मार्गदर्शन।',
        mr: 'दीर्घकालीन स्थैर्यासाठी संवेदनशील सामुदायिक मार्गदर्शन.',
      },
    ],
    media: MEDIA_LIBRARY.communityBanner,
    suggestedAmountInr: 2501,
  },
];

export interface ImpactMetricDefinition {
  key: 'peopleSupported' | 'womenSheltered' | 'mealsDistributed' | 'medicalAssistance' | 'rehabilitationSupported';
  label: LocalizedText;
  description: LocalizedText;
}

export const IMPACT_METRIC_DEFINITIONS: ImpactMetricDefinition[] = [
  {
    key: 'peopleSupported',
    label: {
      en: 'People Supported',
      hi: 'सहायता प्राप्त व्यक्ति',
      mr: 'मदत मिळालेल्या व्यक्ती',
    },
    description: {
      en: 'Homeless, abandoned and vulnerable individuals assisted through shelter and care.',
      hi: 'आश्रय और देखभाल के माध्यम से सहायता प्राप्त बेघर व असहाय व्यक्ति।',
      mr: 'निवारा व सेवेद्वारे आधार मिळालेल्या बेघर व निराधार व्यक्ती.',
    },
  },
  {
    key: 'womenSheltered',
    label: {
      en: 'Women Provided with Shelter',
      hi: 'आश्रय प्राप्त महिलाएँ',
      mr: 'निवारा मिळालेल्या महिला',
    },
    description: {
      en: 'Vulnerable and destitute women given a safe, respectful place to stay.',
      hi: 'असहाय और निराश्रित महिलाएँ जिन्हें सुरक्षित व सम्मानजनक आश्रय मिला।',
      mr: 'सुरक्षित व सन्मानजनक निवारा मिळालेल्या निराधार महिला.',
    },
  },
  {
    key: 'mealsDistributed',
    label: {
      en: 'Meals Distributed',
      hi: 'वितरित भोजन',
      mr: 'वितरित केलेले जेवण',
    },
    description: {
      en: 'Free freshly prepared meals served with care and nutrition.',
      hi: 'प्रेम और स्वच्छता के साथ परोसा गया निःशुल्क पौष्टिक भोजन।',
      mr: 'काळजी व स्वच्छतेने दिलेले मोफत पौष्टिक जेवण.',
    },
  },
  {
    key: 'medicalAssistance',
    label: {
      en: 'Medical Assistance Provided',
      hi: 'प्रदान की गई चिकित्सा सहायता',
      mr: 'दिलेली वैद्यकीय मदत',
    },
    description: {
      en: 'Health checkups, treatment coordination, and essential healthcare support.',
      hi: 'स्वास्थ्य जाँच, उपचार समन्वय और आवश्यक चिकित्सा सहयोग।',
      mr: 'आरोग्य तपासणी, उपचार समन्वय आणि आवश्यक वैद्यकीय मदत.',
    },
  },
  {
    key: 'rehabilitationSupported',
    label: {
      en: 'People Supported Through Rehabilitation',
      hi: 'पुनर्वास सहायता प्राप्त व्यक्ति',
      mr: 'पुनर्वसनासाठी मदत मिळालेल्या व्यक्ती',
    },
    description: {
      en: 'Individuals guided toward emotional stability, family reconnection, or independent living.',
      hi: 'भावनात्मक स्थिरता, परिवार पुनर्मिलन या आत्मनिर्भर जीवन हेतु मार्गदर्शन प्राप्त व्यक्ति।',
      mr: 'भावनिक स्थैर्य, कौटुंबिक पुनर्मिलन किंवा स्वावलंबी जीवनासाठी मार्गदर्शन मिळालेल्या व्यक्ती.',
    },
  },
];

export interface BlogPost {
  slug: string;
  categoryKey: 'shelter' | 'health' | 'community';
  categoryLabel: LocalizedText;
  date: LocalizedText;
  readTime: LocalizedText;
  author: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  content: LocalizedText[];
  media: MediaAsset;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'why-safe-shelter-matters-for-homeless-women-in-nashik',
    categoryKey: 'shelter',
    categoryLabel: { en: 'Shelter & Safety', hi: 'आश्रय और सुरक्षा', mr: 'निवारा व सुरक्षितता' },
    date: { en: 'AWARENESS GUIDE', hi: 'जागरूकता लेख', mr: 'जनजागृती लेख' },
    readTime: { en: '4 min read', hi: '4 मिनट पठन', mr: '४ मिनिटे वाचन' },
    author: {
      en: 'Janiv Beghar Nivara Kendra Team',
      hi: 'जाणीव बेघर निवारा केंद्र टीम',
      mr: 'जाणीव बेघर निवारा केंद्र टीम',
    },
    title: {
      en: 'Why safe shelter is the foundation of dignity for homeless and abandoned women',
      hi: 'बेघर और परित्यक्त महिलाओं के सम्मान के लिए सुरक्षित आश्रय क्यों सबसे ज़रूरी है',
      mr: 'बेघर आणि निराधार महिलांच्या सन्मानासाठी सुरक्षित निवारा का अत्यावश्यक आहे',
    },
    excerpt: {
      en: 'Understanding how protected residential spaces help vulnerable women move from immediate crisis to stability, care, and recovery.',
      hi: 'जानिए कैसे सुरक्षित आश्रय स्थल असहाय महिलाओं को संकट से निकलकर स्थिरता और स्वास्थ्य लाभ की ओर बढ़ने में सहयोग करते हैं।',
      mr: 'सुरक्षित निवारा केंद्रे निराधार महिलांना संकटातून बाहेर काढून स्थैर्य आणि सन्मानाकडे नेण्यास कशी मदत करतात ते समजून घ्या.',
    },
    content: [
      {
        en: 'For a woman without a safe place to stay, every night brings uncertainty, exposure to harsh weather, and serious risks to physical and emotional wellbeing. Homelessness is rarely a single event; it often follows family abandonment, poverty, age-related vulnerability, or untreated health difficulties.',
        hi: 'जब किसी महिला के पास रहने के लिए सुरक्षित स्थान नहीं होता, तो हर रात असुरक्षा, मौसम की कठिनाइयों और शारीरिक व मानसिक तनाव से भरी होती है। बेघर होना केवल आवास की कमी नहीं है—अक्सर यह परित्याग, गरीबी, वृद्धावस्था या अनुपचारित स्वास्थ्य समस्याओं का परिणाम होता है।',
        mr: 'एखाद्या महिलेकडे राहण्यासाठी सुरक्षित जागा नसते, तेव्हा प्रत्येक रात्र असुरक्षितता, हवामानाचा त्रास आणि शारीरिक-मानसिक ताण घेऊन येते. बेघरपणा ही केवळ छताची कमतरता नसते; अनेकदा तो परित्याग, गरिबी, वृद्धापकाळ किंवा उपचारांअभावी उद्भवलेल्या अडचणींचा परिणाम असतो.',
      },
      {
        en: 'A dedicated shelter such as Janiv Beghar Nivara Kendra responds first with simple, human dignity: a clean bed, safe surroundings, warm meals, clean clothes, and patient listening. Without judgment or sensationalism, basic safety allows a person to rest and begin recovering.',
        hi: 'जाणीव बेघर निवारा केंद्र जैसा समर्पित आश्रय सबसे पहले सरल मानवीय गरिमा के साथ सहयोग देता है—स्वच्छ बिस्तर, सुरक्षित वातावरण, गरम भोजन, स्वच्छ वस्त्र और संवेदनशील संवाद। बिना किसी भेदभाव के मिली सुरक्षा व्यक्ति को शांत होकर संभलने का अवसर देती है।',
        mr: 'जाणीव बेघर निवारा केंद्रासारखे समर्पित केंद्र सर्वप्रथम साध्या पण महत्त्वाच्या माणुसकीने आधार देते—स्वच्छ अंथरूण, सुरक्षित परिसर, गरम जेवण, स्वच्छ कपडे आणि शांतपणे ऐकून घेणारी माणसे. सुरक्षित वातावरणामुळे व्यक्तीला स्वतःला सावरण्याची संधी मिळते.',
      },
      {
        en: 'Once immediate safety is established, medical assistance, emotional reassurance, and—where safe and consented—family identification or independent living guidance become possible. Community support keeps these vital doors open every day.',
        hi: 'जब तात्कालिक सुरक्षा सुनिश्चित हो जाती है, तब चिकित्सा सहायता, भावनात्मक संबल और सुरक्षित व सहमतिपूर्ण स्थिति में परिवार से संपर्क या आत्मनिर्भरता का मार्गदर्शन संभव हो पाता है। नागरिकों का सहयोग इस सेवा को जीवंत रखता है।',
        mr: 'तातडीची सुरक्षितता मिळाल्यानंतर वैद्यकीय उपचार, भावनिक आधार आणि सुरक्षित व संमतीपूर्ण परिस्थितीत कुटुंबीयांचा शोध किंवा स्वावलंबनाचे मार्गदर्शन शक्य होते. नागरिकांच्या सहकार्यामुळे ही सेवा अखंड सुरू राहते.',
      },
    ],
    media: MEDIA_LIBRARY.safeShelter,
  },
  {
    slug: 'how-nutritious-meals-and-healthcare-support-recovery',
    categoryKey: 'health',
    categoryLabel: { en: 'Health & Nutrition', hi: 'स्वास्थ्य व पोषण', mr: 'आरोग्य व पोषण' },
    date: { en: 'CARE INSIGHT', hi: 'सेवा दृष्टिकोण', mr: 'सेवा दृष्टीकोन' },
    readTime: { en: '3 min read', hi: '3 मिनट पठन', mr: '३ मिनिटे वाचन' },
    author: {
      en: 'Janiv Beghar Nivara Kendra Team',
      hi: 'जाणीव बेघर निवारा केंद्र टीम',
      mr: 'जाणीव बेघर निवारा केंद्र टीम',
    },
    title: {
      en: 'How regular meals, clean clothing and medical care rebuild everyday strength',
      hi: 'नियमित भोजन, स्वच्छ वस्त्र और चिकित्सा देखभाल कैसे दैनिक शक्ति लौटाते हैं',
      mr: 'नियमित जेवण, स्वच्छ कपडे आणि वैद्यकीय काळजी दैनंदिन शक्ती कशी परत देतात',
    },
    excerpt: {
      en: 'Holistic rehabilitation starts with consistent nourishment, personal hygiene, and timely access to doctors and medicines.',
      hi: 'संपूर्ण पुनर्वास की शुरुआत नियमित पौष्टिक भोजन, व्यक्तिगत स्वच्छता और समय पर चिकित्सा सहायता से होती है।',
      mr: 'संपूर्ण पुनर्वसनाची सुरुवात नियमित सकस आहार, वैयक्तिक स्वच्छता आणि वेळेवर वैद्यकीय उपचारांपासून होते.',
    },
    content: [
      {
        en: 'Individuals living without shelter often experience prolonged hunger, dehydration, and neglected infections. Before any long-term rehabilitation plan can succeed, the body and mind need steady nourishment and medical attention.',
        hi: 'आश्रय के बिना जीवन बिताने वाले कई लोग लंबे समय तक भूख, पानी की कमी और अनुपचारित रोगों से प्रभावित रहते हैं। किसी भी दीर्घकालिक पुनर्वास से पहले शरीर और मन को नियमित पोषण व चिकित्सा देखभाल की आवश्यकता होती है।',
        mr: 'निवाऱ्याशिवाय राहणाऱ्या अनेक व्यक्ती दीर्घकाळ उपाशीपोटी राहिल्याने अशक्तपणा व दुर्लक्षित आजारांना सामोऱ्या जातात. कोणत्याही दीर्घकालीन पुनर्वसनापूर्वी शरीर आणि मनाला नियमित पोषण व वैद्यकीय सेवेची गरज असते.',
      },
      {
        en: 'Serving freshly prepared daily meals alongside clean garments and coordinated health checkups helps restore physical resilience and self-respect. Medical volunteers and local donors play an important role in sustaining these essential services.',
        hi: 'प्रतिदिन ताज़ा भोजन, स्वच्छ वस्त्र और समय पर स्वास्थ्य जाँच से शारीरिक शक्ति के साथ आत्मसम्मान भी लौटता है। चिकित्सक, स्वयंसेवक और दानदाता इन आवश्यक सेवाओं को बनाए रखने में महत्वपूर्ण भूमिका निभाते हैं।',
        mr: 'दररोज ताजे जेवण, स्वच्छ कपडे आणि वेळेवर आरोग्य तपासणी यामुळे शारीरिक शक्तीबरोबरच आत्मसन्मानही परत येतो. डॉक्टर, स्वयंसेवक आणि देणगीदार ही आवश्यक सेवा सुरू ठेवण्यात मोलाचा वाटा उचलतात.',
      },
    ],
    media: MEDIA_LIBRARY.foodNutrition,
  },
  {
    slug: 'how-citizens-in-nashik-can-support-vulnerable-women',
    categoryKey: 'community',
    categoryLabel: { en: 'Community', hi: 'समुदाय', mr: 'समुदाय' },
    date: { en: 'COMMUNITY GUIDE', hi: 'सामुदायिक मार्गदर्शिका', mr: 'समुदाय मार्गदर्शक' },
    readTime: { en: '4 min read', hi: '4 मिनट पठन', mr: '४ मिनिटे वाचन' },
    author: {
      en: 'Janiv Beghar Nivara Kendra Team',
      hi: 'जाणीव बेघर निवारा केंद्र टीम',
      mr: 'जाणीव बेघर निवारा केंद्र टीम',
    },
    title: {
      en: 'Practical ways citizens and volunteers can help a homeless shelter',
      hi: 'नागरिक और स्वयंसेवक बेघर निवारा केंद्र की मदद कैसे कर सकते हैं',
      mr: 'नागरिक आणि स्वयंसेवक बेघर निवारा केंद्राला कशी मदत करू शकतात',
    },
    excerpt: {
      en: 'From organizing food grain and clean clothing drives to assisting with medical coordination and awareness, every local effort matters.',
      hi: 'अनाज व स्वच्छ वस्त्र संग्रह से लेकर चिकित्सा समन्वय और जागरूकता अभियानों तक, हर स्थानीय प्रयास मायने रखता है।',
      mr: 'अन्नधान्य व स्वच्छ वस्त्र संकलनापासून वैद्यकीय समन्वय आणि जनजागृतीपर्यंत प्रत्येक स्थानिक प्रयत्न मोलाचा ठरतो.',
    },
    content: [
      {
        en: 'Caring for homeless and abandoned neighbors is a shared responsibility of the whole community. Citizens and well-wishers can support Janiv Beghar Nivara Kendra in several practical, respectful ways.',
        hi: 'बेघर और असहाय पड़ोसियों की देखभाल पूरे समाज की साझा जिम्मेदारी है। नागरिक कई व्यावहारिक और सम्मानजनक तरीकों से जाणीव बेघर निवारा केंद्र का सहयोग कर सकते हैं।',
        mr: 'बेघर व निराधार बांधवांची काळजी घेणे ही संपूर्ण समाजाची सामूहिक जबाबदारी आहे. नागरिक विविध व्यावहारिक व सन्मानजनक मार्गांनी जाणीव बेघर निवारा केंद्राला मदत करू शकतात.',
      },
      {
        en: 'You can volunteer for food distribution, clothing collection, medical assistance coordination, fundraising, awareness campaigns, or administrative assistance—or contribute financially via our verified UPI donation workflow.',
        hi: 'आप भोजन वितरण, वस्त्र संग्रह, चिकित्सा सहायता समन्वय, धन-संग्रह, जागरूकता अभियान या प्रशासनिक सहयोग के लिए स्वयंसेवक बन सकते हैं—या हमारे सत्यापित यूपीआई माध्यम से आर्थिक सहयोग कर सकते हैं।',
        mr: 'तुम्ही अन्न वितरण, वस्त्र संकलन, वैद्यकीय मदत समन्वय, निधी संकलन, जनजागृती मोहीम किंवा प्रशासकीय कामासाठी स्वयंसेवक होऊ शकता—किंवा आमच्या पडताळणीकृत यूपीआय प्रक्रियेद्वारे आर्थिक मदत करू शकता.',
      },
      {
        en: 'When visiting or donating in person at our centre, we kindly request calling +91 9420904335 / +91 8421112489 in advance so shelter routines and resident privacy are respected at all times.',
        hi: 'केंद्र में भेंट या सामग्री दान के लिए आने से पहले कृपया +91 9420904335 / +91 8421112489 पर संपर्क करें ताकि आश्रय की दिनचर्या और निवासियों की गोपनीयता बनी रहे।',
        mr: 'केंद्रास भेट देताना किंवा साहित्य देण्यासाठी येण्यापूर्वी कृपया +91 9420904335 / +91 8421112489 वर संपर्क साधावा, जेणेकरून केंद्राची दिनचर्या आणि रहिवाशांची गोपनीयता जपली जाईल.',
      },
    ],
    media: MEDIA_LIBRARY.clothingEssentials,
  },
];

export const VOLUNTEER_AREAS: { key: string; label: LocalizedText; description: LocalizedText }[] = [
  {
    key: 'Food distribution',
    label: { en: 'Food distribution', hi: 'भोजन वितरण', mr: 'अन्न वितरण' },
    description: {
      en: 'Assist with meal preparation coordination, dry ration drives, and hygienic food service.',
      hi: 'भोजन व्यवस्था समन्वय, राशन संग्रह और स्वच्छ भोजन सेवा में सहायता।',
      mr: 'भोजन व्यवस्था समन्वय, धान्य संकलन आणि स्वच्छ अन्न सेवेत सहभाग.',
    },
  },
  {
    key: 'Clothing collection',
    label: { en: 'Clothing collection', hi: 'वस्त्र संग्रह', mr: 'वस्त्र संकलन' },
    description: {
      en: 'Collect, sort, and deliver clean sarees, garments, shawls, blankets, and daily essentials.',
      hi: 'स्वच्छ साड़ियाँ, वस्त्र, शॉल, कंबल और दैनिक आवश्यक वस्तुएँ एकत्र व व्यवस्थित करना।',
      mr: 'स्वच्छ साड्या, कपडे, शाल, चादरी आणि जीवनावश्यक साहित्य संकलन व वर्गीकरण.',
    },
  },
  {
    key: 'Volunteer support',
    label: { en: 'Volunteer support', hi: 'स्वयंसेवा सहयोग', mr: 'स्वयंसेवक सहाय्य' },
    description: {
      en: 'Lend respectful, consistent support for shelter activities and community outreach.',
      hi: 'आश्रय गतिविधियों और सामुदायिक सहयोग के लिए नियमित समय देना।',
      mr: 'निवारा उपक्रम आणि सामाजिक कार्यासाठी नियमित सहकार्य.',
    },
  },
  {
    key: 'Medical assistance coordination',
    label: {
      en: 'Medical assistance coordination',
      hi: 'चिकित्सा सहायता समन्वय',
      mr: 'वैद्यकीय मदत समन्वय',
    },
    description: {
      en: 'Doctors, nurses, pharmacists, and volunteers helping arrange health checkups and medicines.',
      hi: 'चिकित्सक, नर्स व स्वयंसेवक जो स्वास्थ्य जाँच और दवाओं के समन्वय में मदद करें।',
      mr: 'आरोग्य तपासणी व औषध व्यवस्थेसाठी मदत करणारे डॉक्टर, परिचारिका व स्वयंसेवक.',
    },
  },
  {
    key: 'Fundraising',
    label: { en: 'Fundraising', hi: 'धन-संग्रह सहायता', mr: 'निधी संकलन' },
    description: {
      en: 'Help spread the word responsibly among friends, civic groups, and community well-wishers.',
      hi: 'परिचितों, सामाजिक समूहों और शुभचिंतकों के बीच जिम्मेदार सहयोग अभियान चलाना।',
      mr: 'मित्रपरिवार, सामाजिक संस्था आणि दानशूर नागरिकांपर्यंत कार्याची माहिती पोहोचवणे.',
    },
  },
  {
    key: 'Awareness campaigns',
    label: { en: 'Awareness campaigns', hi: 'जागरूकता अभियान', mr: 'जनजागृती मोहीम' },
    description: {
      en: 'Promote compassion, dignity for homeless women, and local referral awareness in the community.',
      hi: 'बेघर महिलाओं के सम्मान और स्थानीय सहायता संदर्भ के प्रति सामाजिक जागरूकता फैलाना।',
      mr: 'बेघर महिलांचा सन्मान आणि स्थानिक मदतीच्या जाणीवेसाठी जनजागृती करणे.',
    },
  },
  {
    key: 'Administrative assistance',
    label: { en: 'Administrative assistance', hi: 'प्रशासनिक सहयोग', mr: 'प्रशासकीय मदत' },
    description: {
      en: 'Support record-keeping, donor communication, translation, and shelter documentation.',
      hi: 'अभिलेख संधारण, दानदाता संवाद, अनुवाद और कार्यालयीन कार्यों में सहायता।',
      mr: 'नोंदी ठेवणे, देणगीदार संवाद, भाषांतर आणि कार्यालयीन कामात सहकार्य.',
    },
  },
];

export const INSTAGRAM_PREVIEW_ITEMS = [
  { id: 'ig-1', media: MEDIA_LIBRARY.heroShelter },
  { id: 'ig-2', media: MEDIA_LIBRARY.safeShelter },
  { id: 'ig-3', media: MEDIA_LIBRARY.foodNutrition },
  { id: 'ig-4', media: MEDIA_LIBRARY.clothingEssentials },
  { id: 'ig-5', media: MEDIA_LIBRARY.medicalCare },
  { id: 'ig-6', media: MEDIA_LIBRARY.womenRehab },
];

export interface FaqItem {
  id: string;
  categoryKey: 'donations' | 'shelter' | 'volunteering';
  categoryLabel: LocalizedText;
  question: LocalizedText;
  answer: LocalizedText;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    categoryKey: 'shelter',
    categoryLabel: { en: 'Shelter & Services', hi: 'आश्रय व सेवाएँ', mr: 'निवारा व सेवा' },
    question: {
      en: 'Who does Janiv Beghar Nivara Kendra support?',
      hi: 'जाणीव बेघर निवारा केंद्र किन लोगों की सहायता करता है?',
      mr: 'जाणीव बेघर निवारा केंद्र कोणासाठी कार्य करते?',
    },
    answer: {
      en: 'Operated by Janabandhilki Bahuuddeshiya Sevabhavi Sanstha, Janiv Beghar Nivara Kendra supports homeless, destitute, abandoned, and vulnerable individuals—with particular attention to women who have no safe place to stay—through safe shelter, free meals, clothing, medical assistance, and rehabilitation support.',
      hi: 'जनबांधिलकी बहुउद्देशीय सेवाभावी संस्था द्वारा संचालित जाणीव बेघर निवारा केंद्र बेघर, निराश्रित, परित्यक्त और असहाय व्यक्तियों—विशेषकर उन महिलाओं जिनके पास रहने का सुरक्षित स्थान नहीं है—को सुरक्षित आश्रय, निःशुल्क भोजन, वस्त्र, चिकित्सा सहायता और पुनर्वास सहयोग प्रदान करता है।',
      mr: 'जनबांधिलकी बहुउद्देशीय सेवाभावी संस्था संचलित जाणीव बेघर निवारा केंद्र बेघर, निराधार, परित्यक्त आणि असुरक्षित व्यक्तींना—विशेषतः ज्या महिलांना राहण्यासाठी सुरक्षित जागा नाही—सुरक्षित निवारा, मोफत भोजन, कपडे, वैद्यकीय मदत आणि पुनर्वसनाचा आधार देते.',
    },
  },
  {
    id: 'faq-2',
    categoryKey: 'donations',
    categoryLabel: { en: 'Donations & Verification', hi: 'दान एवं सत्यापन', mr: 'देणगी व पडताळणी' },
    question: {
      en: 'How does the UPI donation and payment verification process work?',
      hi: 'यूपीआई दान और भुगतान सत्यापन की प्रक्रिया कैसे काम करती है?',
      mr: 'यूपीआय देणगी आणि पेमेंट पडताळणीची प्रक्रिया कशी काम करते?',
    },
    answer: {
      en: 'You enter your donor details, pay via our official UPI QR code or UPI ID (janbandhilakisanstha@sbi) using any UPI app (Google Pay, PhonePe, Paytm, BHIM), and submit your Transaction ID / UTR Number along with an optional payment screenshot. Your submission is recorded as "Pending Verification". Once our administrator reconciles the transaction with official records and marks it "Verified", your official donation receipt becomes available.',
      hi: 'आप पहले अपना विवरण भरते हैं, संस्था के आधिकारिक यूपीआई क्यूआर कोड या यूपीआई आईडी (janbandhilakisanstha@sbi) पर किसी भी यूपीआई ऐप (Google Pay, PhonePe, Paytm, BHIM) से भुगतान करते हैं और ट्रांज़ैक्शन आईडी / यूटीआर नंबर (तथा वैकल्पिक स्क्रीनशॉट) जमा करते हैं। यह "सत्यापन लंबित" स्थिति में दर्ज होता है। संस्था के रिकॉर्ड से मिलान व सत्यापन के बाद ही आधिकारिक रसीद जारी की जाती है।',
      mr: 'प्रथम तुम्ही देणगीदार तपशील भरता, संस्थेच्या अधिकृत यूपीआय क्यूआर कोड किंवा यूपीआय आयडीवर (janbandhilakisanstha@sbi) कोणत्याही यूपीआय अॅपद्वारे (Google Pay, PhonePe, Paytm, BHIM) पेमेंट करता आणि ट्रान्झॅक्शन आयडी / यूटीआर क्रमांक (व ऐच्छिक स्क्रीनशॉट) सबमिट करता. ही नोंद "पडताळणी प्रलंबित" म्हणून जतन होते. संस्थेच्या नोंदींशी पडताळणी पूर्ण झाल्यानंतरच अधिकृत पावती दिली जाते.',
    },
  },
  {
    id: 'faq-3',
    categoryKey: 'donations',
    categoryLabel: { en: 'Donations & Verification', hi: 'दान एवं सत्यापन', mr: 'देणगी व पडताळणी' },
    question: {
      en: 'Is uploading a payment screenshot mandatory?',
      hi: 'क्या भुगतान का स्क्रीनशॉट अपलोड करना ज़रूरी है?',
      mr: 'पेमेंटचा स्क्रीनशॉट अपलोड करणे बंधनकारक आहे का?',
    },
    answer: {
      en: 'No—uploading a screenshot is completely optional. Entering your Transaction ID / UTR Number helps our team match your transfer with official bank/UPI records before issuing your receipt.',
      hi: 'नहीं—भुगतान का स्क्रीनशॉट अपलोड करना पूरी तरह वैकल्पिक है। आपका ट्रांज़ैक्शन आईडी / यूटीआर नंबर ही हमारे लिए बैंक/यूपीआई रिकॉर्ड से मिलान कर आधिकारिक रसीद जारी करने के लिए पर्याप्त है।',
      mr: 'नाही—पेमेंटचा स्क्रीनशॉट अपलोड करणे पूर्णपणे ऐच्छिक आहे. तुमचा ट्रान्झॅक्शन आयडी / यूटीआर क्रमांक देऊनच आमची टीम बँक/यूपीआय नोंदींशी पडताळणी करून अधिकृत पावती देऊ शकते.',
    },
  },
  {
    id: 'faq-4',
    categoryKey: 'donations',
    categoryLabel: { en: 'Donations & Verification', hi: 'दान एवं सत्यापन', mr: 'देणगी व पडताळणी' },
    question: {
      en: 'How do I receive my donation receipt, and whom can I ask about tax exemption (80G)?',
      hi: 'दान की आधिकारिक रसीद कैसे मिलती है और कर छूट (80G) की जानकारी कहाँ से लें?',
      mr: 'देणगीची अधिकृत पावती कशी मिळते आणि कर सवलतीबाबत (80G) माहिती कोठे विचारावी?',
    },
    answer: {
      en: 'Once our team verifies your UPI transfer, you can view and print your official donation receipt directly on the Donate page using your reference number. For specific trust registration or tax-exemption (80G) queries, please call +91 9420904335 / +91 8421112489 so we can guide you directly.',
      hi: 'भुगतान सत्यापित होने के बाद आप "अभी दान करें" पृष्ठ पर अपनी संदर्भ संख्या डालकर तुरंत आधिकारिक रसीद देख व प्रिंट कर सकते हैं। पंजीकरण या कर छूट (80G) से जुड़े प्रश्नों के लिए कृपया +91 9420904335 / +91 8421112489 पर सीधे संपर्क करें।',
      mr: 'पेमेंट पडताळणी पूर्ण झाल्यावर तुम्ही "आता देणगी द्या" पृष्ठावर संदर्भ क्रमांक टाकून अधिकृत पावती पाहू व प्रिंट करू शकता. संस्था नोंदणी किंवा कर सवलतीसंबंधी (80G) माहितीसाठी कृपया +91 9420904335 / +91 8421112489 वर थेट संपर्क साधा.',
    },
  },
  {
    id: 'faq-5',
    categoryKey: 'volunteering',
    categoryLabel: { en: 'Volunteering & Visits', hi: 'स्वयंसेवा एवं भेंट', mr: 'स्वयंसेवा व भेट' },
    question: {
      en: 'How can I volunteer or donate food and clothes?',
      hi: 'मैं स्वयंसेवा कैसे कर सकता हूँ या भोजन व वस्त्र कैसे दान कर सकता हूँ?',
      mr: 'स्वयंसेवा किंवा अन्न व कपड्यांची मदत कशी करता येईल?',
    },
    answer: {
      en: 'You can submit the Become a Volunteer form on our Get Involved page or call +91 9420904335 / +91 8421112489 to coordinate food grains, freshly cooked meals, clean clothing, or volunteer schedules with our team.',
      hi: 'आप हमारे "जुड़ें" पृष्ठ पर स्वयंसेवक फ़ॉर्म भर सकते हैं या अनाज, भोजन, स्वच्छ वस्त्र या स्वयंसेवा समय समन्वय हेतु +91 9420904335 / +91 8421112489 पर कॉल कर सकते हैं।',
      mr: 'तुम्ही आमच्या "सहभागी व्हा" पृष्ठावरील स्वयंसेवक अर्ज भरू शकता किंवा धान्य, जेवण, स्वच्छ कपडे अथवा स्वयंसेवेसाठी +91 9420904335 / +91 8421112489 वर फोन करून समन्वय साधू शकता.',
    },
  },
  {
    id: 'faq-6',
    categoryKey: 'shelter',
    categoryLabel: { en: 'Shelter & Services', hi: 'आश्रय व सेवाएँ', mr: 'निवारा व सेवा' },
    question: {
      en: 'How do you protect the privacy and dignity of shelter residents?',
      hi: 'आश्रय केंद्र में रहने वाले व्यक्तियों की गोपनीयता और गरिमा की रक्षा कैसे की जाती है?',
      mr: 'निवारा केंद्रातील रहिवाशांची गोपनीयता आणि प्रतिष्ठा कशी जपली जाते?',
    },
    answer: {
      en: 'Protecting privacy and dignity is our first priority. We never publish personal files or photos without permission—resident stories are shared only when the individual feels ready and consents.',
      hi: 'निवासियों की गोपनीयता और सम्मान हमारी पहली प्राथमिकता है। हम बिना स्पष्ट सहमति किसी का भी व्यक्तिगत विवरण या फ़ोटो प्रकाशित नहीं करते हैं।',
      mr: 'रहिवाशांची गोपनीयता आणि सन्मान ही आमची पहिली प्राथमिकता आहे. स्पष्ट संमतीशिवाय आम्ही कोणाचीही वैयक्तिक माहिती किंवा छायाचित्रे प्रसिद्ध करत नाही.',
    },
  },
];

export const LEGAL_DOCS: Record<
  'privacy-policy' | 'terms-of-use' | 'cookie-policy',
  {
    title: LocalizedText;
    subtitle: LocalizedText;
    sections: { heading: LocalizedText; body: LocalizedText }[];
  }
> = {
  'privacy-policy': {
    title: { en: 'Privacy Policy', hi: 'गोपनीयता नीति', mr: 'गोपनीयता धोरण' },
    subtitle: {
      en: 'How Janiv Beghar Nivara Kendra (Janabandhilki Bahuuddeshiya Sevabhavi Sanstha) safeguards donor, volunteer, and resident privacy.',
      hi: 'जाणीव बेघर निवारा केंद्र (जनबांधिलकी बहुउद्देशीय सेवाभावी संस्था) द्वारा दानदाताओं, स्वयंसेवकों और निवासियों की गोपनीयता की सुरक्षा।',
      mr: 'जाणीव बेघर निवारा केंद्र (जनबांधिलकी बहुउद्देशीय सेवाभावी संस्था) कडून देणगीदार, स्वयंसेवक व रहिवाशांच्या गोपनीयतेचे संरक्षण.',
    },
    sections: [
      {
        heading: {
          en: '1. Information We Collect',
          hi: '1. हम कौन सी जानकारी एकत्र करते हैं',
          mr: '१. आम्ही कोणती माहिती संकलित करतो',
        },
        body: {
          en: 'We collect only the information you voluntarily submit through our donation verification, volunteer registration, contact enquiry, or newsletter forms—such as your name, mobile number, email address, city/address, transaction reference (UTR), and optional payment screenshot. We never collect UPI PINs, card PINs, or banking passwords.',
          hi: 'हम केवल वही जानकारी एकत्र करते हैं जो आप स्वेच्छा से दान सत्यापन, स्वयंसेवक पंजीकरण, संपर्क या न्यूज़लेटर फ़ॉर्म में भरते हैं—जैसे नाम, मोबाइल नंबर, ईमेल, पता, ट्रांज़ैक्शन संदर्भ (UTR) और वैकल्पिक स्क्रीनशॉट। हम कभी भी यूपीआई पिन, कार्ड पिन या बैंकिंग पासवर्ड नहीं मांगते।',
          mr: 'देणगी पडताळणी, स्वयंसेवक नोंदणी, संपर्क किंवा अद्यतन फॉर्मद्वारे तुम्ही स्वेच्छेने दिलेली माहितीच (नाव, मोबाईल नंबर, ईमेल, पत्ता, ट्रान्झॅक्शन संदर्भ व ऐच्छिक स्क्रीनशॉट) आम्ही संकलित करतो. आम्ही कधीही यूपीआय पिन, कार्ड पिन किंवा बँकिंग पासवर्ड विचारत नाही.',
        },
      },
      {
        heading: {
          en: '2. Resident & Beneficiary Dignity',
          hi: '2. निवासियों और लाभार्थियों की गोपनीयता',
          mr: '२. रहिवाशांची गोपनीयता व प्रतिष्ठा',
        },
        body: {
          en: 'Protecting vulnerable individuals—especially homeless and abandoned women—is central to our mission. Personal records of shelter residents are strictly confidential, and no story or photograph is published without informed permission and verification.',
          hi: 'असहाय व्यक्तियों—विशेषकर बेघर और परित्यक्त महिलाओं—की गोपनीयता की रक्षा हमारा प्रमुख दायित्व है। निवासियों के विवरण पूर्णतः गोपनीय रहते हैं और बिना अनुमति कोई भी कहानी या फ़ोटो प्रकाशित नहीं की जाती।',
          mr: 'निराधार व बेघर महिलांची गोपनीयता जपणे हे आमचे प्रमुख कर्तव्य आहे. रहिवाशांची वैयक्तिक माहिती पूर्णतः गोपनीय ठेवली जाते आणि स्पष्ट संमतीशिवाय कोणतीही कथा किंवा छायाचित्र प्रसिद्ध केले जात नाही.',
        },
      },
      {
        heading: {
          en: '3. Use & Protection of Submitted Records',
          hi: '3. जानकारी का उपयोग और सुरक्षा',
          mr: '३. माहितीचा वापर व सुरक्षा',
        },
        body: {
          en: 'Donor and volunteer details are used solely to verify UPI contributions, issue official receipts after verification, coordinate volunteer support, and respond to enquiries. Optional payment screenshots are stored securely and accessible only to authorized administrators for reconciliation.',
          hi: 'दानदाता और स्वयंसेवक विवरण का उपयोग केवल यूपीआई योगदान के सत्यापन, सत्यापन के बाद आधिकारिक रसीद जारी करने, स्वयंसेवा समन्वय और पूछताछ के उत्तर हेतु किया जाता है। वैकल्पिक स्क्रीनशॉट सुरक्षित रूप से संग्रहीत होते हैं और केवल अधिकृत प्रशासकों को ही दिखाई देते हैं।',
          mr: 'देणगीदार व स्वयंसेवकांची माहिती केवळ यूपीआय देणगीची पडताळणी, पडताळणीनंतर अधिकृत पावती देणे, स्वयंसेवा समन्वय आणि चौकशीस उत्तर देण्यासाठी वापरली जाते. ऐच्छिक स्क्रीनशॉट सुरक्षितपणे जतन केले जातात आणि केवळ अधिकृत प्रशासकांनाच पाहता येतात.',
        },
      },
    ],
  },
  'terms-of-use': {
    title: { en: 'Terms of Use', hi: 'उपयोग की शर्तें', mr: 'वापराच्या अटी' },
    subtitle: {
      en: 'Terms governing use of the Janiv Beghar Nivara Kendra website and voluntary contributions.',
      hi: 'जाणीव बेघर निवारा केंद्र की वेबसाइट और स्वैच्छिक सहयोग के उपयोग संबंधी शर्तें।',
      mr: 'जाणीव बेघर निवारा केंद्राची वेबसाईट आणि स्वैच्छिक देणगी प्रक्रियेच्या वापरासंबंधी अटी.',
    },
    sections: [
      {
        heading: {
          en: '1. Voluntary Charitable Support',
          hi: '1. स्वैच्छिक सेवाभावी सहयोग',
          mr: '१. स्वैच्छिक सेवाभावी मदत',
        },
        body: {
          en: 'Contributions made to Janiv Beghar Nivara Kendra (operated by Janabandhilki Bahuuddeshiya Sevabhavi Sanstha) are voluntary charitable donations to support shelter, food, clothing, medical assistance, and rehabilitation activities.',
          hi: 'जाणीव बेघर निवारा केंद्र (जनबांधिलकी बहुउद्देशीय सेवाभावी संस्था द्वारा संचालित) को दिया गया सहयोग आश्रय, भोजन, वस्त्र, चिकित्सा और पुनर्वास कार्यों हेतु स्वैच्छिक दान है।',
          mr: 'जाणीव बेघर निवारा केंद्रास (जनबांधिलकी बहुउद्देशीय सेवाभावी संस्था संचलित) दिलेली मदत ही निवारा, भोजन, कपडे, वैद्यकीय सेवा आणि पुनर्वसन कार्यासाठी स्वैच्छिक देणगी आहे.',
        },
      },
      {
        heading: {
          en: '2. UPI Payment Verification & Receipts',
          hi: '2. यूपीआई भुगतान सत्यापन एवं रसीद',
          mr: '२. यूपीआय पेमेंट पडताळणी व पावती',
        },
        body: {
          en: 'Submitting a Transaction ID or uploading an optional screenshot records a donation as Pending Verification only. A screenshot is not proof of payment. Official donation receipts are issued only after the organization verifies receipt of funds in its official bank/UPI records.',
          hi: 'ट्रांज़ैक्शन आईडी दर्ज करने या वैकल्पिक स्क्रीनशॉट अपलोड करने से दान केवल "सत्यापन लंबित" स्थिति में दर्ज होता है। स्क्रीनशॉट भुगतान का प्रमाण नहीं है। संस्था द्वारा बैंक/यूपीआई रिकॉर्ड से सत्यापन के बाद ही आधिकारिक रसीद जारी की जाती है।',
          mr: 'ट्रान्झॅक्शन आयडी किंवा ऐच्छिक स्क्रीनशॉट सादर केल्यावर देणगी केवळ "पडताळणी प्रलंबित" म्हणून नोंदवली जाते. स्क्रीनशॉट हा पेमेंटचा पुरावा नाही. संस्थेच्या बँक/यूपीआय नोंदींशी पडताळणी पूर्ण झाल्यानंतरच अधिकृत पावती जारी केली जाते.',
        },
      },
      {
        heading: {
          en: '3. Jurisdiction & Contact',
          hi: '3. क्षेत्राधिकार एवं संपर्क',
          mr: '३. कार्यक्षेत्र व संपर्क',
        },
        body: {
          en: 'These terms are governed by the laws of India. For any clarification or assistance regarding a contribution, please call +91 9420904335 / +91 8421112489.',
          hi: 'ये शर्तें भारत के कानूनों के अधीन हैं। किसी भी सहायता हेतु कृपया +91 9420904335 / +91 8421112489 पर संपर्क करें।',
          mr: 'या अटी भारताच्या कायद्यांच्या अधीन आहेत. कोणत्याही मदतीसाठी कृपया +91 9420904335 / +91 8421112489 वर संपर्क साधावा.',
        },
      },
    ],
  },
  'cookie-policy': {
    title: { en: 'Cookie Policy', hi: 'कुकी नीति', mr: 'कुकी धोरण' },
    subtitle: {
      en: 'How essential browser preferences support multilingual navigation on this website.',
      hi: 'इस वेबसाइट पर बहुभाषी नेविगेशन हेतु आवश्यक ब्राउज़र प्राथमिकताओं का उपयोग।',
      mr: 'या वेबसाईटवर बहुभाषिक वापरासाठी आवश्यक ब्राउझर प्राधान्यांचा वापर.',
    },
    sections: [
      {
        heading: {
          en: '1. Essential Preferences Only',
          hi: '1. केवल आवश्यक प्राथमिकताएँ',
          mr: '१. केवळ आवश्यक प्राधान्ये',
        },
        body: {
          en: 'We use minimal browser storage solely to remember your chosen website language (English, Hindi, or Marathi) as you browse pages. We do not sell personal browsing data.',
          hi: 'हम केवल आपकी चुनी हुई भाषा (अंग्रेज़ी, हिंदी या मराठी) को याद रखने के लिए न्यूनतम ब्राउज़र स्टोरेज का उपयोग करते हैं। हम कोई भी व्यक्तिगत ब्राउज़िंग डेटा नहीं बेचते।',
          mr: 'तुम्ही निवडलेली भाषा (इंग्रजी, हिंदी किंवा मराठी) लक्षात ठेवण्यासाठीच आम्ही किमान ब्राउझर स्टोरेज वापरतो. आम्ही कोणताही वैयक्तिक ब्राउझिंग डेटा विकत नाही.',
        },
      },
      {
        heading: {
          en: '2. Managing Browser Storage',
          hi: '2. ब्राउज़र स्टोरेज प्रबंधन',
          mr: '२. ब्राउझर स्टोरेज व्यवस्थापन',
        },
        body: {
          en: 'You may clear cookies or local storage anytime through your browser settings. Language-specific URLs (/hi and /mr) continue to work even if browser storage is cleared.',
          hi: 'आप किसी भी समय अपने ब्राउज़र सेटिंग्स से कुकीज़ या स्टोरेज साफ़ कर सकते हैं। भाषा-विशिष्ट यूआरएल (/hi और /mr) बिना स्टोरेज के भी काम करते हैं।',
          mr: 'तुम्ही कधीही ब्राउझर सेटिंग्जमधून कुकीज किंवा स्टोरेज साफ करू शकता. भाषा-विशिष्ट URL (/hi आणि /mr) स्टोरेजशिवायही व्यवस्थित कार्य करतात.',
        },
      },
    ],
  },
};
