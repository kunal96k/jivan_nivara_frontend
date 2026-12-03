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
  | 'womenRehab',
  MediaAsset
> = {
  heroShelter: {
    id: 'hero-shelter',
    src: assetUrl('src/assets/images/nashik_shelter_hero_1796102672234.jpg'),
    sourceType: 'illustrative-temporary',
    aspectRatio: '16:9',
    objectPosition: 'object-center',
    alt: {
      en: 'Illustrative scene of Indian women conversing warmly in a sunlit community shelter courtyard',
      hi: 'एक सुरक्षित आश्रय केंद्र के आँगन में आपस में बातचीत करती भारतीय महिलाएँ (सांकेतिक चित्र)',
      mr: 'सुरक्षित निवारा केंद्राच्या अंगणात आत्मीयतेने संवाद साधणाऱ्या भारतीय महिला (प्रातिनिधिक छायाचित्र)',
    },
  },
  safeShelter: {
    id: 'safe-shelter',
    src: assetUrl('src/assets/images/shelter_safe_home_1796102673155.jpg'),
    sourceType: 'illustrative-temporary',
    aspectRatio: '4:3',
    objectPosition: 'object-center',
    alt: {
      en: 'Illustrative scene of a caretaker offering water with care inside a clean residential shelter room',
      hi: 'एक स्वच्छ आश्रय कक्ष में बुजुर्ग महिला की देखभाल करती सेविका (सांकेतिक चित्र)',
      mr: 'स्वच्छ निवारा कक्षात ज्येष्ठ महिलेला प्रेमाने पाणी देणारी सेविका (प्रातिनिधिक छायाचित्र)',
    },
  },
  foodNutrition: {
    id: 'food-nutrition',
    src: assetUrl('src/assets/images/shelter_food_nutrition_1796102674537.jpg'),
    sourceType: 'illustrative-temporary',
    aspectRatio: '4:3',
    objectPosition: 'object-center',
    alt: {
      en: 'Illustrative scene of volunteers serving fresh hot Indian meals onto stainless steel plates in a community dining hall',
      hi: 'सामुदायिक भोजन कक्ष में ताज़ा और पौष्टिक भोजन परोसती भारतीय स्वयंसेविकाएँ (सांकेतिक चित्र)',
      mr: 'सामुदायिक भोजन कक्षात गरम आणि पौष्टिक जेवण वाढणाऱ्या भारतीय स्वयंसेविका (प्रातिनिधिक छायाचित्र)',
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
    src: assetUrl('src/assets/images/shelter_women_rehab_1796102677311.jpg'),
    sourceType: 'illustrative-temporary',
    aspectRatio: '3:4',
    objectPosition: 'object-top',
    alt: {
      en: 'Illustrative scene of Indian women practicing tailoring and hand-stitching skills together in a sunlit courtyard',
      hi: 'आत्मनिर्भरता की दिशा में सिलाई और हस्तशिल्प सीखती भारतीय महिलाएँ (सांकेतिक चित्र)',
      mr: 'स्वावलंबनासाठी एकत्रितपणे शिवणकाम व हस्तकला शिकणाऱ्या भारतीय महिला (प्रातिनिधिक छायाचित्र)',
    },
  },
};
