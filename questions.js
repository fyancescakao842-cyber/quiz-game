// 中文版題庫
const QUESTIONS_ZH = [
  {
    type: "choice",
    question: "第 1 題：高雄市路名何者錯誤？",
    options: ["一心", "二聖", "三多", "四德"],
    answer: 3, // 0=A, 1=B, 2=C, 3=D
    points: 10
  },
  {
    type: "choice",
    question: "第 2 題：請選出「」內正確字音：「羴」",
    options: ["ㄕㄢ ", "ㄧㄤˊ", "ㄏㄨㄥ ", "ㄅㄣ "],
    answer: 0, // 0=A, 1=B, 2=C, 3=D
    points: 10
  },
  {
    type: "choice",
    question: "第 3 題：富國製衣股份有限公司地址描述何者錯誤？",
    options: ["高雄市", "楠梓區", "內環南路", "110號3樓"],
    answer: 3, // 0=A, 1=B, 2=C, 3=D
    points: 10
  },
  {
    type: "choice",
    question: "第 4 題：請選出「」內正確的字：「ㄧㄤˊ」光宅男",
    options: ["洋", "羊", "陽", "楊"],
    answer: 2, // 0=A, 1=B, 2=C, 3=D
    points: 10
  },
  {
    type: "choice",
    question: "第 5 題：請選擇正確字音：咩",
    options: ["ㄇㄟ ", "ㄇ一ㄝ ", "ㄇㄝ", "ㄇㄟˊ"],
    answer: 1, // 0=A, 1=B, 2=C, 3=D
    points: 10
  },
  {
    type: "fill",
    question: "第 6 題：【填空題】猜水果：羊來了",
    acceptedAnswers: ["草莓"],
    points: 10
  },
  {
    type: "fill",
    question: "第 7 題：【填空題】猜水果：狼來了",
    acceptedAnswers: ["楊桃", "楊梅"],
    points: 10
  },
  {
    type: "fill",
    question: "第 8 題：【填空題】請寫出「」內正確的字：三「ㄧㄤˊ」開泰",
    acceptedAnswers: ["陽"],
    points: 10
  },
  {
    type: "fill",
    question: "第 9 題：【填空題】請寫出「」內正確的字：神采飛「ㄧㄤˊ」",
    acceptedAnswers: ["揚"],
    points: 10
  },
  {
    type: "fill",
    question: "第 10 題：【填空題】請寫出「」內正確的字：喜氣「ㄧㄤˊ」「ㄧㄤˊ」",
    acceptedAnswers: ["洋", "洋洋"],
    points: 10
  }
];

// 英文版題庫 (English Questions)
const englishQuestions = [
  {
    type: "choice",
    question: "Q1: What is a baby sheep called in English?",
    options: ["Calf", "Lamb", "Foal", "Kid"],
    answer: 1, // 0=A, 1=B, 2=C, 3=D (Lamb=小羊, Kid=小山羊)
    points: 10
  },
  {
    type: "choice",
    question: "Q2: Which material do we get from sheep to make warm sweaters?",
    options: ["Silk", "Cotton", "Wool", "Linen"],
    answer: 2, // 0=A, 1=B, 2=C, 3=D
    points: 10
  },
  {
    type: "choice",
    question: "Q3: What is the plural form of 'sheep'?",
    options: ["Sheeps", "Sheep", "Sheepes", "Shoop"],
    answer: 1, // 0=A, 1=B, 2=C, 3=D (sheep 單複數同形)
    points: 10
  },
  {
    type: "choice",
    question: "Q4: In English, what do people often count to help them fall asleep?",
    options: ["Stars", "Sheep", "Cows", "Ducks"],
    answer: 1, // 0=A, 1=B, 2=C, 3=D
    points: 10
  },
  {
    type: "choice",
    question: "Q5: Which word describes the sound a sheep makes?",
    options: ["Moo", "Baa", "Oink", "Neigh"],
    answer: 1, // 0=A, 1=B, 2=C, 3=D
    points: 10
  },
  {
    type: "fill",
    question: "Q6: [Fill in] Write our company's phone number:",
    acceptedAnswers: ["07-3611989", "073611989","3611989"], // 請記得替換成正確的電話號碼
    points: 10
  },
  {
    type: "fill",
    question: "Q7: [Fill in] Complete the idiom: 'The _____ sheep of the family.' (Hint: a color)",
    acceptedAnswers: ["black"], // 害群之馬/特立獨行的人
    points: 10
  },
  {
    type: "fill",
    question: "Q8: [Fill in] Fill in the correct iso for 4N6T/4 need 6 threads?",
    acceptedAnswers: ["#607","607","iso 607","ISO 607","iso#607","ISO#607","iso #607","ISO #607"],
    points: 10
  },
  {
    type: "fill",
    question: "Q9: [Fill in] Besides 'Sheep', what other animal is commonly used for the Year of the _____?",
    acceptedAnswers: ["goat", "ram"], // 山羊或公羊
    points: 10
  },
  {
    type: "fill",
    question: "Q10: [Fill in] A person who takes care of sheep is called a s _ _ _ _ _ _ _.",
    acceptedAnswers: ["shepherd"], // 牧羊人（若覺得拼字稍難，也可改提示 s _ _ _ _ _ _ _ ）
    points: 10
  }
];
