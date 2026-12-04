export const scoreboardCategories = [
  {
    name: "العبادة",
    englishName: "Worship",
    points: 1,
    description: "مساحة للالتزامات والعبادات.",
  },
  {
    name: "الدراسة والعمل",
    englishName: "Study and Work",
    points: 1,
    description: "مساحة للدراسة والعمل والتركيز.",
  },
  {
    name: "الحركة",
    englishName: "Move",
    points: 1,
    description: "مساحة للنشاط البدني والحركة.",
  },
  {
    name: "القراءة",
    englishName: "Read",
    points: 1,
    description: "مساحة للقراءة.",
  },
  {
    name: "التواصل الاجتماعي",
    englishName: "Social Connection",
    points: 1,
    description: "للتواصل وتعزيز الصلات بالآخرين.",
  },
] as const;

export const maximumDailyScore = 5;

export const scoreboardGuidance = [
  "النقاط مرجع للتخطيط ومراجعة اليوم، وليست حكماً على قيمة الشخص.",
  "تختلف الظروف والقدرة من يوم لآخر؛ اجعل التخطيط مناسباً ليومك.",
  "الراحة والظروف الفردية مهمة، ولا يُطلب منك السعي إلى الكمال.",
] as const;
