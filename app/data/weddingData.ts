export type LangMode = "both" | "hi" | "en";

export type EventIconType =
  | "urdi"
  | "mehendi"
  | "mandap"
  | "matmangra"
  | "satyanarayan"
  | "haldi"
  | "sangeet"
  | "pritibhoj"
  | "vivah"
  | "vidai";

export interface WeddingEvent {
  id: string;
  dateGroup: string;
  dateGroupLabelHi: string;
  dateGroupLabelEn: string;
  titleHi: string;
  titleEn: string;
  dayDateHi: string;
  dayDateEn: string;
  timeHi: string;
  timeEn: string;
  descriptionHi: string;
  descriptionEn: string;
  icon: EventIconType;
  theme: "ivory" | "maroon";
  featured?: boolean;
  noteHi?: string;
  noteEn?: string;
}

export const WEDDING_DATE_ISO = "2027-01-19T19:00:00+05:30";

export const COUPLE = {
  monogram: "SV",
  eventTitleHi: "शुभ विवाह",
  eventTitleEn: "Shubh Vivah",
  eventSubtitleEn: "Auspicious Wedding Ceremony",
  dateHi: "मंगलवार, ता. 19/01/2027",
  dateEn: "Tuesday, 19 January 2027",
  cityHi: "वापी, गुजरात",
  cityEn: "Vapi, Gujarat",
  groom: {
    prefixHi: "चि.",
    nameHi: "सिद्धार्थ सिंह",
    nicknameHi: "(काऊ)",
    prefixEn: "Chi.",
    nameEn: "Siddharth Singh",
    nicknameEn: "(Kau)",
    relationHi: "सुपुत्र",
    relationEn: "Son of",
    parentsHi: "स्व. सन्तोष सिंह एवं रेनु सन्तोष सिंह",
    parentsEn: "Late Santosh Singh & Renu Santosh Singh",
    nativeLabelHi: "मूल निवासी",
    nativeLabelEn: "Native Place",
    nativeHi: "ग्राम. रामपुर उसरा, पो. बसौली, जि. जौनपुर (उ.प्र.)",
    nativeEn: "Village Rampur Usra, Post Basauli, Dist. Jaunpur (Uttar Pradesh)",
    residenceLabelHi: "हाल निवासी",
    residenceLabelEn: "Residence",
    residenceHi:
      "अरिहंत प्रेस्टिज, B-908, कचीगाम रोड, साई बाबा मंदिर के बाजुमे, वापी, जि. वलसाड, (गुजरात)",
    residenceEn:
      "Arihant Prestige, B-908, Kachigam Road, Next to Sai Baba Temple, Vapi, Dist. Valsad (Gujarat)",
  },
  bride: {
    prefixHi: "आयु.",
    nameHi: "वर्तिका सिंह",
    nicknameHi: "(खुशी)",
    prefixEn: "Ayu.",
    nameEn: "Vartika Singh",
    nicknameEn: "(Khushi)",
    relationHi: "सुपुत्री",
    relationEn: "Daughter of",
    parentsHi: "श्री राजेश सिंह एवं श्रीमती बबीता सिंह",
    parentsEn: "Shri Rajesh Singh & Smt. Babita Singh",
    residenceLabelHi: "निवासी",
    residenceLabelEn: "Residence",
    residenceHi: "फ्लेट नं. सी - ५ फेस, प्रमुख विहार, सिलवासा, दादरा नगर हवेली",
    residenceEn:
      "Flat No. C-5 Phase, Pramukh Vihar, Silvassa, Dadra & Nagar Haveli",
  },
};

export const INVOCATIONS = {
  ganeshaHi: "|| श्री गणेशाय नमः ||",
  ganeshaEn: "|| Shri Ganeshaya Namah ||",
  vishnuShlokaHi: [
    "मंगलम् भगवान विष्णु, मंगलम् गरुणध्वजः ।",
    "मंगलम् पुण्डरी काक्षः मंगलाय तनो हरी ।।",
  ],
  vishnuShlokaEn:
    "Mangalam Bhagwan Vishnu, Mangalam Garunadhwajah, Mangalam Pundarikakshah, Mangalaya Tano Hari.",
  vishnuMeaning:
    "May Lord Vishnu, the lotus-eyed one who rides Garuda, bestow auspiciousness and blessings upon all.",
  ganeshaShlokaHi: [
    "वक्रतुंड महाकाय, सूर्यकोटि समप्रभः ।",
    "निर्विघ्नं कुरुमेदेव, सर्व कार्येषु सर्वदा ।।",
  ],
  ganeshaShlokaEn:
    "Vakratunda Mahakaya, Suryakoti Samaprabha, Nirvighnam Kurume Deva, Sarva Karyeshu Sarvada.",
  ganeshaMeaning:
    "O Lord Ganesha, radiant like a million suns, please remove all obstacles from our endeavors always.",
};

export const INVITATION_MESSAGE = {
  salutationHi: "परम स्नेही स्वजन,",
  salutationEn: "Dearly beloved family and friends,",
  graceHi: "चौरा माई ओडणा माँ की असीम अनुकम्पा से मेरे सुपुत्र",
  graceEn:
    "By the immense grace of Chora Mai Odna Maa, we joyously announce the wedding of my beloved son",
  ceremonyTitleHi: "|| शुभ पाणिग्रहण संस्कार ||",
  ceremonyTitleEn: "|| Auspicious Panigrahan Sanskar ||",
  ceremonyBodyHi:
    "के मांगलिक बेला पर पधारकर अपने स्नेहाशीर्वाद की मृदुल ज्योत्सना से नव दम्पति के भावी जीवन को ज्योतिर्मय कर हमें अनुग्रहीत करें ।",
  ceremonyBodyEn:
    "We cordially invite you to grace this auspicious occasion with your presence and bless the newlywed couple with your love and warm wishes for a bright and joyous future.",
};

export const DATE_FILTERS = [
  { id: "all", labelHi: "सभी कार्यक्रम", labelEn: "All Events" },
  { id: "2027-01-15", labelHi: "15 जन.", labelEn: "15 Jan" },
  { id: "2027-01-17", labelHi: "17 जन.", labelEn: "17 Jan" },
  { id: "2027-01-18", labelHi: "18 जन.", labelEn: "18 Jan" },
  { id: "2027-01-19", labelHi: "19 जन.", labelEn: "19 Jan" },
  { id: "2027-01-20", labelHi: "विदाई", labelEn: "Vidai" },
];

export const WEDDING_EVENTS: WeddingEvent[] = [
  {
    id: "urdi-pujan",
    dateGroup: "2027-01-15",
    dateGroupLabelHi: "शुक्रवार, 15 जनवरी 2027",
    dateGroupLabelEn: "Friday, 15 January 2027",
    titleHi: "उरदी पुजन",
    titleEn: "Urdi Pujan",
    dayDateHi: "शुक्रवार दि. 15/01/2027",
    dayDateEn: "Friday, 15 Jan 2027",
    timeHi: "दोपहर 2.00 बजे",
    timeEn: "02:00 PM",
    descriptionHi: "कुलदेवी एवं पूर्वजों के आशीर्वाद के साथ मांगलिक कार्यों का शुभारम्भ।",
    descriptionEn:
      "Sacred ceremonial inauguration of the wedding festivities with ancestral blessings.",
    icon: "urdi",
    theme: "ivory",
  },
  {
    id: "mehendi",
    dateGroup: "2027-01-17",
    dateGroupLabelHi: "रविवार, 17 जनवरी 2027",
    dateGroupLabelEn: "Sunday, 17 January 2027",
    titleHi: "मेहन्दी",
    titleEn: "Mehendi",
    dayDateHi: "रविवार दि. 17/01/2027",
    dayDateEn: "Sunday, 17 Jan 2027",
    timeHi: "दोपहर 03.00 बजे",
    timeEn: "03:00 PM",
    descriptionHi: "लोकगीतों और हँसी-खुशी के संग प्रेम के गहरे रंग।",
    descriptionEn:
      "An afternoon adorned with intricate henna patterns, folk melodies, and joy.",
    icon: "mehendi",
    theme: "maroon",
  },
  {
    id: "mandap-muhurat",
    dateGroup: "2027-01-18",
    dateGroupLabelHi: "सोमवार, 18 जनवरी 2027",
    dateGroupLabelEn: "Monday, 18 January 2027",
    titleHi: "मन्डप मुहुर्त",
    titleEn: "Mandap Muhurat",
    dayDateHi: "सोमवार दि. 18/01/2027",
    dayDateEn: "Monday, 18 Jan 2027",
    timeHi: "सुबह 10.00 बजे",
    timeEn: "10:00 AM",
    descriptionHi: "वैदिक मंत्रोच्चार के मध्य पावन मन्डप की स्थापना।",
    descriptionEn:
      "Consecration of the sacred wedding canopy amid Vedic chants and prayers.",
    icon: "mandap",
    theme: "ivory",
  },
  {
    id: "matmangra",
    dateGroup: "2027-01-18",
    dateGroupLabelHi: "सोमवार, 18 जनवरी 2027",
    dateGroupLabelEn: "Monday, 18 January 2027",
    titleHi: "मटमंगरा",
    titleEn: "Matmangra",
    dayDateHi: "सोमवार दि. 18/01/2027",
    dayDateEn: "Monday, 18 Jan 2027",
    timeHi: "दोपहर 10.30 बजे",
    timeEn: "10:30 AM",
    descriptionHi: "धरती माता के पूजन और मंगल गीतों की पारंपरिक रस्म।",
    descriptionEn:
      "Traditional sacred earth ritual accompanied by auspicious family songs.",
    icon: "matmangra",
    theme: "maroon",
  },
  {
    id: "satyanarayan-puja",
    dateGroup: "2027-01-18",
    dateGroupLabelHi: "सोमवार, 18 जनवरी 2027",
    dateGroupLabelEn: "Monday, 18 January 2027",
    titleHi: "सत्यनारायण पुजा",
    titleEn: "Satyanarayan Puja",
    dayDateHi: "सोमवार दि. 18/01/2027",
    dayDateEn: "Monday, 18 Jan 2027",
    timeHi: "सुबह 11.00 बजे",
    timeEn: "11:00 AM",
    descriptionHi: "सुख, समृद्धि और शुभता हेतु भगवान सत्यनारायण की कथा एवं आरती।",
    descriptionEn:
      "Sacred prayers and katha seeking Lord Vishnu's blessings for harmony and prosperity.",
    icon: "satyanarayan",
    theme: "ivory",
  },
  {
    id: "shubh-haldi",
    dateGroup: "2027-01-18",
    dateGroupLabelHi: "सोमवार, 18 जनवरी 2027",
    dateGroupLabelEn: "Monday, 18 January 2027",
    titleHi: "शुभ हल्दी",
    titleEn: "Shubh Haldi",
    dayDateHi: "सोमवार दि. 18/01/2027",
    dayDateEn: "Monday, 18 Jan 2027",
    timeHi: "दोपहर 01.00 बजे",
    timeEn: "01:00 PM",
    descriptionHi: "गेंदे के फूलों और सुनहरी हल्दी के साथ मंगल स्नान की पावन बेला।",
    descriptionEn:
      "A radiant celebration of golden turmeric, marigold blossoms, and heartfelt blessings.",
    icon: "haldi",
    theme: "maroon",
  },
  {
    id: "sangeet-sandhya",
    dateGroup: "2027-01-18",
    dateGroupLabelHi: "सोमवार, 18 जनवरी 2027",
    dateGroupLabelEn: "Monday, 18 January 2027",
    titleHi: "संगीत संध्या",
    titleEn: "Sangeet Sandhya",
    dayDateHi: "सोमवार दि. 18/01/2027",
    dayDateEn: "Monday, 18 Jan 2027",
    timeHi: "शाम 07.00 बजे",
    timeEn: "07:00 PM",
    descriptionHi: "ढोलक की थाप, नृत्य और सुरमयी गीतों से सजी उत्सव की संध्या।",
    descriptionEn:
      "An enchanting evening of music, dance, dholak rhythms, and family revelry.",
    icon: "sangeet",
    theme: "ivory",
  },
  {
    id: "pritibhoj",
    dateGroup: "2027-01-18",
    dateGroupLabelHi: "सोमवार, 18 जनवरी 2027",
    dateGroupLabelEn: "Monday, 18 January 2027",
    titleHi: "प्रितीभोज",
    titleEn: "Pritibhoj (Dinner)",
    dayDateHi: "सोमवार दि. 18/01/2027",
    dayDateEn: "Monday, 18 Jan 2027",
    timeHi: "शाम 07.00 बजे",
    timeEn: "07:00 PM",
    descriptionHi: "परिवार एवं स्नेही जनों के सम्मान में राजसी स्वरुचि भोज।",
    descriptionEn:
      "A celebratory royal dinner feast hosted in honor of our cherished guests.",
    icon: "pritibhoj",
    theme: "maroon",
  },
  {
    id: "shubh-vivah",
    dateGroup: "2027-01-19",
    dateGroupLabelHi: "मंगलवार, 19 जनवरी 2027",
    dateGroupLabelEn: "Tuesday, 19 January 2027",
    titleHi: "शुभ विवाह",
    titleEn: "Shubh Vivah (Wedding)",
    dayDateHi: "मंगलवार दि. 19/01/2027",
    dayDateEn: "Tuesday, 19 Jan 2027",
    timeHi: "शाम 07.00 बजे",
    timeEn: "07:00 PM",
    descriptionHi: "वरमाला, सात फेरे एवं पाणिग्रहण संस्कार की परम पावन बेला।",
    descriptionEn:
      "The sacred union of Siddharth & Vartika with varmala, pheras, and eternal vows.",
    icon: "vivah",
    theme: "maroon",
    featured: true,
  },
  {
    id: "kanya-vidai",
    dateGroup: "2027-01-20",
    dateGroupLabelHi: "बुधवार, 20 जनवरी 2027",
    dateGroupLabelEn: "Wednesday, 20 January 2027",
    titleHi: "कन्या विदाई",
    titleEn: "Kanya Vidai",
    dayDateHi: "बुधवार दि. 20/01/2027*",
    dayDateEn: "Wednesday, 20 Jan 2027*",
    timeHi: "प्रातः",
    timeEn: "Morning",
    descriptionHi: "स्नेह, आशीर्वाद और नम आँखों के साथ नववधू का शुभ प्रस्थान।",
    descriptionEn:
      "A heartfelt farewell filled with blessings and love as a new journey begins.",
    icon: "vidai",
    theme: "ivory",
    noteHi: "*मुद्रित पत्रिका में तिथि 20/02/2026 अंकित है (संभवतः 20/01/2027)।",
    noteEn:
      "*Printed card lists 20/02/2026 (appears to be a typo for 20/01/2027, Wednesday).",
  },
];

export const DARSHANABHILASHI = [
  { hi: "श्री विरभान सिंह", en: "Shri Virbhan Singh" },
  { hi: "श्री मृन्त्युन्जय सिंह", en: "Shri Mrityunjay Singh" },
  { hi: "श्री लल्लन सिंह", en: "Shri Lallan Singh" },
  { hi: "श्री लालमनि सिंह", en: "Shri Lalmani Singh" },
  { hi: "श्री राजमहल सिंह", en: "Shri Rajmahal Singh" },
  { hi: "श्री चिन्ता सिंह", en: "Shri Chinta Singh" },
  { hi: "श्री प्रदिप सिंह", en: "Shri Pradip Singh" },
  { hi: "श्री हरिद्वार सिंह", en: "Shri Haridwar Singh" },
  { hi: "श्री दिलीप सिंह", en: "Shri Dilip Singh" },
  { hi: "श्री संजय सिंह", en: "Shri Sanjay Singh" },
  { hi: "श्री भरत सिंह", en: "Shri Bharat Singh" },
  { hi: "श्री कुवंर सिंह", en: "Shri Kunwar Singh" },
  { hi: "श्री पार्थ सिंह", en: "Shri Parth Singh" },
  { hi: "श्री कार्तिक सिंह (अरमान)", en: "Shri Kartik Singh (Armaan)" },
];

export const VINIT = {
  titleHi: "विनीत",
  titleEn: "Cordially Invited By",
  mainHi: "श्री शैलेष सिंह (पिन्टु) एवं समस्त राजपुत परिवार",
  mainEn: "Shri Shailesh Singh (Pintu) & The Entire Rajput Family",
  senderLabelHi: "प्रेषक",
  senderLabelEn: "From",
  senderHi: "रेनु सन्तोष सिंह (पति स्व. सन्तोष सिंह)",
  senderEn: "Renu Santosh Singh (W/o Late Santosh Singh)",
};

export const BAL_AGRAH = {
  titleHi: "बाल आग्रह",
  titleEn: "Bal Agrah · Kids' Special Invitation",
  verseHi: [
    "सजेगी महफिल, गूंजेगी शहनाई,",
    "भैया की शादी में जरुर देना बधाई ।",
  ],
  verseEn:
    "The stage will be set and the shehnai will play, please do come to wish our brother on his wedding day!",
  kidsHi: ["खुशी", "हर्ष", "प्राची", "अरमान"],
  kidsEn: ["Khushi", "Harsh", "Prachi", "Armaan"],
};

export const VENUE = {
  nameHi: "अरिहंत प्रेस्टिज",
  nameEn: "Arihant Prestige",
  addressHi:
    "अरिहंत प्रेस्टिज, B-908, कचीगाम रोड, साई बाबा मंदिर के बाजुमे, वापी, जि. वलसाड, (गुजरात).",
  addressEn:
    "Arihant Prestige, B-908, Kachigam Road, Next to Sai Baba Temple, Vapi, Dist. Valsad, Gujarat.",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Arihant+Prestige+Kachigam+Road+Vapi+Valsad+Gujarat",
  contacts: [
    { label: "Family Contact 1", labelHi: "संपर्क 1", display: "+91 95585 03359", tel: "+919558503359" },
    { label: "Family Contact 2", labelHi: "संपर्क 2", display: "+91 74330 57158", tel: "+917433057158" },
    { label: "Family Contact 3", labelHi: "संपर्क 3", display: "+91 99984 24146", tel: "+919998424146" },
  ],
};
