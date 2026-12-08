import type { LangCode, LocalizedText } from './types';

export const UI = {
  brand: {
    shortName: {
      en: 'Janabandhilki Bahuuddeshiya Sevabhavi Sanstha',
      hi: 'जनबांधिलकी बहुउद्देशीय सेवाभावी संस्था',
      mr: 'जनबांधिलकी बहुउद्देशीय सेवाभावी संस्था',
    },
    fullName: {
      en: 'Janiv Beghar Nivara Kendra',
      hi: 'जाणीव बेघर निवारा केंद्र',
      mr: 'जाणीव बेघर निवारा केंद्र',
    },
    operatingOrg: {
      en: 'Janabandhilki Bahuuddeshiya Sevabhavi Sanstha',
      hi: 'जनबांधिलकी बहुउद्देशीय सेवाभावी संस्था',
      mr: 'जनबांधिलकी बहुउद्देशीय सेवाभावी संस्था',
    },
    operatedByLabel: {
      en: 'Operated by Janabandhilki Bahuuddeshiya Sevabhavi Sanstha',
      hi: 'जनबांधिलकी बहुउद्देशीय सेवाभावी संस्था द्वारा संचालित',
      mr: 'जनबांधिलकी बहुउद्देशीय सेवाभावी संस्था संचलित',
    },
    locationShort: {
      en: 'Nashik, Maharashtra, India',
      hi: 'नाशिक, महाराष्ट्र, भारत',
      mr: 'नाशिक, महाराष्ट्र, भारत',
    },
  },
  nav: {
    home: { en: 'Home', hi: 'होम', mr: 'मुख्यपृष्ठ' },
    about: { en: 'About', hi: 'हमारे बारे में', mr: 'आमच्याबद्दल' },
    programs: { en: 'Programs', hi: 'कार्यक्रम', mr: 'उपक्रम' },
    impact: { en: 'Impact', hi: 'प्रभाव', mr: 'प्रभाव' },
    stories: { en: 'Stories', hi: 'कहानियाँ', mr: 'कथा' },
    getInvolved: { en: 'Get Involved', hi: 'जुड़ें', mr: 'सहभागी व्हा' },
    blog: { en: 'Blog', hi: 'ब्लॉग', mr: 'ब्लॉग' },
    contact: { en: 'Contact', hi: 'संपर्क', mr: 'संपर्क' },
    faqs: { en: 'FAQs', hi: 'सामान्य प्रश्न', mr: 'नेहमीचे प्रश्न' },
    donateNow: { en: 'Donate Now', hi: 'अभी दान करें', mr: 'आता देणगी द्या' },
    knowOurMission: { en: 'Know Our Mission', hi: 'हमारा उद्देश्य जानें', mr: 'आमचे ध्येय जाणून घ्या' },
    becomeVolunteer: { en: 'Become a Volunteer', hi: 'स्वयंसेवक बनें', mr: 'स्वयंसेवक व्हा' },
    learnMore: { en: 'Learn More', hi: 'और जानें', mr: 'अधिक जाणून घ्या' },
    viewPrograms: { en: 'View Programs', hi: 'कार्यक्रम देखें', mr: 'उपक्रम पहा' },
    contactUs: { en: 'Contact Us', hi: 'संपर्क करें', mr: 'संपर्क साधा' },
    allPrograms: { en: 'All Programs', hi: 'सभी कार्यक्रम', mr: 'सर्व उपक्रम' },
    adminPortal: { en: 'Admin & Verification', hi: 'प्रबंधन एवं सत्यापन', mr: 'प्रशासन व पडताळणी' },
    privacyPolicy: { en: 'Privacy Policy', hi: 'गोपनीयता नीति', mr: 'गोपनीयता धोरण' },
    termsOfUse: { en: 'Terms of Use', hi: 'उपयोग की शर्तें', mr: 'वापराच्या अटी' },
    cookiePolicy: { en: 'Cookie Policy', hi: 'कुकी नीति', mr: 'कुकी धोरण' },
  },
  hero: {
    badge: {
      en: 'SAFE SHELTER & CARE',
      hi: 'सुरक्षित आश्रय और देखभाल',
      mr: 'सुरक्षित निवारा आणि आधार',
    },
    headline: {
      en: 'A Safe Place. A New Beginning. A Life with Dignity.',
      hi: 'एक सुरक्षित स्थान। एक नई शुरुआत। सम्मानपूर्ण जीवन।',
      mr: 'एक सुरक्षित जागा. एक नवी सुरुवात. सन्मानाचे जीवन.',
    },
    subheadline: {
      en: 'Janiv Beghar Nivara Kendra stands beside homeless, abandoned and vulnerable people—especially women—so no one is left on the street without safe shelter, warm meals, medical care, or a path to recover.',
      hi: 'जाणीव बेघर निवारा केंद्र बेघर, परित्यक्त और असहाय लोगों—विशेषकर महिलाओं—के साथ खड़ा है, ताकि किसी को भी सुरक्षित आश्रय, भोजन, चिकित्सा देखभाल और नई शुरुआत के बिना सड़कों पर अकेला न रहना पड़े।',
      mr: 'जाणीव बेघर निवारा केंद्र बेघर, निराधार आणि असुरक्षित व्यक्तींच्या—विशेषतः महिलांच्या—पाठीशी उभे आहे, जेणेकरून कोणालाही सुरक्षित निवारा, अन्न, उपचार आणि नव्या सुरुवातीशिवाय रस्त्यावर एकटे राहावे लागू नये.',
    },
    cardTitle: {
      en: 'Your kindness gives someone safety today.',
      hi: 'आपकी करुणा आज किसी को सुरक्षित आश्रय दे सकती है।',
      mr: 'तुमची माणुसकी आज एखाद्याला सुरक्षित निवारा देऊ शकते.',
    },
    cardBody: {
      en: 'Help provide safe shelter, daily nutritious meals, clean clothes, and healthcare.',
      hi: 'सुरक्षित आश्रय, दैनिक पौष्टिक भोजन, स्वच्छ वस्त्र और चिकित्सा सेवा में सहयोग करें।',
      mr: 'सुरक्षित निवारा, दैनंदिन पौष्टिक जेवण, स्वच्छ कपडे आणि आरोग्य सेवेसाठी हातभार लावा.',
    },
    highlightBadges: [
      {
        en: '100% transparent donations',
        hi: '100% पारदर्शी दान',
        mr: '१००% पारदर्शक देणग्या',
      },
      {
        en: 'Fast, effective distribution',
        hi: 'त्वरित एवं प्रभावी वितरण',
        mr: 'जलद आणि प्रभावी वितरण',
      },
    ],
  },
  home: {
    impactKicker: {
      en: 'OUR MOTIVE & PURPOSE',
      hi: 'हमारा उद्देश्य और लक्ष्य',
      mr: 'आमचा उद्देश व ध्येय',
    },
    impactStatement: {
      en: 'No woman or vulnerable person should ever have to face the streets alone. Our agenda is simple and urgent: offer immediate safe shelter and warm meals, restore health and confidence, and guide each resident toward family reconnection or an independent life.',
      hi: 'किसी भी महिला या असहाय व्यक्ति को सड़कों पर असुरक्षित जीवन न जीना पड़े—यही हमारा मूल उद्देश्य है। हमारा स्पष्ट संकल्प है: तत्काल सुरक्षित आश्रय और भोजन देना, स्वास्थ्य व आत्मविश्वास लौटाना, तथा सुरक्षित परिवार पुनर्मिलन या आत्मनिर्भर जीवन की राह बनाना।',
      mr: 'कोणत्याही महिलेला किंवा निराधार व्यक्तीला रस्त्यावर असुरक्षित जीवन जगावे लागू नये, हाच आमचा मुख्य उद्देश आहे. तात्काळ सुरक्षित निवारा व अन्न देणे, आरोग्य व आत्मविश्वास परत मिळवून देणे आणि कुटुंब पुनर्मिलन किंवा स्वावलंबनाकडे वाटचाल घडवणे हाच आमचा ठाम अजेंडा आहे.',
    },
    impactPendingBadge: {
      en: 'Focused every day on five core commitments—putting safety, nourishment, healthcare, and dignity first.',
      hi: 'सुरक्षा, पोषण, चिकित्सा देखभाल और मानवीय गरिमा के पाँच प्रमुख स्तंभों पर प्रतिदिन निरंतर सेवा कार्य।',
      mr: 'सुरक्षितता, पोषण, आरोग्य सेवा आणि मानवी सन्मान या पाच प्रमुख स्तंभांवर दररोज अविरत सेवाकार्य.',
    },
    ourStoryKicker: {
      en: 'WHY WE EXIST · MOTIVE & AGENDA',
      hi: 'हम क्यों कार्य करते हैं · उद्देश्य और कार्ययोजना',
      mr: 'आमचा उद्देश व कार्यदिशा',
    },
    ourStoryHeading: {
      en: 'Safe shelter is just the beginning—our goal is a dignified new start',
      hi: 'सुरक्षित आश्रय पहली सीढ़ी है—हमारा लक्ष्य है सम्मानजनक नई शुरुआत',
      mr: 'सुरक्षित निवारा ही पहिली पायरी—आमचे ध्येय आहे सन्मानजनक नवी सुरुवात',
    },
    ourStoryP1: {
      en: 'When someone is left without a safe roof—especially an abandoned, elderly, or vulnerable woman—hunger, illness, and constant danger follow. Founded and operated by Janabandhilki Bahuuddeshiya Sevabhavi Sanstha, Janiv Beghar Nivara Kendra was created to step into that critical gap with warmth, safety, and respect.',
      hi: 'जब किसी के पास सुरक्षित छत नहीं होती—विशेष रूप से किसी परित्यक्त, बुजुर्ग या असहाय महिला के पास—तो भूख, बीमारी और हर पल असुरक्षा का संकट बना रहता है। जनबांधिलकी बहुउद्देशीय सेवाभावी संस्था द्वारा संचालित जाणीव बेघर निवारा केंद्र इसी जरूरत को पूरा करने के लिए संवेदनशील और सुरक्षित वातावरण प्रदान करता है।',
      mr: 'जेव्हा एखाद्या व्यक्तीकडे—विशेषतः निराधार, ज्येष्ठ किंवा असुरक्षित महिलेकडे—सुरक्षित छत नसते, तेव्हा भूक, आजारपण आणि असुरक्षिततेचे संकट समोर असते. जनबांधिलकी बहुउद्देशीय सेवाभावी संस्था संचलित जाणीव बेघर निवारा केंद्र या गरजेतूनच माणुसकी व सन्मानाचा सुरक्षित आधार देण्यासाठी कार्यरत आहे.',
    },
    ourStoryP2: {
      en: 'Our agenda extends beyond emergency relief: alongside clean beds, freshly cooked meals, clothes, and medical checkups, we support emotional healing, practical self-reliance, and—whenever safe and welcomed by the resident—careful efforts to reconnect them with their family.',
      hi: 'हमारा कार्य केवल तात्कालिक राहत तक सीमित नहीं है। सुरक्षित आवास, ताज़ा भोजन, वस्त्र और चिकित्सा जाँच के साथ-साथ हम भावनात्मक संबल, आत्मनिर्भर बनने के मार्गदर्शन तथा सुरक्षित व सहमतिपूर्ण स्थिति में परिवार से पुनर्मिलन में भी सहयोग करते हैं।',
      mr: 'आमचे कार्य केवळ तात्पुरत्या मदतीपुरते मर्यादित नाही. सुरक्षित निवास, ताजे जेवण, स्वच्छ कपडे आणि वैद्यकीय तपासणीबरोबरच आम्ही भावनिक आधार, स्वावलंबनाचे मार्गदर्शन आणि सुरक्षित व संमतीपूर्ण परिस्थितीत कुटुंबीयांशी पुनर्मिलनासाठी प्रयत्न करतो.',
    },
    shelterVideo: {
      kicker: {
        en: 'INSIDE OUR SHELTER · VIDEO STORY',
        hi: 'हमारे आश्रय की झलक · वीडियो कहानी',
        mr: 'निवारा केंद्राची झलक · व्हिडिओ कथा',
      },
      heading: {
        en: 'Behind every face is a story—where meals are served with dignity',
        hi: 'हर चेहरे के पीछे एक अनकही कहानी है—जहाँ भोजन के साथ सम्मान मिलता है',
        mr: 'प्रत्येक चेहऱ्यामागे एक न सांगितलेली गोष्ट—जिथे अन्नासोबत मिळतो सन्मान',
      },
      p1: {
        en: 'Watch real moments inside Janiv Beghar Nivara Kendra. Some residents arrive seeking a little warmth and kindness; others urgently need a safe place off the streets.',
        hi: 'जाणीव बेघर निवारा केंद्र के वास्तविक सेवा क्षण देखें। किसी को बस थोड़ी अपनापन भरी देखभाल की तलाश होती है, तो किसी को सड़क से दूर एक सुरक्षित सहारे की।',
        mr: 'जाणीव बेघर निवारा केंद्रातील प्रत्यक्ष सेवाकार्य पहा. कुणाला हवी असते फक्त थोडी आपुलकी, तर कुणाला हवा असतो रस्त्यापलीकडचा एक सुरक्षित आधार.',
      },
      p2: {
        en: 'From freshly cooked thali meals and respectful care to a supportive hall that feels like family, every effort lives by one simple spirit: Food, Shelter, Humanity.',
        hi: 'ताज़ी थाली भोजन और सम्मानजनक देखभाल से लेकर परिवार जैसे आश्रय कक्ष तक, यहाँ हर कदम एक ही भावना से जुड़ा है: अन्न, निवारा और मानवता।',
        mr: 'प्रत्येक घासात आपुलकी असलेले गरम जेवण, कुटुंबासारखी माया देणारे निवारा सभागृह आणि सन्मानजनक काळजी—हाच जाणीवेचा प्रयत्न आहे: अन्न, निवारा आणि माणुसकी.',
      },
      highlights: [
        {
          en: 'Warm thali meals with care',
          hi: 'सम्मान के साथ गरम थाली भोजन',
          mr: 'सन्मानाने गरम थाली भोजन',
        },
        {
          en: 'Family-like safe shelter hall',
          hi: 'परिवार जैसा सुरक्षित आश्रय',
          mr: 'कुटुंबासारखा सुरक्षित निवारा',
        },
        {
          en: 'Food · Shelter · Humanity',
          hi: 'अन्न · निवारा · मानवता',
          mr: 'अन्न · निवारा · माणुसकी',
        },
      ],
      watchCaption: {
        en: 'Click video to watch full screen with sound & controls',
        hi: 'ध्वनि और नियंत्रण के साथ पूर्ण स्क्रीन में देखने के लिए वीडियो पर क्लिक करें',
        mr: 'आवाज व नियंत्रणांसह पूर्ण स्क्रीनवर पाहण्यासाठी व्हिडिओवर क्लिक करा',
      },
    },
    programsKicker: {
      en: 'OUR SERVICES & AGENDA IN ACTION',
      hi: 'हमारी सेवाएँ एवं सक्रिय कार्यक्रम',
      mr: 'आमच्या सेवा व कार्यप्रणाली',
    },
    programsHeading: {
      en: 'How we turn shelter into recovery and self-reliance.',
      hi: 'आश्रय से स्वास्थ्य लाभ और आत्मनिर्भरता तक का सफ़र।',
      mr: 'निवाऱ्यापासून आरोग्य सुधारणा आणि स्वावलंबनापर्यंतचा प्रवास.',
    },
    differenceKicker: {
      en: 'HOW WE WORK TOGETHER',
      hi: 'हम मिलकर कैसे बदलाव लाते हैं',
      mr: 'आपण एकत्र बदल कसा घडवतो',
    },
    differenceHeading: {
      en: 'Three Clear Steps to Help',
      hi: 'मदद करने के तीन सरल कदम',
      mr: 'मदत करण्याचे तीन सोपे टप्पे',
    },
    differenceIntro: {
      en: 'Whether you contribute via UPI, share food grains and clothes, or volunteer your time, here is how your kindness directly turns into real shelter care.',
      hi: 'चाहे आप यूपीआई से दान करें, अनाज व वस्त्र साझा करें या स्वयंसेवक बनें—जानिए आपका सहयोग किस तरह सीधे ज़रूरतमंदों के जीवन में बदलाव लाता है।',
      mr: 'तुम्ही यूपीआयद्वारे देणगी द्या, अन्नधान्य व कपडे द्या किंवा स्वयंसेवा करा—तुमची मदत गरजूंच्या आयुष्यात थेट कसा बदल घडवते ते पहा.',
    },
    steps: [
      {
        num: '1',
        title: { en: 'You Reach Out or Contribute', hi: 'आप सहयोग का हाथ बढ़ाते हैं', mr: 'तुम्ही मदतीचा हात पुढे करता' },
        description: {
          en: 'Send a donation online via UPI, or call us to donate dry rations, clean clothing, or volunteer time—every bit of support is welcomed and tracked clearly.',
          hi: 'ऑनलाइन यूपीआई से दान करें या अनाज, स्वच्छ वस्त्र व स्वयंसेवा के लिए संपर्क करें—हर योगदान का पारदर्शी रूप से उपयोग किया जाता है।',
          mr: 'ऑनलाईन यूपीआयद्वारे देणगी द्या किंवा धान्य, स्वच्छ कपडे व स्वयंसेवेसाठी संपर्क साधा—प्रत्येक मदतीची पारदर्शक नोंद ठेवली जाते.',
        },
      },
      {
        num: '2',
        title: { en: 'Immediate Shelter, Meals & Care', hi: 'तत्काल आश्रय, भोजन और देखभाल', mr: 'तात्काळ निवारा, भोजन व काळजी' },
        description: {
          en: 'Your contribution goes straight toward safe beds, warm home-cooked meals, clean garments, and timely medical examinations for vulnerable residents.',
          hi: 'आपका सहयोग सुरक्षित बिस्तर, गरम पौष्टिक भोजन, स्वच्छ वस्त्र और समय पर चिकित्सा जाँच की व्यवस्था में सीधे काम आता है।',
          mr: 'तुमची मदत सुरक्षित निवास, गरम पौष्टिक जेवण, स्वच्छ वस्त्रे आणि वेळेवर वैद्यकीय तपासणीसाठी थेट वापरली जाते.',
        },
      },
      {
        num: '3',
        title: { en: 'Healing, Reconnection & Dignity', hi: 'पुनर्वास, पुनर्मिलन और आत्मसम्मान', mr: 'पुनर्वसन, पुनर्मिलन आणि सन्मान' },
        description: {
          en: 'With patient counseling, practical life-skill guidance, and safe family tracing where consented, residents rebuild strength, confidence, and stability.',
          hi: 'संवेदनशील परामर्श, जीवन-कौशल मार्गदर्शन और सहमति के साथ सुरक्षित परिवार पुनर्मिलन के माध्यम से निवासी फिर से आत्मविश्वास और स्थिरता पाते हैं।',
          mr: 'संवेदनशील समुपदेशन, जीवनकौशल्यांचे मार्गदर्शन आणि संमतीने सुरक्षित कौटुंबिक पुनर्मिलनाच्या प्रयत्नांतून रहिवासी पुन्हा आत्मविश्वास व स्थैर्य मिळवतात.',
        },
      },
    ],
    storiesKicker: {
      en: 'STORIES OF CARE & RECOVERY',
      hi: 'सेवा और नई शुरुआत की कहानियाँ',
      mr: 'सेवा आणि नव्या सुरुवातीच्या कथा',
    },
    storiesHeading: {
      en: 'Stories of Hope & Dignity',
      hi: 'आशा और सम्मान की कहानियाँ',
      mr: 'आशा आणि सन्मानाच्या कथा',
    },
    storiesIntro: {
      en: 'Read real journeys of safe shelter, healing, and renewed dignity at Janiv Beghar Nivara Kendra—shared respectfully only with each resident’s permission.',
      hi: 'जाणीव बेघर निवारा केंद्र में सुरक्षित आश्रय, स्वास्थ्य लाभ और सम्मानजनक जीवन की सच्ची यात्राएँ पढ़ें—जो केवल निवासियों की सहमति से साझा की जाती हैं।',
      mr: 'जाणीव बेघर निवारा केंद्रातील सुरक्षित निवारा, आरोग्य सुधारणा आणि सन्मानजनक जीवनाचे खरे प्रवास वाचा—केवळ रहिवाशांच्या संमतीने प्रसिद्ध.',
    },
    bannerHighlight: {
      en: 'Safe Shelter',
      hi: 'सुरक्षित आश्रय',
      mr: 'सुरक्षित निवारा',
    },
    bannerHeading: {
      en: '& Dignified Care',
      hi: 'और सम्मानजनक देखभाल',
      mr: 'व सन्मानजनक काळजी',
    },
    bannerBody: {
      en: 'Working every day so homeless, abandoned and vulnerable people—especially women—find protection today and a dignified path forward tomorrow.',
      hi: 'हर दिन इस उद्देश्य के लिए समर्पित कि बेघर, परित्यक्त और असहाय लोगों—विशेषकर महिलाओं—को आज सुरक्षित आश्रय और कल सम्मानजनक भविष्य मिल सके।',
      mr: 'बेघर, परित्यक्त व असुरक्षित व्यक्तींना—विशेषतः महिलांना—आज सुरक्षित निवारा आणि उद्या सन्मानजनक जीवन मिळावे यासाठी आम्ही दररोज कार्यरत आहोत.',
    },
    donationKicker: {
      en: 'SUPPORT THE SHELTER',
      hi: 'आश्रय केंद्र को सहयोग करें',
      mr: 'निवारा केंद्राला मदत करा',
    },
    donationHeading: {
      en: 'Your Kindness Can Give Someone a Safe Place to Call Home.',
      hi: 'आपकी करुणा किसी को सुरक्षित आश्रय और नई उम्मीद दे सकती है।',
      mr: 'तुमची माणुसकी एखाद्याला सुरक्षित निवारा आणि नवी उमेद देऊ शकते.',
    },
    donationSub: {
      en: 'Every contribution helps us continue providing shelter, food, clothing and medical assistance to people who need care and support.',
      hi: 'आपका हर योगदान हमें ज़रूरतमंद लोगों को आश्रय, भोजन, वस्त्र और चिकित्सा सहायता निरंतर प्रदान करने में मदद करता है।',
      mr: 'तुमची प्रत्येक मदत आम्हाला गरजू व्यक्तींना निवारा, जेवण, कपडे आणि वैद्यकीय सेवा अखंड देण्यासाठी बळ देते.',
    },
    suggestedNote: {
      en: 'Choose any amount you feel comfortable giving—every rupee supports shelter care, meals, and daily essentials.',
      hi: 'अपनी सुविधानुसार कोई भी राशि चुनें—हर योगदान आश्रय, भोजन और दैनिक आवश्यकताओं में सीधे सहायक होता है।',
      mr: 'तुमच्या सोयीनुसार कोणतीही रक्कम निवडा—प्रत्येक मदत निवारा, भोजन आणि दैनंदिन गरजांसाठी थेट वापरली जाते.',
    },
    volunteerKicker: {
      en: 'VOLUNTEER WITH US',
      hi: 'हमारे साथ स्वयंसेवा करें',
      mr: 'आमच्यासोबत स्वयंसेवा करा',
    },
    volunteerHeading: {
      en: 'Join Hands. Make a Difference.',
      hi: 'हाथ मिलाएँ। सार्थक बदलाव लाएँ।',
      mr: 'हातभार लावा. सकारात्मक बदल घडवा.',
    },
    volunteerBody: {
      en: 'Residents, students, doctors, social workers, and civic groups can participate in food distribution, clothing collection, medical coordination, awareness, and daily shelter support.',
      hi: 'नागरिक, विद्यार्थी, चिकित्सक, सामाजिक कार्यकर्ता और संस्थाएँ भोजन वितरण, वस्त्र संग्रह, चिकित्सा समन्वय, जागरूकता और आश्रय सेवा में जुड़ सकते हैं।',
      mr: 'नागरिक, विद्यार्थी, डॉक्टर, सामाजिक कार्यकर्ते आणि संस्था अन्नदान, वस्त्र संकलन, वैद्यकीय समन्वय, जनजागृती आणि निवारा सेवेत सहभागी होऊ शकतात.',
    },
    blogKicker: {
      en: 'COMMUNITY AWARENESS & UPDATES',
      hi: 'सामुदायिक जागरूकता एवं लेख',
      mr: 'जनजागृती व माहितीपूर्ण लेख',
    },
    blogHeading: {
      en: 'Articles & Awareness',
      hi: 'लेख और जागरूकता',
      mr: 'लेख आणि जनजागृती',
    },
    instagramKicker: {
      en: '@JANIV_NIVARA_KENDRA · OFFICIAL INSTAGRAM',
      hi: '@JANIV_NIVARA_KENDRA · आधिकारिक इंस्टाग्राम',
      mr: '@JANIV_NIVARA_KENDRA · अधिकृत इन्स्टाग्राम',
    },
    instagramHeading: {
      en: 'Follow our updates on Instagram',
      hi: 'इंस्टाग्राम पर हमारी गतिविधियाँ देखें',
      mr: 'इन्स्टाग्रामवर आमचे उपक्रम पहा',
    },
    instagramSub: {
      en: 'Visit @janiv_nivara_kendra for official shelter announcements, community drives, and updates.',
      hi: 'आधिकारिक आश्रय सूचनाओं और सामुदायिक गतिविधियों के लिए @janiv_nivara_kendra पर जुड़ें।',
      mr: 'अधिकृत निवारा उपक्रम व सामाजिक घडामोडींसाठी @janiv_nivara_kendra ला भेट द्या.',
    },
    illustrativeCaption: {
      en: 'Illustrative Indian shelter care visual — replace with official NGO photo in Media Library',
      hi: 'सांकेतिक भारतीय सेवा दृश्य — मीडिया लाइब्रेरी में आधिकारिक संस्था फ़ोटो से बदला जा सकता है',
      mr: 'प्रातिनिधिक भारतीय सेवा दृश्य — मीडिया लायब्ररीमध्ये संस्थेच्या अधिकृत छायाचित्राने बदलता येते',
    },
  },
  forms: {
    fullNameLabel: { en: 'Full Name', hi: 'पूरा नाम', mr: 'पूर्ण नाव' },
    fullNamePlaceholder: {
      en: 'Enter your full name',
      hi: 'अपना पूरा नाम दर्ज करें',
      mr: 'तुमचे पूर्ण नाव लिहा',
    },
    mobileLabel: { en: 'Mobile Number (+91)', hi: 'मोबाइल नंबर (+91)', mr: 'मोबाईल नंबर (+91)' },
    mobilePlaceholder: {
      en: 'Enter your mobile number',
      hi: 'अपना मोबाइल नंबर दर्ज करें',
      mr: 'तुमचा मोबाईल नंबर लिहा',
    },
    emailLabel: { en: 'Email Address', hi: 'ईमेल पता', mr: 'ईमेल पत्ता' },
    emailPlaceholder: {
      en: 'Enter your email address',
      hi: 'अपना ईमेल पता दर्ज करें',
      mr: 'तुमचा ईमेल पत्ता लिहा',
    },
    addressLabel: { en: 'Address', hi: 'पूरा पता', mr: 'पूर्ण पत्ता' },
    addressPlaceholder: {
      en: 'Enter your full address',
      hi: 'अपना पूरा पता दर्ज करें',
      mr: 'तुमचा पूर्ण पत्ता लिहा',
    },
    cityLabel: { en: 'City', hi: 'शहर', mr: 'शहर' },
    cityPlaceholder: {
      en: 'Enter your city',
      hi: 'अपना शहर दर्ज करें',
      mr: 'तुमचे शहर लिहा',
    },
    stateLabel: { en: 'State', hi: 'राज्य', mr: 'राज्य' },
    statePlaceholder: {
      en: 'Select your state',
      hi: 'अपना राज्य चुनें',
      mr: 'तुमचे राज्य निवडा',
    },
    pinCodeLabel: { en: 'PIN Code (Optional)', hi: 'पिन कोड (वैकल्पिक)', mr: 'पिन कोड (ऐच्छिक)' },
    pinCodePlaceholder: {
      en: 'Enter your PIN code',
      hi: 'अपना पिन कोड दर्ज करें',
      mr: 'तुमचा पिन कोड लिहा',
    },
    donationAmountLabel: { en: 'Donation Amount (INR)', hi: 'दान राशि (₹)', mr: 'देणगी रक्कम (₹)' },
    donationAmountPlaceholder: {
      en: 'Enter your donation amount',
      hi: 'अपनी दान राशि दर्ज करें',
      mr: 'तुमची देणगी रक्कम लिहा',
    },
    donationPurposeLabel: { en: 'Donation Purpose', hi: 'दान का उद्देश्य', mr: 'देणगीचा उद्देश' },
    donationPurposePlaceholder: {
      en: 'Select your donation purpose',
      hi: 'अपने दान का उद्देश्य चुनें',
      mr: 'तुमच्या देणगीचा उद्देश निवडा',
    },
    preferredLanguageLabel: {
      en: 'Preferred Language',
      hi: 'पसंदीदा भाषा',
      mr: 'आवडती भाषा',
    },
    preferredLanguagePlaceholder: {
      en: 'Select your preferred language',
      hi: 'अपनी पसंदीदा भाषा चुनें',
      mr: 'तुमची आवडती भाषा निवडा',
    },
    panLabel: {
      en: 'PAN Number (Optional — only if needed for applicable records)',
      hi: 'पैन नंबर (वैकल्पिक — केवल आवश्यक अभिलेखों हेतु)',
      mr: 'पॅन क्रमांक (ऐच्छिक — केवळ आवश्यक नोंदींसाठी)',
    },
    panPlaceholder: {
      en: 'Enter PAN number (optional)',
      hi: 'पैन नंबर दर्ज करें (वैकल्पिक)',
      mr: 'पॅन क्रमांक लिहा (ऐच्छिक)',
    },
    transactionIdLabel: {
      en: 'Transaction ID / UTR Number',
      hi: 'ट्रांज़ैक्शन आईडी / यूटीआर नंबर',
      mr: 'ट्रान्झॅक्शन आयडी / यूटीआर क्रमांक',
    },
    transactionIdPlaceholder: {
      en: 'Enter your transaction ID',
      hi: 'अपना ट्रांज़ैक्शन आईडी दर्ज करें',
      mr: 'तुमचा ट्रान्झॅक्शन आयडी लिहा',
    },
    paymentDateLabel: { en: 'Payment Date', hi: 'भुगतान की तारीख', mr: 'पेमेंटची तारीख' },
    screenshotLabel: {
      en: 'Upload your payment screenshot (optional)',
      hi: 'अपना भुगतान स्क्रीनशॉट अपलोड करें (वैकल्पिक)',
      mr: 'तुमचा पेमेंट स्क्रीनशॉट अपलोड करा (ऐच्छिक)',
    },
    subjectLabel: { en: 'Subject', hi: 'विषय', mr: 'विषय' },
    subjectPlaceholder: {
      en: 'Enter subject of your enquiry',
      hi: 'अपनी पूछताछ का विषय लिखें',
      mr: 'तुमच्या चौकशीचा विषय लिहा',
    },
    messageLabel: { en: 'Message', hi: 'संदेश', mr: 'संदेश' },
    messagePlaceholder: {
      en: 'Enter your message',
      hi: 'अपना संदेश लिखें',
      mr: 'तुमचा संदेश लिहा',
    },
    submit: { en: 'Submit', hi: 'सबमिट करें', mr: 'सबमिट करा' },
    sending: { en: 'Submitting...', hi: 'सबमिट हो रहा है...', mr: 'सबमिट होत आहे...' },
  },
  footer: {
    newsletterTitle: {
      en: 'Stay updated with our shelter initiatives',
      hi: 'हमारे आश्रय केंद्र की सूचनाएँ प्राप्त करें',
      mr: 'आमच्या निवारा केंद्राच्या उपक्रमांची माहिती मिळवा',
    },
    subscribe: { en: 'Subscribe', hi: 'सदस्य बनें', mr: 'सदस्य व्हा' },
    subscribedMsg: {
      en: 'Thank you for subscribing to updates from Janiv Beghar Nivara Kendra.',
      hi: 'जाणीव बेघर निवारा केंद्र की सूचनाओं से जुड़ने के लिए धन्यवाद।',
      mr: 'जाणीव बेघर निवारा केंद्राच्या अद्यतनांसाठी नोंदणी केल्याबद्दल धन्यवाद.',
    },
    contactInfo: { en: 'Contact Info', hi: 'संपर्क जानकारी', mr: 'संपर्क माहिती' },
    addressHeading: { en: 'Address:', hi: 'पता:', mr: 'पत्ता:' },
    phoneHeading: { en: 'Phone:', hi: 'फ़ोन:', mr: 'फोन:' },
    emailHeading: { en: 'Email:', hi: 'ईमेल:', mr: 'ईमेल:' },
    pagesHeading: { en: 'Pages', hi: 'मुख्य पृष्ठ', mr: 'पृष्ठे' },
    programsHeading: { en: 'Programs', hi: 'कार्यक्रम', mr: 'उपक्रम' },
    generalHeading: { en: 'General Pages', hi: 'अन्य पृष्ठ', mr: 'सामान्य पृष्ठे' },
    copyright: {
      en: '© Janiv Beghar Nivara Kendra (Janabandhilki Bahuuddeshiya Sevabhavi Sanstha). All Rights Reserved.',
      hi: '© जाणीव बेघर निवारा केंद्र (जनबांधिलकी बहुउद्देशीय सेवाभावी संस्था)। सर्वाधिकार सुरक्षित।',
      mr: '© जाणीव बेघर निवारा केंद्र (जनबांधिलकी बहुउद्देशीय सेवाभावी संस्था). सर्व हक्क राखीव.',
    },
    copyrightOrg: {
      en: '© Janiv Beghar Nivara Kendra (Janabandhilki Bahuuddeshiya Sevabhavi Sanstha).',
      hi: '© जाणीव बेघर निवारा केंद्र (जनबांधिलकी बहुउद्देशीय सेवाभावी संस्था)।',
      mr: '© जाणीव बेघर निवारा केंद्र (जनबांधिलकी बहुउद्देशीय सेवाभावी संस्था).',
    },
    rightsReserved: {
      en: 'All Rights Reserved.',
      hi: 'सर्वाधिकार सुरक्षित।',
      mr: 'सर्व हक्क राखीव.',
    },
    developedBy: {
      en: 'Developed by :',
      hi: 'वेबसाइट विकास :',
      mr: 'वेबसाइट विकसक :',
    },
    marqueeText: {
      en: 'Safe Shelter. Dignity Today. Hope Tomorrow.',
      hi: 'सुरक्षित आश्रय। आज सम्मान। कल नई आशा।',
      mr: 'सुरक्षित निवारा. आज सन्मान. उद्या नवी आशा.',
    },
  },
} as const satisfies Record<string, unknown>;

export function getDonationStatusLabel(status: string, lang: LangCode): string {
  if (status === 'Verified') {
    return lang === 'hi' ? 'सत्यापित' : lang === 'mr' ? 'पडताळणी पूर्ण' : 'Verified';
  }
  if (status === 'Rejected') {
    return lang === 'hi' ? 'अस्वीकृत' : lang === 'mr' ? 'नाकारले' : 'Rejected';
  }
  return lang === 'hi'
    ? 'सत्यापन लंबित'
    : lang === 'mr'
      ? 'पडताळणी प्रलंबित'
      : 'Pending Verification';
}

export function getPurposeLabel(slug: string, lang: LangCode, programs: { slug: string; title: LocalizedText }[]): string {
  if (slug === 'general-shelter-support') {
    return lang === 'hi'
      ? 'जहाँ सबसे अधिक आवश्यकता हो (सामान्य आश्रय सहयोग)'
      : lang === 'mr'
        ? 'जिथे सर्वाधिक गरज आहे (सर्वसाधारण निवारा मदत)'
        : 'Where Most Needed (General Shelter Support)';
  }
  const found = programs.find((p) => p.slug === slug);
  return found ? found.title[lang] : slug;
}
