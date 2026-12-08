import type { LocalizedText } from '../i18n/types';

export interface MediaAsset {
  id: string;
  src: string;
  /**
   * 'illustrative-temporary' assets are realistic Indian documentary placeholders
   * that can be replaced in one place once Janiv Beghar Nivara Kendra supplies
   * verified original shelter photographs.
   */
  sourceType: 'illustrative-temporary' | 'official-ngo';
  aspectRatio: '16:9' | '4:3' | '3:4';
  objectPosition?: string;
  alt: LocalizedText;
}

const APP_BASE_URL = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.BASE_URL : '/';

const assetUrl = (relativePath: string): string => {
  const cleanRelative = relativePath.startsWith('/') ? relativePath.slice(1) : relativePath;
  return `${APP_BASE_URL}${cleanRelative}`;
};

/**
 * Centralized Image Registry for Janiv Beghar Nivara Kendra, Nashik.
 * To replace any image with an official organization photograph later,
 * simply update the `src` and `sourceType: 'official-ngo'` entry below.
 */
export const MEDIA_LIBRARY: Record<
  | 'heroShelter'
  | 'safeShelter'
  | 'foodNutrition'
  | 'clothingEssentials'
  | 'medicalCare'
  | 'womenRehab'
  | 'elderlyOutreach'
  | 'communityBanner',
  MediaAsset
> = {
  heroShelter: {
    id: 'hero-shelter',
    src: assetUrl('src/assets/images/org_shelter_hero.png'),
    sourceType: 'official-ngo',
    aspectRatio: '16:9',
    objectPosition: 'object-[50%_58%]',
    alt: {
      en: 'Women residents gathered warmly together inside Janiv Beghar Nivara Kendra shelter hall',
      hi: 'जाणीव बेघर निवारा केंद्र के आश्रय कक्ष में एक साथ बैठी महिला निवासी',
      mr: 'जाणीव बेघर निवारा केंद्राच्या निवारा कक्षात एकत्रित बसलेल्या महिला रहिवासी',
    },
  },
  safeShelter: {
    id: 'safe-shelter',
    src: assetUrl('src/assets/images/org_safe_shelter_team.jpg'),
    sourceType: 'official-ngo',
    aspectRatio: '4:3',
    objectPosition: 'object-[50%_38%]',
    alt: {
      en: 'Janiv Beghar Nivara Kendra team members and residents gathered beneath the official shelter banner',
      hi: 'जाणीव बेघर निवारा केंद्र के आधिकारिक बैनर के समक्ष संस्था के सदस्य और निवासी',
      mr: 'जाणीव बेघर निवारा केंद्राच्या अधिकृत फलकासमोर संस्थेचे सदस्य आणि रहिवासी',
    },
  },
  foodNutrition: {
    id: 'food-nutrition',
    src: assetUrl('src/assets/images/org_food_nutrition.jpg'),
    sourceType: 'official-ngo',
    aspectRatio: '4:3',
    objectPosition: 'object-[50%_58%]',
    alt: {
      en: 'Freshly prepared hot meals being served on stainless steel thalis to elderly women inside Janiv Beghar Nivara Kendra',
      hi: 'जाणीव बेघर निवारा केंद्र में बुजुर्ग व आश्रित महिलाओं को स्टील की थालियों में गरम भोजन परोसते सेवक',
      mr: 'जाणीव बेघर निवारा केंद्रात ज्येष्ठ व निराधार महिलांना गरम व पौष्टिक जेवण वाढणारे सेवक',
    },
  },
  clothingEssentials: {
    id: 'clothing-essentials',
    src: assetUrl('src/assets/images/shelter_clothing_essentials_1796102676077.jpg'),
    sourceType: 'illustrative-temporary',
    aspectRatio: '4:3',
    objectPosition: 'object-center',
    alt: {
      en: 'Illustrative scene of community volunteers neatly folding clean sarees, shawls, blankets, and daily essentials',
      hi: 'साफ़ साड़ियाँ, कंबल और दैनिक आवश्यक सामग्री व्यवस्थित करती स्वयंसेविकाएँ (सांकेतिक चित्र)',
      mr: 'स्वच्छ साड्या, चादरी आणि दैनंदिन जीवनावश्यक वस्तूंची व्यवस्थित मांडणी करणाऱ्या स्वयंसेविका (प्रातिनिधिक छायाचित्र)',
    },
  },
  medicalCare: {
    id: 'medical-care',
    src: assetUrl('src/assets/images/shelter_medical_care_1796102677032.jpg'),
    sourceType: 'illustrative-temporary',
    aspectRatio: '4:3',
    objectPosition: 'object-top',
    alt: {
      en: 'Illustrative scene of an Indian woman physician checking the health of an elderly woman in a calm community clinic',
      hi: 'सामुदायिक स्वास्थ्य कक्ष में बुजुर्ग महिला की जाँच करती भारतीय महिला चिकित्सक (सांकेतिक चित्र)',
      mr: 'सामुदायिक आरोग्य कक्षात ज्येष्ठ महिलेची काळजीपूर्वक तपासणी करणाऱ्या भारतीय महिला डॉक्टर (प्रातिनिधिक छायाचित्र)',
    },
  },
  womenRehab: {
    id: 'women-rehab',
    src: assetUrl('src/assets/images/org_coordinator_rehab.png'),
    sourceType: 'official-ngo',
    aspectRatio: '3:4',
    objectPosition: 'object-[50%_28%]',
    alt: {
      en: 'Janiv Beghar Nivara Kendra representative seated in front of the shelter awareness and beneficiary support photo wall',
      hi: 'आश्रय केंद्र की सेवा व सहायता झलकियों के बोर्ड के समक्ष बैठी जाणीव बेघर निवारा केंद्र की प्रतिनिधि',
      mr: 'निवारा केंद्रातील उपक्रम व आधाराच्या छायाचित्र फलकासमोर बसलेल्या जाणीव बेघर निवारा केंद्राच्या प्रतिनिधी',
    },
  },
  elderlyOutreach: {
    id: 'elderly-outreach',
    src: assetUrl('src/assets/images/org_elderly_warmth.png'),
    sourceType: 'official-ngo',
    aspectRatio: '3:4',
    objectPosition: 'object-[50%_20%]',
    alt: {
      en: 'Elderly vulnerable woman wrapped in a warm shawl receiving outreach and shelter support through Janiv Beghar Nivara Kendra',
      hi: 'जाणीव बेघर निवारा केंद्र के माध्यम से आश्रय और देखभाल सहयोग पाती एक बुजुर्ग असहाय महिला',
      mr: 'जाणीव बेघर निवारा केंद्राच्या माध्यमातून उबदार शाल व निवारा आधार मिळणाऱ्या ज्येष्ठ निराधार महिला',
    },
  },
  communityBanner: {
    id: 'community-banner',
    src: assetUrl('src/assets/images/org_community_banner.jpg'),
    sourceType: 'official-ngo',
    aspectRatio: '4:3',
    objectPosition: 'object-[50%_36%]',
    alt: {
      en: 'Shelter organizers, volunteers, and residents together in front of the Janabandhilki Bahuuddeshiya Sevabhavi Sanstha banner',
      hi: 'जनबांधिलकी बहुउद्देशीय सेवाभावी संस्था संचलित जाणीव बेघर निवारा केंद्र के बैनर के समक्ष आयोजक, स्वयंसेवक व निवासी',
      mr: 'जनबांधिलकी बहुउद्देशीय सेवाभावी संस्था संचलित जाणीव बेघर निवारा केंद्राच्या फलकासमोर आयोजक, स्वयंसेवक व रहिवासी',
    },
  },
};

export const SHELTER_STORY_VIDEO = {
  id: 'shelter-story-video',
  src: assetUrl('src/assets/video-01.mp4'),
  poster: assetUrl('src/assets/images/org_elderly_warmth.png'),
  aspectRatio: '9:16' as const,
  title: {
    en: 'Inside Janiv Beghar Nivara Kendra — Food, Shelter & Humanity',
    hi: 'जाणीव बेघर निवारा केंद्र की झलक — अन्न, आश्रय और मानवता',
    mr: 'जाणीव बेघर निवारा केंद्र — अन्न, निवारा आणि माणुसकी',
  },
};
