const CH3_01_10 = [
  {
    id: 1,
    title: "श्लोक 1",
    shloka: `
      अर्जुन उवाच ।<br>
      ज्यायसी चेत्कर्मणस्ते मता बुद्धिर्जनार्दन ।<br>
      तत्किं कर्मणि घोरे मां नियोजयसि केशव ॥<br>
    `,
    sandhi: `
      अर्जुन उवाच।<br>
      ज्यायसी चेत्·कर्मणः·ते मता बुद्धिः·जनार्दन ।<br>
      तत्·किं कर्मणि घोरे मां नियोजयसि केशव॥<br>
    `,
    translit: `
      arjuna uvāca।<br>
      jyāyasī cet·karmaṇaḥ·te matā buddhiḥ·janārdana ।<br>
      tat·kiṃ karmaṇi ghore māṃ niyojayasi keśava॥<br>
    `,
    translation: `
      Arjuna spoke;<br>
      Superior, if than action, by you is considered knowledge, O Janārdana;<br>
      Then why in action that's terrible, me do you engage, O Keśava. <br>
    `,
    parts: [
      {id: 1, role: "Speaker", sandhi: "अर्जुन उवाच।", translit: "arjuna uvāca।", guide: "Arjuna said"},
      {id: 2, role: "Condition / If–When", sandhi: "ज्यायसी चेत्·कर्मणः·ते मता बुद्धिः", translit: "jyāyasī cet·karmaṇaḥ·te matā buddhiḥ", guide: "if knowledge is considered by You superior than action"},
      {id: 3, role: "Person addressed", sandhi: "जनार्दन ।", translit: "janārdana ।", guide: "O Janārdana"},
      {id: 4, role: "Question", sandhi: "तत्·किं कर्मणि घोरे मां नियोजयसि", translit: "tat·kiṃ karmaṇi ghore māṃ niyojayasi", guide: "then why do You engage me in this terrible action"},
      {id: 5, role: "Person addressed", sandhi: "केशव॥", translit: "keśava॥", guide: "O Keśava"}
    ],
    meaningOrder: [1, 3, 2, 5, 4]
  },

  {
    id: 2,
    title: "श्लोक 2",
    shloka: `
      व्यामिश्रेणेव वाक्येन बुद्धिं मोहयसीव मे ।<br>
      तदेकं वद निश्चित्य येन श्रेयोऽहमाप्नुयाम् ॥<br>
    `,
    sandhi: `
      व्यामिश्रेण·इव वाक्येन बुद्धिं मोहयसि·इव मे ।<br>
      तत्·एकं वद निश्चित्य येन श्रेयः·अहम्·आप्नुयाम्॥<br>
    `,
    translit: `
      vyāmiśreṇa·iva vākyena buddhiṃ mohayasi·iva me ।<br>
      tat·ekaṃ vada niścitya yena śreyaḥ·aham·āpnuyām॥<br>
    `,
    translation: `
      With confusing words even, intelligence you confuse as if of me;<br>
      That one thing tell decisively, by which the highest good I may attain. <br>
    `,
    parts: [
      {id: 1, role: "Doubt / Dilemma", sandhi: "व्यामिश्रेण·इव वाक्येन बुद्धिं मोहयसि·इव मे ।", translit: "vyāmiśreṇa·iva vākyena buddhiṃ mohayasi·iva me ।", guide: "You even confuse my intelligence with even confusing words"},
      {id: 2, role: "Request or command", sandhi: "तत्·एकं वद निश्चित्य", translit: "tat·ekaṃ vada niścitya", guide: "tell me decisively that one path"},
      {id: 3, role: "Result / Consequence", sandhi: "येन श्रेयः·अहम्·आप्नुयाम्॥", translit: "yena śreyaḥ·aham·āpnuyām॥", guide: "by which I may attain the highest good"}
    ],
    meaningOrder: [1, 2, 3]
  },

  {
    id: 3,
    title: "श्लोक 3",
    shloka: `
      श्रीभगवानुवाच ।<br>
      लोकेऽस्मिन्द्विविधा निष्ठा पुरा प्रोक्ता मयानघ ।<br>
      ज्ञानयोगेन साङ्ख्यानां कर्मयोगेन योगिनाम् ॥<br>
    `,
    sandhi: `
      श्रीभगवान् उवाच।<br>
      लोके·अस्मिन्·द्विविधा निष्ठा पुरा प्रोक्ता मया·अनघ ।<br>
      ज्ञान·योगेन साङ्ख्यानां कर्म·योगेन योगिनाम्॥<br>
    `,
    translit: `
      śrībhagavān uvāca।<br>
      loke·asmin·dvividhā niṣṭhā purā proktā mayā·anagha ।<br>
      jñāna·yogena sāṅkhyānāṃ karma·yogena yoginām॥<br>
    `,
    translation: `
      The Lord spoke;<br>
      In this world, twofold path previously was proclaimed by me, O sinless one;<br>
      By path of knowledge of the contemplatives, by path of action of the active. <br>
    `,
    parts: [
      {id: 1, role: "Speaker", sandhi: "श्रीभगवान् उवाच।", translit: "śrībhagavān uvāca।", guide: "The Blessed Lord said"},
      {id: 2, role: "Setting", sandhi: "लोके·अस्मिन्", translit: "loke·asmin", guide: "in this world"},
      {id: 3, role: "What happens?", sandhi: "द्विविधा निष्ठा पुरा प्रोक्ता मया", translit: "dvividhā niṣṭhā purā proktā mayā", guide: "a twofold path of spiritual discipline was taught by Me in the past"},
      {id: 4, role: "Person addressed", sandhi: "अनघ ।", translit: "anagha ।", guide: "O sinless one (Arjuna)"},
      {id: 5, role: "Definition / Path", sandhi: "ज्ञान·योगेन साङ्ख्यानां", translit: "jñāna·yogena sāṅkhyānāṃ", guide: "by the path of knowledge of the Sāṅkhyas (contemplatives)"},
      {id: 6, role: "Definition / Path", sandhi: "कर्म·योगेन योगिनाम्॥", translit: "karma·yogena yoginām॥", guide: "by the path of action of the Yogīs"}
    ],
    meaningOrder: [1, 4, 2, 3, 5, 6]
  },

  {
    id: 4,
    title: "श्लोक 4",
    shloka: `
      न कर्मणामनारम्भान्नैष्कर्म्यं पुरुषोऽश्नुते ।<br>
      न च सन्न्यसनादेव सिद्धिं समधिगच्छति ॥<br>
    `,
    sandhi: `
      न कर्मणाम्·अनारम्भात्·नैष्कर्म्यं पुरुषः·अश्नुते ।<br>
      न च सन्न्यसनात्·एव सिद्धिं समधिगच्छति॥<br>
    `,
    translit: `
      na karmaṇām·anārambhāt·naiṣkarmyaṃ puruṣaḥ·aśnute ।<br>
      na ca sannyasanāt·eva siddhiṃ samadhigacchati॥<br>
    `,
    translation: `
      Not from non‑commencement of actions, freedome from (fruits of) action a person attains;<br>
      Nor and from renunciation indeed, liberation does one achieve. <br>
    `,
    parts: [
      {id: 1, role: "Condition / If–When", sandhi: "न कर्मणाम्·अनारम्भात्", translit: "na karmaṇām·anārambhāt", guide: "not from abstention of actions"},
      {id: 2, role: "Result / Consequence", sandhi: "नैष्कर्म्यं पुरुषः·अश्नुते ।", translit: "naiṣkarmyaṃ puruṣaḥ·aśnute ।", guide: "does a person attain freedom from (fruits of) action (naiṣkarmya)"},
      {id: 3, role: "Condition / If–When", sandhi: "न च सन्न्यसनात्·एव", translit: "na ca sannyasanāt·eva", guide: "And not by mere renunciation indeed"},
      {id: 4, role: "Result / Consequence", sandhi: "सिद्धिं समधिगच्छति॥", translit: "siddhiṃ samadhigacchati॥", guide: "does one fully attain liberation"}
    ],
    meaningOrder: [1, 2, 3, 4]
  },

  {
    id: 5,
    title: "श्लोक 5",
    shloka: `
      न हि कश्चित्क्षणमपि जातु तिष्ठत्यकर्मकृत् ।<br>
      कार्यते ह्यवशः कर्म सर्वः प्रकृतिजैर्गुणैः ॥<br>
    `,
    sandhi: `
      न हि कश्चित्·क्षणम्·अपि जातु तिष्ठति·अकर्म·कृत् ।<br>
      कार्यते हि·अवशः कर्म सर्वः प्रकृति·जैः·गुणैः॥<br>
    `,
    translit: `
      na hi kaścit·kṣaṇam·api jātu tiṣṭhati·akarma·kṛt ।<br>
      kāryate hi·avaśaḥ karma sarvaḥ prakṛti·jaiḥ·guṇaiḥ॥<br>
    `,
    translation: `
      Not indeed anyone, for a moment even, remains without performing action;<br>
      Is made to do indeed helplessly action, everyone, by nature‑born qualities. <br>
    `,
    parts: [
      {id: 1, role: "What happens?", sandhi: "न हि कश्चित्·क्षणम्·अपि जातु तिष्ठति·अकर्म·कृत् ।", translit: "na hi kaścit·kṣaṇam·api jātu tiṣṭhati·akarma·kṛt ।", guide: "for no one can remain without performing action even for a single moment"},
      {id: 2, role: "Reason / Because", sandhi: "कार्यते हि·अवशः कर्म सर्वः", translit: "kāryate hi·avaśaḥ karma sarvaḥ", guide: "everyone is helplessly driven to act indeed"},
      {id: 3, role: "Quality", sandhi: "प्रकृति·जैः·गुणैः॥", translit: "prakṛti·jaiḥ·guṇaiḥ॥", guide: "by the qualities (guṇas) born of Prakṛti (material nature)"}
    ],
    meaningOrder: [1, 2, 3]
  },

  {
    id: 6,
    title: "श्लोक 6",
    shloka: `
      कर्मेन्द्रियाणि संयम्य य आस्ते मनसा स्मरन् ।<br>
      इन्द्रियार्थान्विमूढात्मा मिथ्याचारः स उच्यते ॥<br>
    `,
    sandhi: `
      कर्म·इन्द्रियाणि संयम्य यः आस्ते मनसा स्मरन् ।<br>
      इन्द्रिय·अर्थान्·विमूढ·आत्मा मिथ्या·आचारः सः उच्यते ॥<br>
    `,
    translit: `
      karma·indriyāṇi saṃyamya yaḥ āste manasā smaran ।<br>
      indriya·arthān·vimūḍha·ātmā mithyā·ācāraḥ saḥ ucyate॥<br>
    `,
    translation: `
      Organs of action having restrained, he who sits with the mind dwelling on;<br>
      Sense‑objects, deluded‑self, hypocrite he is called. <br>
    `,
    parts: [
      {id: 1, role: "Condition / If–When", sandhi: "कर्म·इन्द्रियाणि संयम्य यः आस्ते", translit: "karma·indriyāṇi saṃyamya yaḥ āste", guide: "he who sits restraining the organs of action"},
      {id: 2, role: "Action", sandhi: "मनसा स्मरन् इन्द्रिय·अर्थान्", translit: "manasā smaran indriya·arthān", guide: "while dwelling with the mind on objects of the senses"},
      {id: 3, role: "Quality", sandhi: "विमूढ·आत्मा", translit: "vimūḍha·ātmā", guide: "that deluded soul"},
      {id: 4, role: "Result / Consequence", sandhi: "मिथ्या·आचारः सः उच्यते॥", translit: "mithyā·ācāraḥ saḥ ucyate॥", guide: "is called a hypocrite (false practitioner)"}
    ],
    meaningOrder: [3, 1, 2, 4]
  },

  {
    id: 7,
    title: "श्लोक 7",
    shloka: `
      यस्त्विन्द्रियाणि मनसा नियम्यारभतेऽर्जुन ।<br>
      कर्मेन्द्रियैः कर्मयोगमसक्तः स विशिष्यते ॥<br>
    `,
    sandhi: `
      यः·तु·इन्द्रियाणि मनसा नियम्य·आरभते·अर्जुन ।<br>
      कर्म·इन्द्रियैः कर्म·योगम्·असक्तः सः विशिष्यते॥<br>
    `,
    translit: `
      yaḥ·tu·indriyāṇi manasā niyamya·ārabhate·arjuna ।<br>
      karma·indriyaiḥ karma·yogam·asaktaḥ saḥ viśiṣyate॥<br>
    `,
    translation: `
      Who, on the other hand, the senses by the mind having controlled, undertakes, O Arjuna;<br>
      With organs of action, Karma Yoga, unattached, he excels. <br>
    `,
    parts: [
      {id: 1, role: "Condition / If–When", sandhi: "यः·तु·इन्द्रियाणि मनसा नियम्य", translit: "yaḥ·tu·indriyāṇi manasā niyamya", guide: "one who controls the senses with the mind"},
      {id: 2, role: "Person addressed", sandhi: "अर्जुन ।", translit: "arjuna ।", guide: "O Arjuna"},
      {id: 3, role: "Action", sandhi: "आरभते कर्म·इन्द्रियैः कर्म·योगम्", translit: "ārabhate karma·indriyaiḥ karma·yogam", guide: "undertakes action by the senses in Karma Yoga"},
      {id: 4, role: "Quality", sandhi: "असक्तः", translit: "asaktaḥ", guide: "(remaining) unattached"},
      {id: 5, role: "Result / Consequence", sandhi: "सः विशिष्यते॥", translit: "saḥ viśiṣyate॥", guide: "he (that person) excels"}
    ],
    meaningOrder: [2, 1, 3, 4, 5]
  },

  {
    id: 8,
    title: "श्लोक 8",
    shloka: `
      नियतं कुरु कर्म त्वं कर्म ज्यायो ह्यकर्मणः ।<br>
      शरीरयात्रापि च ते न प्रसिद्ध्येदकर्मणः ॥<br>
    `,
    sandhi: `
      नियतं कुरु कर्म त्वं कर्म ज्यायः हि·अकर्मणः ।<br>
      शरीर·यात्रा·अपि च ते न प्रसिद्ध्येत्·अकर्मणः॥<br>
    `,
    translit: `
      niyataṃ kuru karma tvaṃ karma jyāyaḥ hi·akarmaṇaḥ ।<br>
      śarīra·yātrā·api ca te na prasiddhyet·akarmaṇaḥ॥<br>
    `,
    translation: `
      Prescribed perform action you; action is superior indeed than inaction;<br>
      Body‑maintenance even of you would not be possible from inaction. <br>
    `,
    parts: [
      {id: 1, role: "Instruction", sandhi: "नियतं कुरु कर्म त्वं", translit: "niyataṃ kuru karma tvaṃ", guide: "perform your prescribed duty"},
      {id: 2, role: "Reason / Because", sandhi: "कर्म ज्यायः हि·अकर्मणः ।", translit: "karma jyāyaḥ hi·akarmaṇaḥ ।", guide: "for action is indeed superior to inaction"},
      {id: 3, role: "Result / Consequence", sandhi: "शरीर·यात्रा·अपि च ते न प्रसिद्ध्येत्·अकर्मणः॥", translit: "śarīra·yātrā·api ca te na prasiddhyet·akarmaṇaḥ॥", guide: "and even the maintenance of your body would not be possible through inaction"}
    ],
    meaningOrder: [1, 2, 3]
  },

  {
    id: 9,
    title: "श्लोक 9",
    shloka: `
      यज्ञार्थात्कर्मणोऽन्यत्र लोकोऽयं कर्मबन्धनः ।<br>
      तदर्थं कर्म कौन्तेय मुक्तसङ्गः समाचर ॥<br>
    `,
    sandhi: `
      यज्ञ·अर्थात्·कर्मणः·अन्यत्र लोकः·अयं कर्म·बन्धनः ।<br>
      तत्·अर्थं कर्म कौन्तेय मुक्त·सङ्गः समाचर॥<br>
    `,
    translit: `
      yajña·arthāt·karmaṇaḥ·anyatra lokaḥ·ayaṃ karma·bandhanaḥ ।<br>
      tat·arthaṃ karma kaunteya mukta·saṅgaḥ samācara॥<br>
    `,
    translation: `
      Other than action for the sake of sacrifice, world this is action‑bound;<br>
      For that purpose action, O son of Kuntī, free from attachment, perform well. <br>
    `,
    parts: [
      {id: 1, role: "Situation or context", sandhi: "यज्ञ·अर्थात्·कर्मणः·अन्यत्र लोकः·अयं कर्म·बन्धनः ।", translit: "yajña·arthāt·karmaṇaḥ·anyatra lokaḥ·ayaṃ karma·bandhanaḥ ।", guide: "this world is bound by action, except when performed as sacrifice (for the Supreme)"},
      {id: 2, role: "Person addressed", sandhi: "कौन्तेय", translit: "kaunteya", guide: "O son of Kuntī (Arjuna)"},
      {id: 3, role: "Instruction", sandhi: "तत्·अर्थं कर्म समाचर॥", translit: "tat·arthaṃ karma samācara॥", guide: "therefore, perform your action for that purpose alone"},
      {id: 4, role: "Quality", sandhi: "मुक्त·सङ्गः", translit: "mukta·saṅgaḥ", guide: "free from all attachment"}
    ],
    meaningOrder: [1, 2, 4, 3]
  },

  {
    id: 10,
    title: "श्लोक 10",
    shloka: `
      सहयज्ञाः प्रजाः सृष्ट्वा पुरोवाच प्रजापतिः ।<br>
      अनेन प्रसविष्यध्वमेष वोऽस्त्विष्टकामधुक् ॥<br>
    `,
    sandhi: `
      सह·यज्ञाः प्रजाः सृष्ट्वा पुरा·उवाच प्रजापतिः ।<br>
      अनेन प्रसविष्यध्वम्·एषः वः·अस्तु·इष्ट·काम·धुक्॥<br>
    `,
    translit: `
      saha·yajñāḥ prajāḥ sṛṣṭvā purā·uvāca prajāpatiḥ ।<br>
      anena prasaviṣyadhvam·eṣaḥ vaḥ·astu·iṣṭa·kāma·dhuk॥<br>
    `,
    translation: `
      Together with sacrifice, creatures having created, in the beginning spoke Prajāpati;<br>
      By this you shall prosper; may this for you be the yielder of desired wishes. <br>
    `,
    parts: [
      {id: 1, role: "Action", sandhi: "सह·यज्ञाः प्रजाः सृष्ट्वा", translit: "saha·yajñāḥ prajāḥ sṛṣṭvā", guide: "having created beings together with sacrifice in the beginning"},
      {id: 2, role: "Speaker", sandhi: "पुरा·उवाच प्रजापतिः ।", translit: "purā·uvāca prajāpatiḥ ।", guide: "Prajāpati (the Creator) spoke"},
      {id: 3, role: "Guidance / Advice", sandhi: "अनेन प्रसविष्यध्वम्", translit: "anena prasaviṣyadhvam", guide: "“By this (sacrifice) you shall prosper and multiply;"},
      {id: 4, role: "Result / Consequence", sandhi: "एषः वः·अस्तु·इष्ट·काम·धुक्॥", translit: "eṣaḥ vaḥ·astu·iṣṭa·kāma·dhuk॥", guide: "may this be the yielder of all your cherished desires.”"}
    ],
    meaningOrder: [1, 2, 3, 4]
  }
];
