// Wirid — compilation of du'a after the obligatory prayer, in three lengths.
// Each step is either a reference [category, "exact title", count, "note"]
// or an inline object {title, ar, tr, en, src, count, note}.
const TASBIH = [
 {title:"Subḥānallāh", ar:"سُبْحَانَ اللَّهِ", tr:"Subḥānallāh", en:"Glory be to Allah.", src:"Ṣaḥīḥ Muslim 597", count:33},
 {title:"Alḥamdulillāh", ar:"الْحَمْدُ لِلَّهِ", tr:"Alḥamdu lillāh", en:"All praise is for Allah.", src:"Ṣaḥīḥ Muslim 597", count:33},
 {title:"Allāhu Akbar", ar:"اللَّهُ أَكْبَرُ", tr:"Allāhu akbar", en:"Allah is the Greatest.", src:"Ṣaḥīḥ Muslim 597", count:33},
 {title:"Completing the hundred", ar:"لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
  tr:"Lā ilāha illallāhu waḥdahu lā sharīka lah, lahul-mulku wa lahul-ḥamd, wa huwa 'alā kulli shay'in qadīr",
  en:"None has the right to be worshipped but Allah alone, without partner; His is the dominion and His is the praise, and He is over all things capable.",
  src:"Ṣaḥīḥ Muslim 597", count:1, note:"Whoever completes the hundred this way, his sins are forgiven even if like the foam of the sea."}
];
const OPEN_DUA = {title:"Begin your du'a", ar:"الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللَّهِ",
  tr:"Alḥamdu lillāhi Rabbil-'ālamīn, waṣ-ṣalātu was-salāmu 'alā Rasūlillāh",
  en:"All praise is for Allah, Lord of the worlds, and blessings and peace be upon the Messenger of Allah.",
  src:"Etiquette taught in Jāmi' at-Tirmidhī 3477 (ṣaḥīḥ)", count:1,
  note:"Raise your hands. The Prophet ﷺ taught to begin du'a by praising Allah and sending salawat, then ask for what you need."};

const WIRID = {
 short:{label:"Short", time:"about 3 min", desc:"The essential Sunnah adhkar after every fard prayer.", steps:[
  ["solat","Immediately after salam",1],
  ["solat","Ayat al-Kursi after each prayer",1],
  ...TASBIH,
  ["solat","Help me remember and thank You",1]
 ]},
 mid:{label:"Medium", time:"about 7 min", desc:"Adds the three Quls, more adhkar and a short closing du'a.", steps:[
  ["solat","Immediately after salam",1],
  ["solat","None can withhold what You give",1],
  ["solat","Ayat al-Kursi after each prayer",1],
  ["solat","Surah al-Ikhlas",1,"After Fajr and Maghrib, recite each of the three Quls 3 times."],
  ["solat","Surah al-Falaq",1],
  ["solat","Surah an-Nas",1],
  ...TASBIH,
  ["solat","Help me remember and thank You",1],
  ["solat","Protect me on the Day of Resurrection",1],
  OPEN_DUA,
  ["quranic","Good in this world and the Hereafter",1],
  ["daily","Sending salawat on the Prophet ﷺ",1],
  ["quranic","Closing a du'a or gathering",1]
 ]},
 long:{label:"Long", time:"about 15 min", desc:"A full wirid with Fajr and Maghrib additions and a complete closing du'a.", steps:[
  ["solat","Immediately after salam",1],
  ["solat","None can withhold what You give",1],
  ["solat","Sincere devotion to Allah alone",1],
  ["solat","Ayat al-Kursi after each prayer",1],
  ["solat","Surah al-Ikhlas",3,"3 times after Fajr and Maghrib; once after other prayers."],
  ["solat","Surah al-Falaq",3,"3 times after Fajr and Maghrib; once after other prayers."],
  ["solat","Surah an-Nas",3,"3 times after Fajr and Maghrib; once after other prayers."],
  ...TASBIH,
  ["solat","After Fajr and Maghrib (10 times)",10,"After Fajr and Maghrib only."],
  ["solat","After Fajr: knowledge, provision, deeds",1,"After Fajr only."],
  ["solat","Help me remember and thank You",1],
  ["solat","Refuge from cowardice and trials",1],
  ["solat","Protect me on the Day of Resurrection",1],
  ["prophetic","Sayyid al-Istighfar — the master of forgiveness",1],
  OPEN_DUA,
  ["prophetic","Five things in one du'a",1],
  ["quranic","Let not our hearts deviate",1],
  ["prophetic","Keep my heart firm on Your religion",1],
  ["quranic","Comfort of our eyes in spouses and children",1],
  ["quranic","Forgive me, my parents and the believers",1],
  ["quranic","Mercy for parents",1],
  ["quranic","Good in this world and the Hereafter",1],
  ["quranic","Accept from us (Ibrahim & Isma'il)",1],
  ["daily","Sending salawat on the Prophet ﷺ",1],
  ["quranic","Closing a du'a or gathering",1]
 ]}
};

const JAMAAH = {
 full:{label:"Full", time:"about 6 min", desc:"Recited by the imam after the congregational prayer while the jama'ah say 'Āmīn'. 15 du'as from the Qur'an and Sunnah, in the order commonly used in Singapore and Malaysia.", steps:[
  OPEN_DUA,
  ["daily","Sending salawat on the Prophet ﷺ",1],
  ["prophetic","Five things in one du'a",1],
  ["prophetic","Rectify my religion, world and Hereafter",1],
  ["prophetic","Guidance, piety, chastity and sufficiency",1],
  ["prophetic","Du'a of Adam and Hawwa",1],
  ["quranic","Let not our hearts deviate",1],
  ["quranic","Do not take us to task if we forget",1],
  ["quranic","Comfort of our eyes in spouses and children",1],
  ["prophetic","Forgive me, my parents and my household (Nuh)",1],
  ["quranic","Mercy for parents",1],
  ["quranic","For those who came before us",1],
  ["special","Du'a Laylatul Qadr",1,"Used year-round as a du'a for Allah's pardon."],
  ["prophetic","Accept from us (Ibrahim & Isma'il)",1],
  ["quranic","Good in this world and the Hereafter",1],
  ["quranic","Closing a du'a or gathering",1]
 ]}
};

const TAHLIL = {
 ringkas:{label:"Ringkas", time:"about 15 min", desc:"A short Tahlil for gatherings for the deceased: Qur'an, istighfar, tahlil, tasbih, salawat and the Doa Tahlil. Leader recites; the gathering follows.", steps:[
 {
  "title": "Al-Fātiḥah",
  "ar": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
  "tr": "Bismillāhir-Raḥmānir-Raḥīm. Alḥamdu lillāhi Rabbil-'ālamīn. Ar-Raḥmānir-Raḥīm. Māliki yawmid-dīn. Iyyāka na'budu wa iyyāka nasta'īn. Ihdinaṣ-ṣirāṭal-mustaqīm. Ṣirāṭal-ladhīna an'amta 'alayhim ghayril-maghḍūbi 'alayhim wa laḍ-ḍāllīn",
  "en": "In the name of Allah, the Most Gracious, the Most Merciful. All praise is for Allah, Lord of the worlds, the Most Gracious, the Most Merciful, Master of the Day of Judgement. You alone we worship and You alone we ask for help. Guide us to the straight path — the path of those You have blessed, not of those who earned anger, nor of those who went astray.",
  "src": "Qur'an 1:1–7",
  "count": 1,
  "note": "The leader usually dedicates it: 'Ilā rūḥi … al-Fātiḥah'."
 },
 [
  "solat",
  "Surah al-Ikhlas",
  3
 ],
 [
  "solat",
  "Surah al-Falaq",
  1
 ],
 [
  "solat",
  "Surah an-Nas",
  1
 ],
 {
  "title": "Al-Baqarah 1–5",
  "ar": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ الم ۝ ذَٰلِكَ الْكِتَابُ لَا رَيْبَ فِيهِ هُدًى لِّلْمُتَّقِينَ ۝ الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنفِقُونَ ۝ وَالَّذِينَ يُؤْمِنُونَ بِمَا أُنزِلَ إِلَيْكَ وَمَا أُنزِلَ مِن قَبْلِكَ وَبِالْآخِرَةِ هُمْ يُوقِنُونَ ۝ أُولَٰئِكَ عَلَىٰ هُدًى مِّن رَّبِّهِمْ وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ",
  "tr": "Alif Lām Mīm. Dhālikal-kitābu lā rayba fīh, hudal-lil-muttaqīn. Alladhīna yu'minūna bil-ghaybi wa yuqīmūnaṣ-ṣalāta wa mimmā razaqnāhum yunfiqūn. Walladhīna yu'minūna bimā unzila ilayka wa mā unzila min qablika wa bil-ākhirati hum yūqinūn. Ulā'ika 'alā hudam-mir-Rabbihim wa ulā'ika humul-mufliḥūn",
  "en": "Alif Lam Mim. This is the Book about which there is no doubt, a guidance for the God-conscious — who believe in the unseen, establish prayer and spend from what We have provided them; who believe in what was revealed to you and before you, and are certain of the Hereafter. Those are upon guidance from their Lord, and they are the successful.",
  "src": "Qur'an 2:1–5",
  "count": 1
 },
 {
  "title": "Al-Baqarah 163",
  "ar": "وَإِلَٰهُكُمْ إِلَٰهٌ وَاحِدٌ لَّا إِلَٰهَ إِلَّا هُوَ الرَّحْمَٰنُ الرَّحِيمُ",
  "tr": "Wa ilāhukum ilāhuw-wāḥid, lā ilāha illā huwar-Raḥmānur-Raḥīm",
  "en": "And your God is one God; there is no deity except Him, the Most Gracious, the Most Merciful.",
  "src": "Qur'an 2:163",
  "count": 1
 },
 [
  "solat",
  "Ayat al-Kursi after each prayer",
  1
 ],
 {
  "title": "Al-Baqarah 285–286",
  "ar": "آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ وَقَالُوا سَمِعْنَا وَأَطَعْنَا غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ ۝ لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا أَنتَ مَوْلَانَا فَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
  "tr": "Āmanar-rasūlu bimā unzila ilayhi mir-Rabbihī wal-mu'minūn… (to the end of the surah)",
  "en": "The Messenger has believed in what was revealed to him from his Lord, and so have the believers… Our Lord, do not take us to task if we forget or err… You are our Protector, so give us victory over the disbelieving people.",
  "src": "Qur'an 2:285–286",
  "count": 1,
  "note": "Whoever recites the last two verses of al-Baqarah at night, they suffice him (Bukhari 5009)."
 },
 {
  "title": "Istighfar",
  "ar": "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ",
  "tr": "Astaghfirullāhal-'aẓīm",
  "en": "I seek forgiveness from Allah, the Supreme.",
  "src": "General istighfar (Qur'an 71:10; Sunan Abī Dāwūd 1517)",
  "count": 3
 },
 {
  "title": "Tahlil",
  "ar": "لَا إِلَهَ إِلَّا اللَّهُ",
  "tr": "Lā ilāha illallāh",
  "en": "None has the right to be worshipped but Allah.",
  "src": "The best remembrance — Jāmi' at-Tirmidhī 3383 (ḥasan)",
  "count": 33,
  "note": "Traditionally recited many times (often 100) in a Tahlil gathering — the gathering takes its name from it."
 },
 [
  "daily",
  "Two words beloved to the Most Merciful",
  33
 ],
 [
  "daily",
  "Sending salawat on the Prophet ﷺ",
  3
 ],
 [
  "majlis",
  "Doa Tahlil (for the deceased)",
  1
 ],
 [
  "majlis",
  "Doa for all deceased Muslims",
  1
 ],
 [
  "quranic",
  "For those who came before us",
  1
 ],
 [
  "quranic",
  "Good in this world and the Hereafter",
  1
 ],
 [
  "quranic",
  "Closing a du'a or gathering",
  1
 ]
]}
};

module.exports = {
 wirid:{name:"After-Prayer Wirid", ar:"أَذْكَارُ وَأَدْعِيَةُ بَعْدَ الصَّلَاةِ", intro:"The Sunnah remembrance after every fard prayer. Choose a length; tap each step to count.", modes:WIRID},
 jamaah:{name:"Du'a after Congregational Prayer", ar:"دُعَاءُ بَعْدَ صَلَاةِ الْجَمَاعَةِ", intro:"A collated finale du'a for the imam to lead after jama'ah prayer (Doa Selepas Solat Berjemaah). Tap each du'a as you read it.", modes:JAMAAH},
 tahlil:{name:"Tahlil Ringkas", ar:"التَّهْلِيلُ", intro:"A short Tahlil for remembering and praying for the deceased, as practised in Singapore and Malaysia. Tap each part as it is read.", modes:TAHLIL}
};
