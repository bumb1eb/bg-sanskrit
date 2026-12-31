const CHAPTER_3 = {
  number: 3,
  name: "Chapter 3",
  sandhi: window.SANDHI_CH3,
  groups: [
    { label: "Verses 1–10", data: CH3_01_10 },
    { label: "Verses 11–20", data: CH3_11_20 },
    { label: "Verses 21–30", data: CH3_21_30 },
    { label: "Verses 31–40", data: CH3_31_40 },
    { label: "Verses 41–43", data: CH3_41_43 }
  ]
};

window.chapter3 = [
  ...CH3_01_10,
  ...CH3_11_20,
  ...CH3_21_30,
  ...CH3_31_40,
  ...CH3_41_43
];