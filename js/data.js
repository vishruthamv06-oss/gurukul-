/* =========================================================
   GURUKULA Data Loader
   Loads data/gurukula-data.json when served over HTTP,
   with embedded fallback so file:// browsing works too!
   ========================================================= */

window.GURUKULA_FALLBACK_DATA = {
  "modules": [
    {
      "id": "vedas",
      "title": "Vedas and Upanishads",
      "sanskrit": "वेद एवं उपनिषद्",
      "badge": "Scriptural Wisdom",
      "image": "assets/vedas-study.svg",
      "summary": "Explore the four Vedas (Rig, Yajur, Sama, Atharva) and the philosophical dialogues of the Upanishads.",
      "notes": [
        "The Vedas are the foundational knowledge corpus of ancient India, preserved through precise oral recitation (Shruti).",
        "Rigveda consists of hymns celebrating cosmic order (Rta); Yajurveda guides ceremonial actions; Samaveda sets hymns to musical melodies; Atharvaveda covers everyday healing, ethics, and statecraft.",
        "The Upanishads (Vedanta) shift focus inward, exploring consciousness (Atman), ultimate reality (Brahman), and ethical values like Satyam vada, Dharmam chara (Speak the truth, practice righteousness)."
      ],
      "quiz": [
        {
          "question": "Which Veda is primarily known for setting Vedic hymns to musical melodies and chants?",
          "options": ["Rigveda", "Samaveda", "Yajurveda", "Atharvaveda"],
          "correct": 1,
          "explanation": "Samaveda is the Veda of melodies (Saman) and forms a cornerstone of ancient Indian musical tradition."
        },
        {
          "question": "What does the term 'Upanishad' literally refer to?",
          "options": ["Sitting down near a teacher to receive wisdom", "Building stone temples", "Counting lunar eclipses", "Practising archery"],
          "correct": 0,
          "explanation": "Upa (near) + ni (down) + shad (sit) means sitting respectfully near a Guru for philosophical inquiry."
        },
        {
          "question": "Which Upanishad contains the famous convocation advice 'Satyam vada, Dharmam chara'?",
          "options": ["Taittiriya Upanishad", "Mandukya Upanishad", "Kena Upanishad", "Isha Upanishad"],
          "correct": 0,
          "explanation": "In Taittiriya Upanishad (Shikshavalli 1.11), the Guru gives this ethical guidance to graduating students."
        }
      ]
    },
    {
      "id": "sanskrit",
      "title": "Sanskrit",
      "sanskrit": "संस्कृत भाषा एवं व्याकरण",
      "badge": "Language & Logic",
      "image": "assets/gurukula-hero.svg",
      "summary": "Discover the structured beauty of Sanskrit grammar, Panini's Ashtadhyayi, phonetics, and scientific clarity.",
      "notes": [
        "Sanskrit ('refined' or 'well-formed') is organized phonetically according to exact points of articulation in the vocal tract.",
        "Panini's Ashtadhyayi (~5th century BCE) contains nearly 4,000 concise aphorisms (sutras) forming one of the earliest generative grammars in world history.",
        "Studying Sanskrit trains auditory memory, logical precision, and unlocks primary texts in philosophy, medicine, mathematics, and literature."
      ],
      "quiz": [
        {
          "question": "Who authored the monumental Sanskrit grammar treatise 'Ashtadhyayi'?",
          "options": ["Charaka", "Panini", "Aryabhata", "Patanjali"],
          "correct": 1,
          "explanation": "Panini composed the Ashtadhyayi (Eight Chapters), a landmark formal grammar of Sanskrit."
        },
        {
          "question": "What does the word 'Samskrita' literally mean?",
          "options": ["Hidden or secret", "Refined, cultured, or well-constructed", "Ancient stone carving", "Mountain river"],
          "correct": 1,
          "explanation": "Samskrita comes from sam + kri, meaning refined, perfected, or well-formed."
        },
        {
          "question": "Which Vedanga focuses specifically on Sanskrit phonetics and pronunciation?",
          "options": ["Shiksha", "Jyotisha", "Kalpa", "Chandas"],
          "correct": 0,
          "explanation": "Shiksha is the science of phonetics and accurate articulation of Sanskrit sounds."
        }
      ]
    },
    {
      "id": "ayurveda",
      "title": "Ayurveda",
      "sanskrit": "आयुर्वेदः (जीवन विज्ञानम्)",
      "badge": "Holistic Health",
      "image": "assets/ayurveda-herbs.svg",
      "summary": "Learn the science of life—preventive wellness, Dinacharya, Tridosha balance, and medicinal botany.",
      "notes": [
        "Ayurveda ('Science of Life') emphasizes preventing illness through harmonious daily living (Dinacharya), seasonal eating (Ritucharya), and mental calm.",
        "Health is understood through the balance of three dynamic energies (Tridosha): Vata (movement), Pitta (metabolism), and Kapha (structure).",
        "Classical texts such as Charaka Samhita (internal medicine) and Sushruta Samhita (surgery and anatomy) were taught through hands-on herb identification in Gurukula gardens."
      ],
      "quiz": [
        {
          "question": "Which classical text is renowned as a foundational treatise on ancient Indian surgery?",
          "options": ["Sushruta Samhita", "Lilavati", "Ashtadhyayi", "Natyashastra"],
          "correct": 0,
          "explanation": "Sushruta Samhita details surgical instruments, procedures, and anatomical observation."
        },
        {
          "question": "What are the three Doshas in Ayurveda?",
          "options": ["Sattva, Rajas, Tamas", "Vata, Pitta, Kapha", "Rig, Yajur, Sama", "Prana, Apana, Udana"],
          "correct": 1,
          "explanation": "Vata, Pitta, and Kapha are the three bio-physiological principles governing bodily balance."
        },
        {
          "question": "What does 'Dinacharya' refer to in Ayurveda?",
          "options": ["Annual tax collection", "A healthy daily routine aligned with nature", "Star mapping", "Chariot building"],
          "correct": 1,
          "explanation": "Dinacharya is the Ayurvedic daily regimen promoting hygiene, digestion, mindfulness, and sleep."
        }
      ]
    },
    {
      "id": "mathematics",
      "title": "Ancient Indian Mathematics",
      "sanskrit": "प्राचीन भारतीय गणितम्",
      "badge": "Exact Sciences",
      "image": "assets/mathematics-astronomy.svg",
      "summary": "Study the decimal place-value system, zero (Shunya), Sulba Sutra geometry, and Bhaskaracharya's Lilavati.",
      "notes": [
        "Ancient India gifted the world the decimal place-value notation and zero (Shunya) as a number, formalized with arithmetic rules by Brahmagupta (628 CE).",
        "The Sulba Sutras (c. 800–500 BCE) presented geometric constructions, right-triangle relationships, and approximations for square root of 2.",
        "Bhaskaracharya's Lilavati used poetic riddles about bees, lotuses, and travelers to make arithmetic and algebra joyful for young learners."
      ],
      "quiz": [
        {
          "question": "Who gave systematic arithmetic rules for zero and negative numbers in Brahmasphutasiddhanta (628 CE)?",
          "options": ["Brahmagupta", "Panini", "Sushruta", "Kalidasa"],
          "correct": 0,
          "explanation": "Brahmagupta articulated rules for operations involving zero (shunya) and negative numbers."
        },
        {
          "question": "Which ancient texts contain geometric rules for fire-altar construction and right triangles?",
          "options": ["Sulba Sutras", "Yoga Sutras", "Arthashastra", "Kamasutra"],
          "correct": 0,
          "explanation": "Baudhayana and Apastamba Sulba Sutras are classic early Indian texts on geometry."
        },
        {
          "question": "Who wrote the famous poetic mathematics textbook 'Lilavati'?",
          "options": ["Bhaskaracharya (Bhaskara II)", "Madhava", "Charaka", "Nagarjuna"],
          "correct": 0,
          "explanation": "Bhaskaracharya wrote Lilavati in the 12th century CE as the first volume of Siddhanta Shiromani."
        }
      ]
    },
    {
      "id": "astronomy",
      "title": "Astronomy",
      "sanskrit": "खगोलशास्त्रम् एवं ज्योतिषम्",
      "badge": "Cosmic Observation",
      "image": "assets/mathematics-astronomy.svg",
      "summary": "Explore Jyotisha, Aryabhata's Earth rotation theory, eclipse calculations, and lunar-solar calendars.",
      "notes": [
        "Jyotisha (the science of celestial bodies and timekeeping) helped Gurukula scholars track solstices, seasons, and agricultural cycles.",
        "In 499 CE, Aryabhata proposed in the Aryabhatiya that Earth rotates on its axis, causing the apparent westward motion of stars, and explained solar/lunar eclipses through shadows rather than mythology.",
        "Observatories used gnomons (Shanku), water clocks (Ghatika Yantra), and armillary spheres to measure time and angles."
      ],
      "quiz": [
        {
          "question": "In Aryabhatiya (499 CE), how did Aryabhata explain the apparent daily movement of stars?",
          "options": ["Stars float on ocean currents", "Earth rotates on its own axis", "Wind pushes the sky", "Mountains block sunlight"],
          "correct": 1,
          "explanation": "Aryabhata compared Earth's rotation to a person in a moving boat seeing stationary trees move backward."
        },
        {
          "question": "What instrument called 'Shanku' was used in ancient Indian astronomy?",
          "options": ["A vertical gnomon stick for measuring shadows and time", "A magnetic compass", "A telescope lens", "A steam engine"],
          "correct": 0,
          "explanation": "A Shanku (gnomon) measured shadow length and direction to determine solar time, latitude, and solstices."
        },
        {
          "question": "How did Aryabhata scientifically explain lunar and solar eclipses?",
          "options": ["As shadows cast by Earth and Moon", "As clouds hiding the Sun", "As volcano smoke", "As ocean tides"],
          "correct": 0,
          "explanation": "Aryabhata calculated eclipses geometrically using the shadows of Earth and the Moon."
        }
      ]
    },
    {
      "id": "history",
      "title": "Indian History and Culture",
      "sanskrit": "भारतीय इतिहासः संस्कृतिश्च",
      "badge": "Heritage & Values",
      "image": "assets/gurukula-hero.svg",
      "summary": "Trace India's educational heritage from forest ashramas to Takshashila, Nalanda, and living cultural arts.",
      "notes": [
        "Indian educational culture evolved from intimate forest Gurukuls into great international centres of higher scholarship such as Takshashila, Nalanda, and Vikramashila.",
        "Cultural values emphasized 'Vasudhaiva Kutumbakam' (the world is one family), hospitality (Atithi Devo Bhava), ecological reverence, and classical arts (Sangita, Natya, Shilpa).",
        "Preserving India's cultural roots helps modern students connect technological progress with ethical depth and civic harmony."
      ],
      "quiz": [
        {
          "question": "Which ancient centre of learning housed the famous three-building library 'Dharmaganja'?",
          "options": ["Nalanda Mahavihara", "Hampi", "Mohenjo-daro", "Lothal"],
          "correct": 0,
          "explanation": "Nalanda's Dharmaganja library included Ratnasagara, Ratnodadhi, and Ratnaranjaka."
        },
        {
          "question": "What does the Upanishadic cultural ideal 'Vasudhaiva Kutumbakam' mean?",
          "options": ["Knowledge is power", "The entire world is one family", "Victory through strength", "Silence is gold"],
          "correct": 1,
          "explanation": "Vasudhaiva Kutumbakam (from Maha Upanishad) teaches universal kinship and harmony."
        },
        {
          "question": "Which ancient scholar of Arthashastra is closely associated with Takshashila?",
          "options": ["Chanakya (Kautilya)", "Tansen", "Kabir", "Ramanujan"],
          "correct": 0,
          "explanation": "Chanakya (Kautilya) taught and studied at Takshashila and authored the Arthashastra."
        }
      ]
    }
  ],
  "sanskritVowels": [
    { "char": "अ", "translit": "a", "sound": "u in cup" },
    { "char": "आ", "translit": "ā", "sound": "a in father" },
    { "char": "इ", "translit": "i", "sound": "i in sit" },
    { "char": "ई", "translit": "ī", "sound": "ee in see" },
    { "char": "उ", "translit": "u", "sound": "u in put" },
    { "char": "ऊ", "translit": "ū", "sound": "oo in food" },
    { "char": "ऋ", "translit": "ṛ", "sound": "ri in rhythm" },
    { "char": "ए", "translit": "e", "sound": "a in cake" },
    { "char": "ऐ", "translit": "ai", "sound": "ai in aisle" },
    { "char": "ओ", "translit": "o", "sound": "o in go" },
    { "char": "औ", "translit": "au", "sound": "ow in cow" },
    { "char": "अं", "translit": "aṃ", "sound": "um nasal" }
  ],
  "sanskritConsonants": [
    { "char": "क", "translit": "ka", "group": "Guttural (Kantha)" },
    { "char": "ख", "translit": "kha", "group": "Guttural" },
    { "char": "ग", "translit": "ga", "group": "Guttural" },
    { "char": "च", "translit": "ca", "group": "Palatal (Talu)" },
    { "char": "ज", "translit": "ja", "group": "Palatal" },
    { "char": "ट", "translit": "ṭa", "group": "Retroflex (Murdha)" },
    { "char": "त", "translit": "ta", "group": "Dental (Danta)" },
    { "char": "द", "translit": "da", "group": "Dental" },
    { "char": "न", "translit": "na", "group": "Dental" },
    { "char": "प", "translit": "pa", "group": "Labial (Oshtha)" },
    { "char": "म", "translit": "ma", "group": "Labial" },
    { "char": "य", "translit": "ya", "group": "Semivowel" },
    { "char": "र", "translit": "ra", "group": "Semivowel" },
    { "char": "ल", "translit": "la", "group": "Semivowel" },
    { "char": "व", "translit": "va", "group": "Semivowel" },
    { "char": "स", "translit": "sa", "group": "Sibilant" }
  ],
  "sanskritWords": [
    { "sanskrit": "गुरुः", "translit": "Guruḥ", "english": "Teacher / Spiritual Guide", "kannada": "ಗುರು / ಶಿಕ್ಷಕ" },
    { "sanskrit": "शिष्यः", "translit": "Śiṣyaḥ", "english": "Student / Disciple", "kannada": "ಶಿಷ್ಯ / ವಿದ್ಯಾರ್ಥಿ" },
    { "sanskrit": "विद्या", "translit": "Vidyā", "english": "Knowledge / Wisdom", "kannada": "ವಿದ್ಯೆ / ಜ್ಞಾನ" },
    { "sanskrit": "सत्यम्", "translit": "Satyam", "english": "Truth", "kannada": "ಸತ್ಯ" },
    { "sanskrit": "धर्मः", "translit": "Dharmaḥ", "english": "Righteousness / Duty", "kannada": "ಧರ್ಮ / ಕರ್ತವ್ಯ" },
    { "sanskrit": "प्रकृतिः", "translit": "Prakṛtiḥ", "english": "Nature", "kannada": "ಪ್ರಕೃತಿ" },
    { "sanskrit": "पुस्तकम्", "translit": "Pustakam", "english": "Book", "kannada": "ಪುಸ್ತಕ" },
    { "sanskrit": "शान्तिः", "translit": "Śāntiḥ", "english": "Peace", "kannada": "ಶಾಂತಿ" },
    { "sanskrit": "वृक्षः", "translit": "Vṛkṣaḥ", "english": "Tree", "kannada": "ಮರ / ವೃಕ್ಷ" },
    { "sanskrit": "जलम्", "translit": "Jalam", "english": "Water", "kannada": "ನೀರು / ಜಲ" }
  ],
  "sanskritSentences": [
    {
      "sanskrit": "नमस्ते। मम नाम आरवः अस्ति।",
      "translit": "Namaste. Mama nāma Āravaḥ asti.",
      "english": "Hello! My name is Aarav.",
      "kannada": "ನಮಸ್ಕಾರ. ನನ್ನ ಹೆಸರು ಆರವ್."
    },
    {
      "sanskrit": "अहं गुरुकुले पठामि।",
      "translit": "Ahaṃ gurukule paṭhāmi.",
      "english": "I study in the Gurukula.",
      "kannada": "ನಾನು ಗುರುಕುಲದಲ್ಲಿ ಓದುತ್ತೇನೆ."
    },
    {
      "sanskrit": "विद्या ददाति विनयम्।",
      "translit": "Vidyā dadāti vinayam.",
      "english": "Knowledge bestows humility.",
      "kannada": "ವಿದ್ಯೆಯು ವಿನಯವನ್ನು ನೀಡುತ್ತದೆ."
    },
    {
      "sanskrit": "सत्यं वद धर्मं चर।",
      "translit": "Satyaṃ vada dharmaṃ cara.",
      "english": "Speak the truth and practice righteousness.",
      "kannada": "ಸತ್ಯವನ್ನು ಮಾತನಾಡು, ಧರ್ಮವನ್ನು ಆಚರಿಸು."
    }
  ],
  "shlokas": [
    {
      "title": "Education That Liberates",
      "sanskrit": "सा विद्या या विमुक्तये ।",
      "translit": "Sā vidyā yā vimuktaye.",
      "english": "True knowledge is that which liberates (the mind from ignorance and narrowness).",
      "kannada": "ಯಾವುದು ಅಜ್ಞಾನದಿಂದ ಮುಕ್ತಿಯನ್ನು ನೀಡುತ್ತದೆಯೋ ಅದೇ ನಿಜವಾದ ವಿದ್ಯೆ.",
      "lesson": "Education should not merely help us earn a living; it should broaden empathy, clear thinking, and inner freedom."
    },
    {
      "title": "Humility Through Learning",
      "sanskrit": "विद्या ददाति विनयं विनयाद् याति पात्रताम् ।",
      "translit": "Vidyā dadāti vinayaṃ vinayād yāti pātratām.",
      "english": "Knowledge gives humility; from humility comes worthiness and character.",
      "kannada": "ವಿದ್ಯೆಯು ವಿನಯವನ್ನು ಕೊಡುತ್ತದೆ; ವಿನಯದಿಂದ ಯೋಗ್ಯತೆ ಬರುತ್ತದೆ.",
      "lesson": "The more deeply a student learns, the gentler, more respectful, and more responsible they become."
    },
    {
      "title": "From Darkness to Light",
      "sanskrit": "असतो मा सद्गमय । तमसो मा ज्योतिर्गमय ।",
      "translit": "Asato mā sadgamaya. Tamaso mā jyotirgamaya.",
      "english": "Lead us from untruth to truth. Lead us from darkness to light.",
      "kannada": "ನಮ್ಮನ್ನು ಅಸತ್ಯದಿಂದ ಸತ್ಯದತ್ತ, ಕತ್ತಲೆಯಿಂದ ಬೆಳಕಿನತ್ತ ಕರೆದೊಯ್ಯಿರಿ.",
      "lesson": "Learning is an ongoing inner journey toward clarity, honesty, and enlightenment."
    },
    {
      "title": "Harmony Between Teacher and Student",
      "sanskrit": "सह नाववतु । सह नौ भुनक्तु । सह वीर्यं करवावहै ।",
      "translit": "Saha nāvavatu. Saha nau bhunaktu. Saha vīryaṃ karavāvahai.",
      "english": "May we both (teacher and student) be protected together, nourished together, and work together with great energy.",
      "kannada": "ಗುರು ಮತ್ತು ಶಿಷ್ಯರು ಒಟ್ಟಾಗಿ ರಕ್ಷಿಸಲ್ಪಡಲಿ, ಒಟ್ಟಾಗಿ ಪೋಷಿಸಲ್ಪಡಲಿ ಮತ್ತು ಉತ್ಸಾಹದಿಂದ ಒಟ್ಟಾಗಿ ಶ್ರಮಿಸೋಣ.",
      "lesson": "True education thrives in mutual trust, collaboration, and shared enthusiasm."
    }
  ],
  "routineItems": [
    { "id": "wakeup", "time": "05:00 AM", "title": "Wake Up (Brahma Muhurta)", "desc": "Rise early with a calm, fresh mind before sunrise.", "points": 10 },
    { "id": "yoga", "time": "05:30 AM", "title": "Yoga & Surya Namaskar", "desc": "Stretch, strengthen posture, and awaken bodily vitality.", "points": 15 },
    { "id": "meditation", "time": "06:15 AM", "title": "Meditation & Pranayama", "desc": "10 minutes of mindful breathing and silent focus.", "points": 15 },
    { "id": "prayer", "time": "06:45 AM", "title": "Morning Prayer & Shloka", "desc": "Express gratitude and chant the Shloka of the Day.", "points": 10 },
    { "id": "study", "time": "08:00 AM", "title": "Core Gurukula Study", "desc": "Focused learning in Vedas, Sanskrit, Math, or Science.", "points": 20 },
    { "id": "practical", "time": "02:30 PM", "title": "Practical Life Activities", "desc": "Gardening, eco-care, cooking, craft, or ashram seva.", "points": 15 },
    { "id": "sports", "time": "04:30 PM", "title": "Outdoor Sports & Games", "desc": "Team play, archery focus, or physical endurance.", "points": 15 },
    { "id": "selfstudy", "time": "07:30 PM", "title": "Evening Self-Study (Swadhyaya)", "desc": "Revise notes, reflect on lessons, and prepare for rest.", "points": 15 }
  ],
  "lifeSkills": [
    { "id": "gardening", "title": "Gardening & Ecology", "sanskrit": "वृक्षायुर्वेदः", "desc": "Planting medicinal herbs, composting, saving water, and caring for soil biodiversity.", "tip": "Grow a tulsi or mint pot and track its growth for 2 weeks." },
    { "id": "cooking", "title": "Satvik Cooking & Nutrition", "sanskrit": "पाकशास्त्रम्", "desc": "Preparing wholesome seasonal meals with gratitude, cleanliness, and zero food waste.", "tip": "Prepare a simple fruit or millet dish with balanced spices." },
    { "id": "music", "title": "Classical Music & Chanting", "sanskrit": "सङ्गीतम्", "desc": "Training breath, rhythm (Tala), and melody (Raga) to harmonize emotion and memory.", "tip": "Practise rhythmic vocal chanting for 10 minutes daily." },
    { "id": "art", "title": "Art, Crafts & Calligraphy", "sanskrit": "शिल्पकला", "desc": "Mandala geometry, clay modeling, natural dyeing, and palm-leaf aesthetic design.", "tip": "Draw a symmetrical lotus mandala using a compass." },
    { "id": "teamwork", "title": "Teamwork & Seva", "sanskrit": "सहयोगः एवं सेवा", "desc": "Shared ashram stewardship where every student contributes fairly without ego.", "tip": "Organize a collaborative study or clean-up activity with peers." },
    { "id": "discipline", "title": "Discipline & Moral Values", "sanskrit": "सदाचारः एवं संयमः", "desc": "Truthfulness (Satya), kindness (Ahimsa), punctuality, and self-restraint.", "tip": "Keep a 5-minute gratitude and honesty journal before sleep." }
  ],
  "libraryItems": [
    {
      "id": "lib-1",
      "title": "Taittiriya Upanishad — Shikshavalli Convocation",
      "category": "Books",
      "author": "Vedic Tradition",
      "summary": "The famous graduation address from Guru to Shishya emphasizing truth, duty, gratitude to parents and teachers, and lifelong study.",
      "content": "In Shikshavalli (Chapter 1, Section 11), the teacher imparts practical ethics to the departing student: 'Speak the truth (Satyam vada). Practice righteousness (Dharmam chara). Never neglect self-study (Swadhyaya). Treat your mother, father, teacher, and guest with reverence. Give with grace, humility, and empathy.'"
    },
    {
      "id": "lib-2",
      "title": "Satyakama Jabala — The Courage of Truthfulness",
      "category": "Stories",
      "author": "Chandogya Upanishad",
      "summary": "A young seeker approaches Sage Gautama Haridrumata and is accepted purely because of his fearless honesty.",
      "content": "When young Satyakama asked Sage Gautama to accept him as a student, the sage asked about his lineage. Satyakama truthfully repeated his mother's humble words without hiding anything. Impressed by his unwavering honesty, Gautama declared: 'Only a true seeker speaks the unvarnished truth!' and initiated him into the Gurukula."
    },
    {
      "id": "lib-3",
      "title": "Nachiketa and the Spirit of Inquiry",
      "category": "Stories",
      "author": "Katha Upanishad",
      "summary": "Young Nachiketa refuses material wealth in pursuit of enduring wisdom about life, purpose, and inner peace.",
      "content": "Offered vast kingdoms, gold, and pleasures, young Nachiketa remained steadfast in his curiosity about what lies beyond fleeting material things. His dialogue teaches modern learners the courage to ask deep questions and prioritize lasting wisdom over superficial distractions."
    },
    {
      "id": "lib-4",
      "title": "Panchatantra: Wisdom Through Fables",
      "category": "Stories",
      "author": "Vishnu Sharma",
      "summary": "Classic animal fables written to teach young princes practical statecraft, friendship, critical thinking, and caution.",
      "content": "Composed by Pandit Vishnu Sharma to educate hesitant young learners, the Panchatantra turns ethics, strategy, and human psychology into memorable stories of clever jackals, loyal friends, and wise decisions."
    },
    {
      "id": "lib-5",
      "title": "Introduction to Ayurveda Dinacharya",
      "category": "Notes",
      "author": "Gurukula Health Wing",
      "summary": "Beginner-friendly study notes on waking at Brahma Muhurta, hydration, tongue cleansing, yoga, and mindful eating.",
      "content": "Ayurvedic Dinacharya aligns human biology with natural daylight cycles: waking early, drinking warm water, practising gentle Surya Namaskar and Pranayama, eating freshly cooked meals at regular hours, and resting early without digital strain."
    },
    {
      "id": "lib-6",
      "title": "Beginner's Guide to Sanskrit Subhashitas",
      "category": "Sanskrit",
      "author": "Bhasha Vibhaga",
      "summary": "Curated two-line Sanskrit aphorisms with word-by-word meanings in English and Kannada.",
      "content": "Subhashitas ('well-spoken gems') compress ethical and practical wisdom into poetic couplets. Example: 'Alasyam hi manushyanam sharirastho mahan ripuh' — Laziness residing in one's own body is humanity's greatest enemy; steady effort is our truest friend."
    }
  ]
};

async function loadGurukulaData() {
  if (window.__GURUKULA_CACHE__) return window.__GURUKULA_CACHE__;

  try {
    const res = await fetch('data/gurukula-data.json');
    if (res.ok) {
      const json = await res.json();
      window.__GURUKULA_CACHE__ = json;
      return json;
    }
  } catch (_) {
    // Fallback used automatically when opened directly via file://
  }

  if (window.GURUKULA_FALLBACK_DATA) {
    window.__GURUKULA_CACHE__ = window.GURUKULA_FALLBACK_DATA;
    return window.GURUKULA_FALLBACK_DATA;
  }
  throw new Error('Unable to load Gurukula dataset.');
}
