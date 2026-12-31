const CH3_21_30 = [
  {
    id: 21,
    title: "श्लोक 21",
    shloka: `
      यद्यदाचरति श्रेष्ठस्तत्तदेवेतरो जनः ।<br>
      स यत्प्रमाणं कुरुते लोकस्तदनुवर्तते ॥<br>
    `,
    sandhi: `
      यत्·यत्·आचरति श्रेष्ठः तत्·तत्·एव·इतरः जनः ।<br>
      सः यत्·प्रमाणं कुरुते लोकः तत्·अनुवर्तते॥<br>
    `,
    translit: `
      yat·yat·ācarati śreṣṭhaḥ tat·tat·eva·itaraḥ janaḥ ।<br>
      saḥ yat·pramāṇaṃ kurute lokaḥ tat·anuvartate॥<br>
    `,
    translation: `
      Whatever does a foremost person, that alone other folk;<br>
      He what standard makes, the world that follows. <br>
    `,
    parts: [
      {id: 1, role: "Condition / If–When", sandhi: "यत्·यत्·आचरति श्रेष्ठः", translit: "yat·yat·ācarati śreṣṭhaḥ", guide: "whatever a foremost or exemplary person does"},
      {id: 2, role: "Result / Consequence", sandhi: "तत्·तत्·एव·इतरः जनः ।", translit: "tat·tat·eva·itaraḥ janaḥ ।", guide: "other people do that very thing"},
      {id: 3, role: "Condition / If–When", sandhi: "सः यत्·प्रमाणं कुरुते", translit: "saḥ yat·pramāṇaṃ kurute", guide: "whatever standard that person sets"},
      {id: 4, role: "Result / Consequence", sandhi: "लोकः तत्·अनुवर्तते॥", translit: "lokaḥ tat·anuvartate॥", guide: "the world follows that"}
    ],
    meaningOrder: [1, 2, 3, 4]
  },

  {
    id: 22,
    title: "श्लोक 22",
    shloka: `
      न मे पार्थास्ति कर्तव्यं त्रिषु लोकेषु किञ्चन ।<br>
      नानवाप्तमवाप्तव्यं वर्त एव च कर्मणि ॥<br>
    `,
    sandhi: `
      न मे पार्थ·अस्ति कर्तव्यं त्रिषु लोकेषु किञ्चन ।<br>
      न·अनवाप्तम्·अवाप्तव्यं वर्ते एव च कर्मणि॥<br>
    `,
    translit: `
      na me pārtha·asti kartavyaṃ triṣu lokeṣu kiñcana ।<br>
      na·anavāptam·avāptavyaṃ varte eva ca karmaṇi॥<br>
    `,
    translation: `
      Not for me, O Pārtha, is there duty in the three worlds anything;<br>
      Not unattained to‑be‑attained, (yet) I engage indeed and in action. <br>
    `,
    parts: [
      {id: 1, role: "Person addressed", sandhi: "पार्थ", translit: "pārtha", guide: "O Pārtha (Arjuna)"},
      {id: 2, role: "Situation or context", sandhi: "न मे अस्ति कर्तव्यं त्रिषु लोकेषु किञ्चन ।", translit: "na me asti kartavyaṃ triṣu lokeṣu kiñcana ।", guide: "there is no obligatory duty for Me in all three worlds"},
      {id: 3, role: "Situation or context", sandhi: "न·अनवाप्तम्·अवाप्तव्यं", translit: "na·anavāptam·avāptavyaṃ", guide: "nor anything unattained that remains to be attained"},
      {id: 4, role: "What happens?", sandhi: "वर्ते एव च कर्मणि॥", translit: "varte eva ca karmaṇi॥", guide: "yet I continue to act in the world"}
    ],
    meaningOrder: [1, 2, 3, 4]
  },

  {
    id: 23,
    title: "श्लोक 23",
    shloka: `
      यदि ह्यहं न वर्तेयं जातु कर्मण्यतन्द्रितः ।<br>
      मम वर्त्मानुवर्तन्ते मनुष्याः पार्थ सर्वशः ॥<br>
    `,
    sandhi: `
      यदि हि·अहं न वर्तेयम् जातु कर्मणि·अतन्द्रितः ।<br>
      मम वर्त्म·अनुवर्तन्ते मनुष्याः पार्थ सर्वशः॥<br>
    `,
    translit: `
      yadi hi·ahaṃ na varteyam jātu karmaṇi·atandritaḥ ।<br>
      mama vartma·anuvartante manuṣyāḥ pārtha sarvaśaḥ॥<br>
    `,
    translation: `
      If indeed I would not engage ever in action unwearied;<br>
      My path follow humankind, O Pārtha, in every way. <br>
    `,
    parts: [
      {id: 1, role: "Condition / If–When", sandhi: "यदि हि·अहं न वर्तेयम् जातु कर्मणि·अतन्द्रितः ।", translit: "yadi hi·ahaṃ na varteyam jātu karmaṇi·atandritaḥ ।", guide: "for if I ever ceased to act vigilantly and without weariness"},
      {id: 2, role: "Person addressed", sandhi: "पार्थ", translit: "pārtha", guide: "O Pārtha (Arjuna)"},
      {id: 3, role: "Result / Consequence", sandhi: "मम वर्त्म·अनुवर्तन्ते मनुष्याः सर्वशः॥", translit: "mama vartma·anuvartante manuṣyāḥ sarvaśaḥ॥", guide: "humankind would follow My path in every respect"}
    ],
    meaningOrder: [1, 2, 3]
  },

  {
    id: 24,
    title: "श्लोक 24",
    shloka: `
      उत्सीदेयुरिमे लोका न कुर्यां कर्म चेदहम् ।<br>
      सङ्करस्य च कर्ता स्यामुपहन्यामिमाः प्रजाः ॥<br>
    `,
    sandhi: `
      उत्सीदेयुः·इमे लोकाः न कुर्यां कर्म चेत्·अहम् ।<br>
      सङ्करस्य च कर्ता स्याम्·उपहन्याम्·इमाः प्रजाः॥<br>
    `,
    translit: `
      utsīdeyuḥ·ime lokāḥ na kuryāṃ karma cet·aham ।<br>
      saṅkarasya ca kartā syām·upahanyām·imāḥ prajāḥ॥<br>
    `,
    translation: `
      Would perish these worlds, if not I do action if I;<br>
      Of confusion and maker I would be, I would destroy these creatures. <br>
    `,
    parts: [
      {id: 1, role: "Condition / If–When", sandhi: "न कुर्यां कर्म चेत्·अहम् ।", translit: "na kuryāṃ karma cet·aham ।", guide: "if I did not perform action"},
      {id: 2, role: "Result / Consequence", sandhi: "उत्सीदेयुः·इमे लोकाः", translit: "utsīdeyuḥ·ime lokāḥ", guide: "these worlds would fall into ruin"},
      {id: 3, role: "Result / Consequence", sandhi: "सङ्करस्य च कर्ता स्याम्", translit: "saṅkarasya ca kartā syām", guide: "I would become the cause of social and moral confusion"},
      {id: 4, role: "Result / Consequence", sandhi: "उपहन्याम्·इमाः प्रजाः॥", translit: "upahanyām·imāḥ prajāḥ॥", guide: "and I would bring destruction upon all these beings"}
    ],
    meaningOrder: [1, 2, 3, 4]
  },

  {
    id: 25,
    title: "श्लोक 25",
    shloka: `
      सक्ताः कर्मण्यविद्वांसो यथा कुर्वन्ति भारत ।<br>
      कुर्याद्विद्वांस्तथासक्तश्चिकीर्षुर्लोकसङ्ग्रहम् ॥<br>
    `,
    sandhi: `
      सक्ताः कर्मणि·अविद्वांसः यथा कुर्वन्ति भारत ।<br>
      कुर्यात्·विद्वान्·तथा·असक्तः·चिकीर्षुः·लोक·सङ्ग्रहम्॥<br>
    `,
    translit: `
      saktāḥ karmaṇi·avidvāṃsaḥ yathā kurvanti bhārata ।<br>
      kuryāt·vidvān·tathā·asaktaḥ·cikīrṣuḥ·loka·saṅgraham॥<br>
    `,
    translation: `
      Attached in action, the ignorant as do, O Bhārata;<br>
      Should act the wise thus, unattached, desiring world‑welfare. <br>
    `,
    parts: [
      {id: 1, role: "Condition / If–When", sandhi: "सक्ताः कर्मणि·अविद्वांसः यथा कुर्वन्ति", translit: "saktāḥ karmaṇi·avidvāṃsaḥ yathā kurvanti", guide: "just as the ignorant act with attachment to action and its fruits"},
      {id: 2, role: "Person addressed", sandhi: "भारत ।", translit: "bhārata ।", guide: "O Bhārata (Arjuna)"},
      {id: 3, role: "Guidance / Advice", sandhi: "कुर्यात्·विद्वान्·तथा·असक्तः", translit: "kuryāt·vidvān·tathā·asaktaḥ", guide: "so too should the wise person act without attachment"},
      {id: 4, role: "Quality", sandhi: "चिकीर्षुः·लोक·सङ्ग्रहम्॥", translit: "cikīrṣuḥ·loka·saṅgraham॥", guide: "seeking to guide and uphold the welfare of the world"}
    ],
    meaningOrder: [2, 1, 3, 4]
  },

  {
    id: 26,
    title: "श्लोक 26",
    shloka: `
      न बुद्धिभेदं जनयेदज्ञानां कर्मसङ्गिनाम् ।<br>
      जोषयेत्सर्वकर्माणि विद्वान्युक्तः समाचरन् ॥<br>
    `,
    sandhi: `
      न बुद्धि·भेदं जनयेत्·अज्ञानां कर्म·सङ्गिनाम् ।<br>
      जोषयेत्·सर्व·कर्माणि विद्वान्·युक्तः समाचरन्॥<br>
    `,
    translit: `
      na buddhi·bhedaṃ janayet·ajñānāṃ karma·saṅginām ।<br>
      joṣayet·sarva·karmāṇi vidvān·yuktaḥ samācaran॥<br>
    `,
    translation: `
      Not division of intellect should cause of the ignorant, attached to action;<br>
      Should encourage all actions, the wise,steadfast, performing well. <br>
    `,
    parts: [
      {id: 1, role: "Guidance / Advice", sandhi: "न बुद्धि·भेदं जनयेत्·अज्ञानां कर्म·सङ्गिनाम् ।", translit: "na buddhi·bhedaṃ janayet·ajñānāṃ karma·saṅginām ।", guide: "a wise person should not unsettle or confuse the intellect of the ignorant who are attached to action"},
      {id: 2, role: "Guidance / Advice", sandhi: "जोषयेत्·सर्व·कर्माणि विद्वान्", translit: "joṣayet·sarva·karmāṇi vidvān", guide: "rather, the wise one should inspire and engage them in all proper actions"},
      {id: 3, role: "Quality", sandhi: "युक्तः समाचरन्॥", translit: "yuktaḥ samācaran॥", guide: "while remaining steadfast in yoga and performing action harmoniously"}
    ],
    meaningOrder: [1, 2, 3]
  },

  {
    id: 27,
    title: "श्लोक 27",
    shloka: `
      प्रकृतेः क्रियमाणानि गुणैः कर्माणि सर्वशः ।<br>
      अहङ्कारविमूढात्मा कर्ताहमिति मन्यते ॥<br>
    `,
    sandhi: `
      प्रकृतेः क्रियमाणानि गुणैः कर्माणि सर्वशः ।<br>
      अहङ्कार·विमूढ·आत्मा कर्ता·अहम्·इति मन्यते॥<br>
    `,
    translit: `
      prakṛteḥ kriyamāṇāni guṇaiḥ karmāṇi sarvaśaḥ ।<br>
      ahaṅkāra·vimūḍha·ātmā kartā·aham·iti manyate॥<br>
    `,
    translation: `
      Of nature being done, by the gunas, actions in every way;<br>
      By ego‑deluded‑self, “doer I am,” thus thinks. <br>
    `,
    parts: [
      {id: 1, role: "Situation or context", sandhi: "प्रकृतेः क्रियमाणानि गुणैः कर्माणि सर्वशः ।", translit: "prakṛteḥ kriyamāṇāni guṇaiḥ karmāṇi sarvaśaḥ ।", guide: "all actions in every way are actually being carried out by the guṇas (qualities) of Prakṛti (nature)"},
      {id: 2, role: "Quality", sandhi: "अहङ्कार·विमूढ·आत्मा", translit: "ahaṅkāra·vimūḍha·ātmā", guide: "one whose mind is deluded by ego"},
      {id: 3, role: "What happens?", sandhi: "कर्ता·अहम्·इति मन्यते॥", translit: "kartā·aham·iti manyate॥", guide: "falsely thinks, “I am the doer”"}
    ],
    meaningOrder: [1, 2, 3]
  },

  {
    id: 28,
    title: "श्लोक 28",
    shloka: `
      तत्त्ववित्तु महाबाहो गुणकर्मविभागयोः ।<br>
      गुणा गुणेषु वर्तन्त इति मत्वा न सज्जते ॥<br>
    `,
    sandhi: `
      तत्त्व·वित्·तु महा·बाहो गुण·कर्म·विभागयोः ।<br>
      गुणाः गुणेषु वर्तन्ते इति मत्वा न सज्जते॥<br>
    `,
    translit: `
      tattva·vit·tu mahā·bāho guṇa·karma·vibhāgayoḥ ।<br>
      guṇāḥ guṇeṣu vartante iti matvā na sajjate॥<br>
    `,
    translation: `
      Knower of truth, on the other hand, O mighty‑armed, of guna and action divisions;<br>
      Gunas among gunas operate, thus knowing, does not become attached. <br>
    `,
    parts: [
      {id: 1, role: "Person acting", sandhi: "तत्त्व·वित्·तु", translit: "tattva·vit·tu", guide: "on the other hand, one who knows the deeper truth"},
      {id: 2, role: "Person addressed", sandhi: "महा·बाहो", translit: "mahā·bāho", guide: "O mighty-armed one (Arjuna)"},
      {id: 3, role: "Situation or context", sandhi: "गुण·कर्म·विभागयोः । गुणाः गुणेषु वर्तन्ते", translit: "guṇa·karma·vibhāgayoḥ । guṇāḥ guṇeṣu vartante", guide: "regarding the distinction between the guṇas and their functions, realizing that guṇas merely interact with guṇas"},
      {id: 4, role: "Result / Consequence", sandhi: "इति मत्वा न सज्जते॥", translit: "iti matvā na sajjate॥", guide: "understands this and does not become attached"}
    ],
    meaningOrder: [1, 2, 3, 4]
  },

  {
    id: 29,
    title: "श्लोक 29",
    shloka: `
      प्रकृतेर्गुणसम्मूढाः सज्जन्ते गुणकर्मसु ।<br>
      तानकृत्स्नविदो मन्दान्कृत्स्नविन्न विचालयेत् ॥<br>
    `,
    sandhi: `
      प्रकृतेः गुण·सम्मूढाः सज्जन्ते गुण·कर्मसु ।<br>
      तान्·अकृत्स्न·विदः मन्दान्·कृत्स्न·वित्·न विचालयेत्॥<br>
    `,
    translit: `
      prakṛteḥ guṇa·sammūḍhāḥ sajjante guṇa·karmasu ।<br>
      tān·akṛtsna·vidaḥ mandān·kṛtsna·vit·na vicālayet॥<br>
    `,
    translation: `
      Of nature by gunas deluded, become attached to guna‑actions;<br>
      Them, of incomplete knowledge, slow‑witted, knower of the whole should not unsettle. <br>
    `,
    parts: [
      {id: 1, role: "Situation or context", sandhi: "प्रकृतेः गुण·सम्मूढाः सज्जन्ते गुण·कर्मसु ।", translit: "prakṛteḥ guṇa·sammūḍhāḥ sajjante guṇa·karmasu ।", guide: "those who are deluded by the guṇas of nature remain attached to the activities of the guṇas"},
      {id: 2, role: "Person addressed", sandhi: "तान्·अकृत्स्न·विदः मन्दान्", translit: "tān·akṛtsna·vidaḥ mandān", guide: "those slow-witted ones of incomplete understanding"},
      {id: 3, role: "Guidance / Advice", sandhi: "कृत्स्न·वित्·न विचालयेत्॥", translit: "kṛtsna·vit·na vicālayet॥", guide: "one who knows the complete truth should not unsettle"}
    ],
    meaningOrder: [1, 2, 3]
  },

  {
    id: 30,
    title: "श्लोक 30",
    shloka: `
      मयि सर्वाणि कर्माणि सन्न्यस्याध्यात्मचेतसा ।<br>
      निराशीर्निर्ममो भूत्वा युध्यस्व विगतज्वरः ॥<br>
    `,
    sandhi: `
      मयि सर्वाणि कर्माणि सन्न्यस्य·अध्यात्म·चेतसा ।<br>
      निराशीः·निर्ममः भूत्वा युध्यस्व विगत·ज्वरः॥<br>
    `,
    translit: `
      mayi sarvāṇi karmāṇi sannyasya·adhyātma·cetasā ।<br>
      nirāśīḥ·nirmamaḥ bhūtvā yudhyasva vigata·jvaraḥ॥<br>
    `,
    translation: `
      In me all actions having surrendered, with consciousness on the Supreme Self;<br>
      Free from desire, free from mine‑ness, having become, fight, free from fever. <br>
    `,
    parts: [
      {id: 1, role: "Instruction", sandhi: "मयि सर्वाणि कर्माणि सन्न्यस्य·अध्यात्म·चेतसा ।", translit: "mayi sarvāṇi karmāṇi sannyasya·adhyātma·cetasā ।", guide: "surrendering all your actions unto Me with your consciousness fixed on the Supreme Self"},
      {id: 2, role: "Quality", sandhi: "निराशीः·निर्ममः भूत्वा", translit: "nirāśīḥ·nirmamaḥ bhūtvā", guide: "becoming free from expectation and egoistic possessiveness"},
      {id: 3, role: "Instruction", sandhi: "युध्यस्व विगत·ज्वरः॥", translit: "yudhyasva vigata·jvaraḥ॥", guide: "fight, free from mental anguish and fever"}
    ],
    meaningOrder: [1, 2, 3]
  }
];
